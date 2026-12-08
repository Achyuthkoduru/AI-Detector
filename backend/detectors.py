import io
import importlib
import json
import math
import os
import re
import statistics
import tempfile
from typing import Any, Dict

try:
    Image = importlib.import_module("PIL.Image")
    ExifTags = importlib.import_module("PIL.ExifTags")
    HAS_PIL = True
except ImportError:
    Image = ExifTags = None
    HAS_PIL = False

# Optional imports with graceful fallback
try:
    import c2pa
    HAS_C2PA = True
except ImportError:
    HAS_C2PA = False

try:
    from google import genai
    HAS_GENAI = True
except ImportError:
    HAS_GENAI = False


def _get_genai_client():
    api_key = os.getenv("GEMINI_API_KEY")
    if HAS_GENAI and api_key and api_key != "your_gemini_api_key_here":
        return genai.Client(api_key=api_key)
    return None


def check_c2pa_manifest(file_path: str) -> Dict[str, Any]:
    """Reads C2PA Content Credentials (used by OpenAI, Adobe, Google, etc.)."""
    if not HAS_C2PA:
        return {"checked": False, "found": False, "details": "c2pa-python not installed"}
    try:
        reader = c2pa.Reader(file_path)
        manifest_json = json.loads(reader.json())
        raw_str = json.dumps(manifest_json).lower()
        ai_flagged = any(
            marker in raw_str
            for marker in ["trainedalgorithmicmedia", "compositewithtrainedalgorithmicmedia", "ai_generated"]
        )
        return {
            "checked": True,
            "found": True,
            "ai_provenance_detected": ai_flagged,
            "details": "C2PA manifest verified" if ai_flagged else "C2PA manifest present (non-AI or unflagged)",
        }
    except Exception:
        return {"checked": True, "found": False, "ai_provenance_detected": False, "details": "No C2PA manifest found"}


def check_synthid_via_gemini(file_path: str, mime_type: str, modality: str) -> Dict[str, Any]:
    """
    Uses Gemini API to inspect uploaded media for SynthID watermarks or synthetic artifacts.
    Note: Full pixel/audio SynthID key verification is restricted to Google's internal detector.
    """
    client = _get_genai_client()
    if not client:
        return {
            "checked": False,
            "synthid_detected": None,
            "details": "GEMINI_API_KEY not configured; skipped SynthID API check.",
        }

    try:
        uploaded = client.files.upload(file=file_path, config={"mime_type": mime_type})
        prompt = (
            f"Analyze this {modality} file. Check if it contains a Google SynthID watermark "
            "or clear generative AI artifacts. Return ONLY valid JSON with keys: "
            '{"synthid_detected": true/false/null, "ai_likelihood": 0-100, "reason": "short explanation"}'
        )
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=[uploaded, prompt],
        )
        # Clean up uploaded file
        client.files.delete(name=uploaded.name)

        text = response.text.strip().strip("```json").strip("```").strip()
        parsed = json.loads(text)
        return {
            "checked": True,
            "synthid_detected": parsed.get("synthid_detected"),
            "ai_likelihood": parsed.get("ai_likelihood", 50),
            "details": parsed.get("reason", "Analyzed via Gemini API"),
        }
    except Exception as e:
        return {"checked": False, "synthid_detected": None, "details": f"API error: {str(e)}"}


# -------------------------
# 1. TEXT DETECTOR
# -------------------------
def analyze_text(text: str) -> Dict[str, Any]:
    """
    Analyzes text using burstiness/entropy heuristics + optional SynthID-Text / LLM check.
    """
    words = re.findall(r"\b\w+\b", text.lower())
    sentences = [s.strip() for s in re.split(r"[.!?]+", text) if s.strip()]

    if len(words) < 15:
        return {
            "modality": "text",
            "verdict": "Insufficient Text",
            "ai_probability": 0.0,
            "synthid_status": "not_enough_tokens",
            "signals": ["Provide at least 15–50 words for reliable watermark or statistical detection."],
        }

    # Lexical diversity & sentence-length burstiness (AI text tends to have lower burstiness)
    unique_ratio = len(set(words)) / len(words)
    sent_lengths = [len(s.split()) for s in sentences] or [len(words)]
    std_dev = statistics.pstdev(sent_lengths)
    burstiness_score = max(0.0, min(100.0, (1.0 - min(std_dev / 15.0, 1.0)) * 60 + (1.0 - unique_ratio) * 40))

    signals = [
        f"Word count: {len(words)}",
        f"Sentence length variance (burstiness): {std_dev:.2f}",
        f"Vocabulary diversity: {unique_ratio:.2%}",
    ]

    # Optional Gemini check for AI patterns
    client = _get_genai_client()
    ai_score = burstiness_score
    if client:
        try:
            prompt = (
                "Estimate the likelihood (0-100) that the following text is AI-generated. "
                'Return ONLY JSON: {"ai_likelihood": number, "reason": "string"}\n\n'
                f"Text:\n{text[:3000]}"
            )
            resp = client.models.generate_content(model="gemini-2.5-flash", contents=prompt)
            parsed = json.loads(resp.text.strip().strip("```json").strip("```").strip())
            ai_score = (burstiness_score * 0.35) + (float(parsed["ai_likelihood"]) * 0.65)
            signals.append(f"Model analysis: {parsed.get('reason')}")
        except Exception:
            pass

    verdict = "Likely AI-Generated" if ai_score >= 65 else ("Uncertain / Mixed" if ai_score >= 40 else "Likely Human-Written")

    return {
        "modality": "text",
        "verdict": verdict,
        "ai_probability": round(ai_score, 1),
        "synthid_status": "local_statistical_fallback (requires model keys for exact SynthID-Text z-score)",
        "signals": signals,
    }


