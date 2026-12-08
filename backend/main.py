import os
from pathlib import Path
from typing import Optional
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="CSM KINGS API")

origins = [
    "https://your-site.netlify.app",  # Your deployed Netlify frontend URL
    "http://localhost:5500",
    "http://127.0.0.1:5500",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
from dotenv import load_dotenv # pyright: ignore[reportMissingImports]
from fastapi import FastAPI, File, Form, HTTPException, UploadFile  # pyright: ignore[reportMissingImports]
from fastapi.middleware.cors import CORSMiddleware  # pyright: ignore[reportMissingImports]
from pydantic import BaseModel  # pyright: ignore[reportMissingImports]

# Load .env located in the backend/ directory before importing detectors
load_dotenv(Path(__file__).resolve().parent / ".env")

from detectors import analyze_image, analyze_media, analyze_text

app = FastAPI(title="AI Content & Provenance Detector API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class TextAnalyzeRequest(BaseModel):
    text: str


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "gemini_key_configured": bool(
            os.getenv("GEMINI_API_KEY")
            and os.getenv("GEMINI_API_KEY") != "your_gemini_api_key_here"
        ),
    }


@app.post("/api/analyze/text")
def analyze_text_endpoint(payload: TextAnalyzeRequest):
    if not payload.text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty.")
    return analyze_text(payload.text)


@app.post("/api/analyze/media")
async def analyze_media_endpoint(
    file: UploadFile = File(...),
    modality: Optional[str] = Form(default=None),
):
    file_bytes = await file.read()
    if not file_bytes:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    filename = file.filename or "upload"
    mime_type = file.content_type or "application/octet-stream"

    # Infer modality from explicit form field or MIME type
    detected_modality = (modality or "").lower().strip()
    if detected_modality not in {"image", "audio", "video"}:
        if mime_type.startswith("image/"):
            detected_modality = "image"
        elif mime_type.startswith("audio/"):
            detected_modality = "audio"
        elif mime_type.startswith("video/"):
            detected_modality = "video"
        else:
            raise HTTPException(
                status_code=400,
                detail=f"Unsupported file type '{mime_type}'. Specify modality as image, audio, or video.",
            )

    if detected_modality == "image":
        return analyze_image(file_bytes, filename, mime_type)

    return analyze_media(file_bytes, filename, mime_type, detected_modality)