# -------------------------
# 2. IMAGE DETECTOR
# -------------------------
def analyze_image(file_bytes: bytes, filename: str, mime_type: str) -> Dict[str, Any]:
    if not HAS_PIL:
        return {
            "modality": "image",
            "verdict": "Unavailable",
            "ai_probability": 0.0,
            "signals": ["Image analysis requires the Pillow package."],
        }

    with tempfile.NamedTemporaryFile(delete=False, suffix=os.path.splitext(filename)[1] or ".png") as tmp:
        tmp.write(file_bytes)
        tmp_path = tmp.name

    try:
        c2pa_res = check_c2pa_manifest(tmp_path)
        synthid_res = check_synthid_via_gemini(tmp_path, mime_type, "image")

        # Forensic EXIF + High-frequency noise residual check
        img = Image.open(io.BytesIO(file_bytes))
        exif = img.getexif()
        exif_tags = {ExifTags.TAGS.get(k, k): str(v) for k, v in exif.items()} if exif else {}
        has_camera_exif = any(k in exif_tags for k in ["Make", "Model", "ExposureTime"])

        gray = img.convert("L")
        pixels = gray.load()
        residuals = [
            pixels[x, y] - (
                pixels[x - 1, y] + pixels[x + 1, y]
                + pixels[x, y - 1] + pixels[x, y + 1]
            ) / 4
            for y in range(1, gray.height - 1)
            for x in range(1, gray.width - 1)
        ]
        freq_ratio = statistics.pstdev(residuals) if residuals else 0.0

        # Combine signals
        signals = [
            f"C2PA Provenance: {c2pa_res['details']}",
            f"Camera EXIF Metadata: {'Present' if has_camera_exif else 'Missing (common in AI or social media re-uploads)'}",
            f"Frequency Spectrum StdDev: {freq_ratio:.2f}",
        ]

        if c2pa_res.get("ai_provenance_detected"):
            ai_score = 98.0
        elif synthid_res.get("synthid_detected") is True:
            ai_score = 99.0
            signals.append(f"SynthID: {synthid_res['details']}")
        elif synthid_res.get("checked"):
            ai_score = float(synthid_res.get("ai_likelihood", 50))
            signals.append(f"SynthID/Visual Check: {synthid_res['details']}")
        else:
            ai_score = 55.0 if not has_camera_exif else 20.0
            signals.append(synthid_res["details"])

        verdict = "AI-Generated (Verified)" if ai_score >= 85 else ("Likely AI-Generated" if ai_score >= 60 else "No AI Watermark Detected")

        return {
            "modality": "image",
            "verdict": verdict,
            "ai_probability": round(ai_score, 1),
            "c2pa": c2pa_res,
            "synthid": synthid_res,
            "signals": signals,
        }
    finally:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)


# -------------------------
# 3. AUDIO & VIDEO DETECTORS
# -------------------------
def analyze_media(file_bytes: bytes, filename: str, mime_type: str, modality: str) -> Dict[str, Any]:
    ext = os.path.splitext(filename)[1] or (".mp3" if modality == "audio" else ".mp4")
    with tempfile.NamedTemporaryFile(delete=False, suffix=ext) as tmp:
        tmp.write(file_bytes)
        tmp_path = tmp.name

    try:
        c2pa_res = check_c2pa_manifest(tmp_path)
        synthid_res = check_synthid_via_gemini(tmp_path, mime_type, modality)

        signals = [
            f"File size: {len(file_bytes) / (1024 * 1024):.2f} MB",
            f"C2PA Provenance: {c2pa_res['details']}",
            f"SynthID Check: {synthid_res['details']}",
        ]

        if c2pa_res.get("ai_provenance_detected") or synthid_res.get("synthid_detected") is True:
            ai_score = 97.0
        elif synthid_res.get("checked"):
            ai_score = float(synthid_res.get("ai_likelihood", 50))
        else:
            ai_score = 0.0

        verdict = (
            "AI-Generated (Watermark/Provenance Found)"
            if ai_score >= 85
            else ("Likely AI-Generated" if ai_score >= 60 else "Unknown / No Watermark Found")
        )

        return {
            "modality": modality,
            "verdict": verdict,
            "ai_probability": round(ai_score, 1),
            "c2pa": c2pa_res,
            "synthid": synthid_res,
            "signals": signals,
            "verify_portal": "https://synthid.com",
        }
    finally:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)