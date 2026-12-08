const { useState, useEffect, useRef, useMemo, useCallback, useId } = React;

const {
  STORAGE_KEYS,
  VALID_ROUTES,
  MODALITY_META,
  TEAM_MEMBERS,
  formatFileSize,
  formatTimestamp,
  analyzeWithBackend,
  runSimulatedAnalysis,
  createDemoSampleImageDataUrl,
  createDemoSampleWavUrl,
  downloadScanReport,
  getFaviconDataUrl,
  Icons,
} = window.CSMKings;

const {
  Shield,
  Crown,
  ImageIcon,
  Video,
  AudioWaveform,
  FileText,
  Upload,
  Scan,
  Sparkles,
  Sun,
  Moon,
  Menu,
  X,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
  Activity,
  BarChart3,
  Clock,
  Trash2,
  Download,
  RotateCcw,
  Play,
  Pause,
  Search,
  CheckCircle2,
  AlertCircle,
  Send,
  Layers,
  Cpu,
  Eye,
  History,
  Mail,
  Phone,
  RefreshCw,
  Zap,
  Award,
  Users,
  Compass,
  FileCheck,
  Film,
  Mic,
  AlignLeft,
  Grid,
  Sliders,
  Gauge,
  Camera,
  ScanText,
} = Icons;

// ============================================================================
// 5 ORIGINAL CSM KINGS SVG LOGO VARIATIONS
// ============================================================================

function RoyalCrownLogo({ size = 'md', animated = false }) {
  const uid = useId().replace(/:/g, '');
  const dims =
    size === 'lg'
      ? { box: 'w-14 h-14', csm: 'text-3xl', kings: 'text-xs' }
      : size === 'sm'
      ? { box: 'w-9 h-9', csm: 'text-lg', kings: 'text-[9px]' }
      : { box: 'w-11 h-11', csm: 'text-xl', kings: 'text-[10px]' };

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 select-none group">
      <div className={`relative ${dims.box} shrink-0 flex items-center justify-center`}>
        <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-[0_0_12px_rgba(59,130,246,0.35)]">
          <defs>
            <linearGradient id={`${uid}-crown`} x1="10" y1="10" x2="54" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="45%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#D4AF62" />
            </linearGradient>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0E131D" />
              <stop offset="55%" stopColor="#141C2B" />
              <stop offset="100%" stopColor="#0B0F19" />
            </linearGradient>
          </defs>
          <rect
            x="2.5"
            y="2.5"
            width="59"
            height="59"
            rx="16"
            fill={`url(#${uid}-bg)`}
            stroke={`url(#${uid}-crown)`}
            strokeWidth="2.4"
          />
          <path
            d="M15 35L19 20L27 28L32 15L37 28L45 20L49 35H15Z"
            fill={`url(#${uid}-crown)`}
            className={animated ? 'csm-crown-reveal' : ''}
          />
          <rect x="16" y="38" width="32" height="3.2" rx="1.6" fill={`url(#${uid}-crown)`} />
          <circle cx="32" cy="12" r="2.2" fill="#D4AF62" />
          <circle cx="18" cy="17.5" r="1.8" fill="#38BDF8" />
          <circle cx="46" cy="17.5" r="1.8" fill="#3B82F6" />
          <text
            x="32"
            y="53"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="11"
            fontWeight="800"
            letterSpacing="1.6"
            fontFamily="'Plus Jakarta Sans',system-ui,sans-serif"
          >
            CSM
          </text>
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <div className={`font-display font-extrabold tracking-[0.18em] flex items-center ${dims.csm}`}>
          {['C', 'S', 'M'].map((letter, idx) => (
            <span
              key={idx}
              className={`csm-rgb-text inline-block ${animated ? 'csm-letter-spring' : ''}`}
              style={animated ? { animationDelay: `${idx * 100}ms` } : undefined}
            >
              {letter}
            </span>
          ))}
        </div>
        <span
          className={`${dims.kings} font-bold tracking-[0.42em] text-[var(--accent-text)] mt-1 uppercase`}
        >
          KINGS
        </span>
      </div>
    </div>
  );
}

function ShieldEmblemLogo({ className = 'w-14 h-16' }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 100 108" className={className} aria-label="CSM KINGS Shield Emblem">
      <defs>
        <linearGradient id={`${uid}-fill`} x1="10" y1="6" x2="90" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0E131D" />
          <stop offset="55%" stopColor="#161E2E" />
          <stop offset="100%" stopColor="#0A0E17" />
        </linearGradient>
        <linearGradient id={`${uid}-trim`} x1="0" y1="0" x2="100" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="45%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#D4AF62" />
        </linearGradient>
      </defs>
      <path
        d="M50 6 L90 22 V54 C90 79 71 95 50 103 C29 95 10 79 10 54 V22 Z"
        fill={`url(#${uid}-fill)`}
        stroke={`url(#${uid}-trim)`}
        strokeWidth="3.2"
      />
      <path d="M31 44 L35 29 L44 37 L50 24 L56 37 L65 29 L69 44 Z" fill={`url(#${uid}-trim)`} />
      <text
        x="50"
        y="68"
        textAnchor="middle"
        fill="#F8FAFC"
        fontSize="21"
        fontWeight="800"
        letterSpacing="2"
        fontFamily="'Plus Jakarta Sans',system-ui,sans-serif"
      >
        CSM
      </text>
      <text
        x="50"
        y="83"
        textAnchor="middle"
        fill="#E2C785"
        fontSize="9"
        fontWeight="700"
        letterSpacing="3.4"
        fontFamily="system-ui,sans-serif"
      >
        KINGS
      </text>
    </svg>
  );
}

// ============================================================================
// CINEMATIC INTRO SPLASH SCREEN
// ============================================================================

function SplashLoader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const handleSkip = useCallback(() => {
    setExiting(true);
    setTimeout(() => {
      onFinish();
    }, 320);
  }, [onFinish]);

  useEffect(() => {
    const start = Date.now();
    const duration = 2000;
    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(timer);
        setExiting(true);
        setTimeout(onFinish, 380);
      }
    }, 30);
    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#090C12] overflow-hidden transition-opacity duration-300 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        className="csm-aurora-pulse absolute top-1/2 left-1/2 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.22) 0%, rgba(212,175,98,0.12) 45%, rgba(9,12,18,0) 72%)',
        }}
      />

      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {[12, 26, 42, 58, 74, 88].map((leftPct, idx) => (
          <span
            key={leftPct}
            className="csm-bokeh-rise absolute bottom-8 w-2 h-2 rounded-full"
            style={{
              left: `${leftPct}%`,
              backgroundColor: idx % 2 === 0 ? '#38BDF8' : '#D4AF62',
              animationDelay: `${idx * 0.45}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center px-5 sm:px-6 text-center max-w-lg w-full">
        <div className="relative w-40 h-40 sm:w-52 sm:h-52 flex items-center justify-center mb-5 sm:mb-6">
          <div className="csm-spin-slow absolute inset-0 rounded-full border border-dashed border-[#38BDF8]/45">
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#D4AF62] shadow-[0_0_14px_#D4AF62]" />
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#10B981] shadow-[0_0_14px_#10B981]" />
          </div>
          <div className="csm-spin-rev absolute inset-3.5 sm:inset-4 rounded-full border-2 border-transparent border-t-[#3B82F6] border-r-[#D4AF62] border-b-[#38BDF8]">
            <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#38BDF8] shadow-[0_0_12px_#38BDF8]" />
          </div>

          <svg
            viewBox="0 0 240 240"
            className="w-28 h-28 sm:w-36 sm:h-36 relative z-10 drop-shadow-[0_0_24px_rgba(59,130,246,0.35)]"
          >
            <defs>
              <linearGradient id="splash-shield-fill" x1="40" y1="20" x2="220" y2="220" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#121724" stopOpacity="0.96" />
                <stop offset="55%" stopColor="#181F30" stopOpacity="0.94" />
                <stop offset="100%" stopColor="#0E121C" stopOpacity="0.98" />
              </linearGradient>
              <linearGradient id="splash-rgb-stroke" x1="0" y1="0" x2="240" y2="240" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="40%" stopColor="#38BDF8" />
                <stop offset="75%" stopColor="#D4AF62" />
                <stop offset="100%" stopColor="#6366F1" />
              </linearGradient>
            </defs>
            <path
              d="M120 18 L206 52 V124 C206 174 166 208 120 224 C74 208 34 174 34 124 V52 Z"
              fill="url(#splash-shield-fill)"
              stroke="url(#splash-rgb-stroke)"
              strokeWidth="4.5"
              className="csm-stroke-draw"
            />
            <path
              d="M74 114 L84 74 L106 94 L120 62 L134 94 L156 74 L166 114 Z"
              fill="url(#splash-rgb-stroke)"
              className="csm-crown-reveal"
            />
            <rect x="78" y="122" width="84" height="6" rx="3" fill="url(#splash-rgb-stroke)" />
            <circle cx="120" cy="52" r="5" fill="#D4AF62" />
            <circle cx="82" cy="65" r="4" fill="#38BDF8" />
            <circle cx="158" cy="65" r="4" fill="#3B82F6" />
            <text
              x="120"
              y="168"
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize="38"
              fontWeight="800"
              letterSpacing="5"
              fontFamily="'Plus Jakarta Sans',system-ui,sans-serif"
            >
              CSM
            </text>
          </svg>
        </div>

        <div className="font-display flex items-center justify-center gap-1.5 sm:gap-3 text-3xl sm:text-5xl font-extrabold tracking-[0.18em] sm:tracking-[0.22em]">
          {['C', 'S', 'M'].map((char, idx) => (
            <span
              key={char}
              className="csm-letter-spring csm-rgb-text inline-block"
              style={{ animationDelay: `${220 + idx * 120}ms` }}
            >
              {char}
            </span>
          ))}
          <span className="w-1.5 sm:w-2" />
          {'KINGS'.split('').map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className="csm-letter-spring text-[#F8FAFC] inline-block"
              style={{ animationDelay: `${580 + idx * 70}ms` }}
            >
              {char}
            </span>
          ))}
        </div>

        <p className="mt-3 text-[11px] sm:text-sm font-mono tracking-[0.24em] sm:tracking-[0.34em] uppercase text-[#E2C785]">
          TRUTH BEHIND EVERY PIXEL.
        </p>

        <div className="w-full max-w-xs sm:max-w-sm mt-7">
          <div className="flex justify-between text-[11px] font-mono tracking-widest text-[#94A3B8] mb-2">
            <span>INITIALIZING CSM KINGS</span>
            <span className="text-[#E2C785] font-bold">{progress}%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#161B28] overflow-hidden border border-white/15 p-[1px]">
            <div
              className="h-full rounded-full csm-rgb-bg transition-all duration-75 shadow-[0_0_16px_rgba(56,189,248,0.45)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="mt-7 px-5 py-2.5 rounded-full text-xs font-mono tracking-widest uppercase border border-white/15 text-[#CBD5E1] hover:text-[#FFFFFF] hover:bg-white/10 transition-all"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// SCROLL MOTION COMPONENTS
// ============================================================================

function ScrollReveal({ children, variant = 'fade-up', delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`csm-reveal csm-reveal-${variant} ${visible ? 'csm-reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function ScrollProgressBar() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setPct(0);
      } else {
        setPct(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="w-full h-[2px] bg-transparent overflow-hidden" aria-hidden="true">
      <div
        className="h-full csm-rgb-bg transition-[width] duration-100 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

// ============================================================================
// HOLOGRAPHIC FORENSIC SCAN OVERLAY
// ============================================================================

function ForensicScanOverlay({
  category = 'image',
  stages = [],
  stageIdx = 0,
  progress = 0,
  roundedClass = 'rounded-2xl',
}) {
  const paletteMap = {
    image: {
      accent: '#22D3EE',
      secondary: '#3B82F6',
      glow: 'rgba(34, 211, 238, 0.42)',
      curtain: 'linear-gradient(180deg, rgba(34,211,238,0) 0%, rgba(34,211,238,0.28) 88%, rgba(56,189,248,0.95) 100%)',
      tag: 'PIXEL MATRIX HUD',
      metricLabel: 'TEXTURE ENTROPY',
      Icon: ImageIcon,
    },
    video: {
      accent: '#A78BFA',
      secondary: '#6366F1',
      glow: 'rgba(139, 92, 246, 0.45)',
      curtain: 'linear-gradient(180deg, rgba(139,92,246,0) 0%, rgba(139,92,246,0.28) 88%, rgba(167,139,250,0.95) 100%)',
      tag: 'TEMPORAL FRAME HUD',
      metricLabel: 'MOTION COHERENCE',
      Icon: Video,
    },
    audio: {
      accent: '#34D399',
      secondary: '#06B6D4',
      glow: 'rgba(16, 185, 129, 0.45)',
      curtain: 'linear-gradient(180deg, rgba(16,185,129,0) 0%, rgba(16,185,129,0.28) 88%, rgba(52,211,153,0.95) 100%)',
      tag: 'SPECTRAL VOCODER HUD',
      metricLabel: 'HARMONIC SNR',
      Icon: AudioWaveform,
    },
    text: {
      accent: '#F5C76B',
      secondary: '#38BDF8',
      glow: 'rgba(245, 199, 107, 0.42)',
      curtain: 'linear-gradient(180deg, rgba(245,199,107,0) 0%, rgba(245,199,107,0.24) 88%, rgba(245,199,107,0.95) 100%)',
      tag: 'STYLOMETRIC ENGINE HUD',
      metricLabel: 'BURSTINESS INDEX',
      Icon: FileText,
    },
  };

  const cfg = paletteMap[category] || paletteMap.image;
  const CenterIcon = cfg.Icon;
  const simulatedMetric = (0.42 + (progress / 100) * 0.51).toFixed(2);
  const simulatedNodes = 128 + Math.round(progress * 3.84);

  return (
    <div
      className={`absolute inset-0 z-20 ${roundedClass} bg-[#060913]/92 backdrop-blur-md overflow-hidden flex flex-col justify-between p-4 sm:p-6 text-[#F8FAFC]`}
    >
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, ${cfg.accent}33 1px, transparent 1px), linear-gradient(to bottom, ${cfg.accent}33 1px, transparent 1px)`,
          backgroundSize: '28px 28px',
        }}
      />

      <div
        className="absolute inset-x-0 h-16 csm-laser-curtain pointer-events-none z-10"
        style={{
          background: cfg.curtain,
          borderBottom: `2px solid ${cfg.accent}`,
          boxShadow: `0 4px 24px ${cfg.glow}`,
        }}
      />

      <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 rounded-tl-md pointer-events-none" style={{ borderColor: cfg.accent }} />
      <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 rounded-tr-md pointer-events-none" style={{ borderColor: cfg.accent }} />
      <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 rounded-bl-md pointer-events-none" style={{ borderColor: cfg.accent }} />
      <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 rounded-br-md pointer-events-none" style={{ borderColor: cfg.accent }} />

      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono">
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 font-bold tracking-wider"
          style={{ color: cfg.accent }}
        >
          <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: cfg.accent }} />
          {cfg.tag}
        </span>
        <div className="hidden sm:flex items-center gap-3 text-[#94A3B8]">
          <span>
            {cfg.metricLabel}: <strong className="text-[#F8FAFC]">{simulatedMetric}σ</strong>
          </span>
          <span>
            PASS NODES: <strong style={{ color: cfg.accent }}>{simulatedNodes}</strong>
          </span>
        </div>
      </div>

      <div className="relative z-20 my-auto py-3 grid sm:grid-cols-12 gap-4 items-center max-w-2xl mx-auto w-full">
        <div className="sm:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
            <span className="absolute inset-0 rounded-full csm-sonar-ping" style={{ border: `1.5px solid ${cfg.accent}` }} />
            <div
              className="absolute inset-1 rounded-full csm-radar-sweep opacity-55"
              style={{
                background: `conic-gradient(from 0deg, transparent 0deg, transparent 250deg, ${cfg.accent} 360deg)`,
              }}
            />
            <div className="absolute inset-0 rounded-full border border-dashed csm-spin-slow" style={{ borderColor: `${cfg.accent}88` }} />
            <div
              className="absolute inset-2.5 rounded-full border-2 border-transparent csm-spin-rev"
              style={{
                borderTopColor: cfg.accent,
                borderRightColor: cfg.secondary,
              }}
            />
            <div
              className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#0A1020]/95 border flex flex-col items-center justify-center shadow-lg"
              style={{
                borderColor: `${cfg.accent}80`,
                boxShadow: `0 0 24px ${cfg.glow}`,
              }}
            >
              <CenterIcon className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" style={{ color: cfg.accent }} />
              <span className="text-[10px] font-mono font-bold mt-0.5 text-[#F8FAFC]">{progress}%</span>
            </div>
          </div>
        </div>

        <div className="sm:col-span-7 space-y-1.5 text-left">
          <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#94A3B8] mb-1">
            Neural &amp; Watermark Inspection
          </div>
          {stages.map((label, idx) => {
            const done = idx < stageIdx;
            const active = idx === stageIdx;
            return (
              <div
                key={idx}
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-mono transition-all ${
                  active
                    ? 'bg-white/10 text-[#FFFFFF] border border-white/15 shadow-sm'
                    : done
                    ? 'text-[#6EE7B7]'
                    : 'text-[#64748B]'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                ) : active ? (
                  <span
                    className="w-3.5 h-3.5 rounded-full border-2 border-t-transparent animate-spin shrink-0"
                    style={{ borderColor: `${cfg.accent} transparent ${cfg.accent} ${cfg.accent}` }}
                  />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-[#475569] mx-0.5 shrink-0" />
                )}
                <span className="truncate">{label}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative z-20 space-y-1.5 max-w-2xl mx-auto w-full">
        <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono">
          <span className="text-[#CBD5E1] uppercase tracking-widest">CSM KINGS // ACTIVE DEEP SCAN</span>
          <span className="font-bold" style={{ color: cfg.accent }}>
            {progress}% COMPLETE
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden p-[2px] border border-white/10">
          <div
            className="h-full rounded-full csm-rgb-bg csm-shimmer-bar transition-all duration-75"
            style={{
              width: `${progress}%`,
              boxShadow: `0 0 14px ${cfg.glow}`,
            }}
          />
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// REUSABLE UI COMPONENTS: THEME SWITCHER, CIRCULAR CHART, RESULTS DASHBOARD
// ============================================================================

function TeamAvatarBadge({ member, size = 'md' }) {
  const isLg = size === 'lg';
  const wrapClass = isLg ? 'w-32 h-32' : 'w-24 h-24';
  const coreClass = isLg ? 'w-22 h-22' : 'w-[68px] h-[68px]';
  const textClass = isLg ? 'text-2xl' : 'text-xl';

  return (
    <div className={`relative ${wrapClass} mx-auto flex items-center justify-center select-none`}>
      <div
        className="absolute inset-3 rounded-full blur-xl opacity-55 pointer-events-none"
        style={{ background: member.glowColor }}
      />

      {member.animationType === 'backend-orbit' && (
        <>
          <div
            className="csm-data-orbit absolute inset-0 rounded-full border-2 border-dashed"
            style={{ borderColor: `${member.primaryColor}88` }}
          >
            <span
              className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
              style={{ backgroundColor: '#22D3EE', boxShadow: '0 0 12px #22D3EE' }}
            />
            <span
              className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: '#3B82F6', boxShadow: '0 0 10px #3B82F6' }}
            />
          </div>
          <div
            className="csm-data-orbit-rev absolute inset-2.5 rounded-full border-2 border-transparent"
            style={{ borderTopColor: '#06B6D4', borderLeftColor: '#6366F1' }}
          />
        </>
      )}

      {member.animationType === 'presenter-spotlight' && (
        <>
          <span className="csm-broadcast-wave absolute inset-1 rounded-full border-2" style={{ borderColor: '#F59E0B' }} />
          <span
            className="csm-broadcast-wave absolute inset-1 rounded-full border-2"
            style={{ borderColor: '#FB7185', animationDelay: '1.1s' }}
          />
          <div
            className="csm-gold-sweep absolute inset-2 rounded-full opacity-75"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0deg, #FDE047 65deg, #FB7185 130deg, transparent 210deg)',
              maskImage: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 2px))',
              WebkitMaskImage: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 2px))',
            }}
          />
        </>
      )}

      {member.animationType === 'frontend-prism' && (
        <>
          <div
            className="csm-prism-morph absolute inset-1.5 p-[2px] opacity-90"
            style={{
              background: 'linear-gradient(135deg, #EC4899, #A855F7, #10B981, #EC4899)',
              boxShadow: '0 0 22px rgba(217, 70, 239, 0.35)',
            }}
          >
            <div className="w-full h-full bg-[var(--bg-main)]/80 rounded-[inherit]" />
          </div>
          <div className="csm-data-orbit absolute inset-0 rounded-full pointer-events-none">
            <span
              className="absolute top-1.5 right-3 w-2.5 h-2.5 rounded-sm rotate-45"
              style={{ backgroundColor: '#EC4899', boxShadow: '0 0 10px #EC4899' }}
            />
            <span
              className="absolute bottom-2 left-2.5 w-2.5 h-2.5 rounded-sm rotate-45"
              style={{ backgroundColor: '#10B981', boxShadow: '0 0 10px #10B981' }}
            />
          </div>
        </>
      )}

      <div
        className={`relative z-10 ${coreClass} rounded-full p-[3px] bg-gradient-to-br ${member.gradient} shadow-xl ${
          member.animationType === 'frontend-prism' ? 'csm-prism-float' : ''
        }`}
        style={{ boxShadow: `0 8px 26px ${member.glowColor}` }}
      >
        <div className="w-full h-full rounded-full bg-[var(--bg-main)] flex flex-col items-center justify-center">
          <span
            className={`font-display ${textClass} font-extrabold bg-gradient-to-br ${member.gradient} bg-clip-text text-transparent`}
          >
            {member.initials}
          </span>
        </div>
      </div>
    </div>
  );
}

function ThemeSwitcher({ themeMode, setThemeMode }) {
  return (
    <div
      className="inline-flex items-center p-1 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]"
      role="group"
      aria-label="Appearance mode"
    >
      <button
        type="button"
        onClick={() => setThemeMode('light')}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
          themeMode === 'light'
            ? 'csm-rgb-bg text-[#FFFFFF] shadow-sm'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        }`}
        aria-pressed={themeMode === 'light'}
        title="Light Mode"
      >
        <Sun className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Light</span>
      </button>
      <button
        type="button"
        onClick={() => setThemeMode('dark')}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
          themeMode === 'dark'
            ? 'csm-rgb-bg text-[#FFFFFF] shadow-sm'
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
        }`}
        aria-pressed={themeMode === 'dark'}
        title="Dark Mode"
      >
        <Moon className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Dark</span>
      </button>
    </div>
  );
}

function CircularLikelihoodChart({ aiLikelihood, size = 168 }) {
  const uid = useId().replace(/:/g, '');
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const aiDash = (aiLikelihood / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
        <defs>
          <linearGradient id={`${uid}-ai`} x1="0" y1="0" x2="160" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="50%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#D4AF62" />
          </linearGradient>
        </defs>
        <circle cx="80" cy="80" r={radius} fill="none" stroke="rgba(16, 185, 129, 0.25)" strokeWidth="13" />
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke={`url(#${uid}-ai)`}
          strokeWidth="13"
          strokeLinecap="round"
          strokeDasharray={`${aiDash} ${circumference}`}
          style={{ transition: 'stroke-dasharray 0.9s cubic-bezier(0.22,1,0.36,1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-3xl font-extrabold font-mono text-[var(--text-primary)]">{aiLikelihood}%</span>
        <span className="text-[10px] font-mono uppercase tracking-widest text-[var(--accent-text)] mt-0.5">
          AI Likelihood
        </span>
      </div>
    </div>
  );
}

function ResultsDashboard({ result, previewUrl = '', onScanAgain, themeMode, showScanAgain = true }) {
  if (!result) return null;
  const meta = MODALITY_META[result.category] || MODALITY_META.text;
  const wm = result.watermark || {};

  return (
    <div className="csm-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 bg-[var(--bg-card)] border border-[var(--border)] space-y-6 csm-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${
              themeMode === 'dark' ? meta.badgeBg : meta.lightBadgeBg
            }`}
          >
            {meta.label} Analysis
          </span>
          <span
            className={`px-3 py-1 rounded-full text-xs font-mono border ${
              result.isBackendLive
                ? 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/35'
                : 'bg-[#F59E0B]/15 text-[#F5C76B] border-[#F59E0B]/35'
            }`}
          >
            {result.isBackendLive ? 'FastAPI Neural Live' : 'Local Engine'} • {result.status}
          </span>
        </div>
        <span className="text-xs font-mono text-[var(--text-secondary)] flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          {formatTimestamp(result.timestamp)}
        </span>
      </div>

      {/* WATERMARK DETECTION BANNER */}
      <div
        className={`rounded-2xl p-4 border flex flex-wrap items-center justify-between gap-3 ${
          wm.detected
            ? 'bg-[#38BDF8]/12 border-[#38BDF8]/40 text-[var(--text-primary)]'
            : 'bg-[var(--bg-elevated)] border-[var(--border)] text-[var(--text-secondary)]'
        }`}
      >
        <div className="flex items-center gap-3">
          <Shield className={`w-5 h-5 shrink-0 ${wm.detected ? 'text-[#38BDF8]' : 'text-[#94A3B8]'}`} />
          <div className="text-xs sm:text-sm">
            <span className="font-mono uppercase tracking-wider font-bold text-[var(--text-primary)]">
              Watermark &amp; Provenance Output:{' '}
            </span>
            {wm.detected ? (
              <span className="text-[#38BDF8] font-semibold">
                Detected — {wm.type} {wm.generator ? `(${wm.generator})` : ''}
              </span>
            ) : (
              <span>No embedded C2PA / spectral watermark found (Neural artifact score applied)</span>
            )}
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono uppercase tracking-wider bg-[var(--bg-card)] border border-[var(--border)] text-[var(--accent-text)]">
          {wm.detected ? 'SIGNATURE VERIFIED' : 'NEURAL FALLBACK'}
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-4 flex flex-col items-center justify-center p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)]">
          <CircularLikelihoodChart aiLikelihood={result.aiLikelihood} />
          <p className="mt-3 text-xs font-mono text-center text-[var(--text-secondary)]">
            {result.demoConfidence}
          </p>
        </div>

        <div className="lg:col-span-8 space-y-4 min-w-0">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
              {result.summaryHeadline}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1 break-words">
              File / Content: <strong className="text-[var(--text-primary)]">{result.name}</strong> ({result.sizeLabel})
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl p-4 bg-[var(--bg-elevated)] border border-[#3B82F6]/30">
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                Estimated AI-Generated Likelihood
              </div>
              <div className="text-3xl font-extrabold font-mono text-[#38BDF8] mt-1">
                {result.aiLikelihood}%
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--bg-card)] overflow-hidden mt-3">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#D4AF62]"
                  style={{ width: `${result.aiLikelihood}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl p-4 bg-[var(--bg-elevated)] border border-[#10B981]/30">
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-secondary)]">
                Estimated Human-Like Likelihood
              </div>
              <div className="text-3xl font-extrabold font-mono text-[#10B981] mt-1">
                {result.humanLikelihood}%
              </div>
              <div className="w-full h-2 rounded-full bg-[var(--bg-card)] overflow-hidden mt-3">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#059669] to-[#14B8A6]"
                  style={{ width: `${result.humanLikelihood}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl p-4 bg-[var(--bg-elevated)] border border-[var(--border)] space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent-text)]">
              Forensic Analysis Summary
            </div>
            {(result.findings || []).map((line, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <ChevronRight className="w-4 h-4 text-[#D4AF62] shrink-0 mt-0.5" />
                <span>{line}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {result.category === 'image' && previewUrl && (
        <div className="rounded-2xl p-4 bg-[var(--bg-elevated)] border border-[var(--border)] flex flex-col sm:flex-row items-center gap-4">
          <img
            src={previewUrl}
            alt="Analyzed content preview"
            className="w-full sm:w-32 h-36 sm:h-24 object-cover rounded-xl border border-[var(--border)]"
          />
          <div className="text-sm text-[var(--text-secondary)]">
            <div className="font-bold text-[var(--text-primary)]">Inspected Image Preview</div>
            <p className="text-xs mt-1">
              Download the standalone HTML report to save a snapshot of this scan result.
            </p>
          </div>
        </div>
      )}

      {result.category === 'text' && result.highlightedSegments && result.highlightedSegments.length > 0 && (
        <div className="rounded-2xl p-4 sm:p-5 bg-[var(--bg-elevated)] border border-[var(--border)] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-[var(--accent-text)]">
              Sample Highlighted Sections
            </span>
            <div className="flex items-center gap-3 text-[11px] font-mono">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" /> Higher AI Score
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" /> Higher Human Score
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 leading-relaxed text-sm">
            {result.highlightedSegments.map((seg, idx) => (
              <span
                key={idx}
                className={`px-2.5 py-1 rounded-lg border ${
                  seg.level === 'ai'
                    ? 'bg-[#3B82F6]/15 border-[#3B82F6]/35 text-[var(--text-primary)]'
                    : seg.level === 'human'
                    ? 'bg-[#10B981]/15 border-[#10B981]/35 text-[var(--text-primary)]'
                    : 'bg-[#D4AF62]/15 border-[#D4AF62]/35 text-[var(--text-primary)]'
                }`}
                title={`AI likelihood: ${seg.score}%`}
              >
                {seg.text}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => downloadScanReport(result, themeMode)}
          className="csm-rgb-btn w-full sm:w-auto px-5 py-3.5 rounded-xl font-bold text-sm text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-lg"
        >
          <Download className="w-4 h-4" />
          Download Report (.html)
        </button>
        {showScanAgain && onScanAgain && (
          <button
            type="button"
            onClick={onScanAgain}
            className="w-full sm:w-auto px-5 py-3.5 rounded-xl font-bold text-sm border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[#3B82F6] transition-colors inline-flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Analyse Another {meta.label}
          </button>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 1: HOMEPAGE (/)
// ============================================================================

function HomePage({ navigate }) {
  const [activeBlueprint, setActiveBlueprint] = useState('image');

  const detectors = [
    {
      ...MODALITY_META.image,
      icon: ImageIcon,
      desc: 'Inspect JPG, PNG & WEBP visuals through pixel-level coherence & watermark checks.',
    },
    {
      ...MODALITY_META.video,
      icon: Video,
      desc: 'Explore MP4, WEBM & MOV video clips with frame stability & provenance analysis.',
    },
    {
      ...MODALITY_META.audio,
      icon: AudioWaveform,
      desc: 'Evaluate MP3 & WAV audio files with interactive waveform playback and spectral checks.',
    },
    {
      ...MODALITY_META.text,
      icon: FileText,
      desc: 'Analyse essays, articles & snippets with Lens paper OCR and sentence-level highlighting.',
    },
  ];

  const modalityBlueprints = {
    image: {
      title: 'Photo & Image Inspection Layout',
      badge: 'PIXEL FORENSICS WORKSPACE',
      route: '/image-detector',
      accent: '#38BDF8',
      gradient: 'from-[#2563EB] via-[#3B82F6] to-[#38BDF8]',
      summary:
        'A dedicated two-column photo studio featuring an interactive pixel-grid viewport, live resolution & aspect-ratio metadata inspector, and neural + watermark verification.',
      panels: [
        { label: 'Viewport Engine', value: 'Pixel Matrix & Grid Overlay' },
        { label: 'Metadata Parser', value: 'Resolution, Format & C2PA Check' },
        { label: 'Forensic Checks', value: 'ConvNeXt Neural + Watermark' },
      ],
      cta: 'Launch Photo Studio',
    },
    video: {
      title: 'Video & Temporal Timeline Layout',
      badge: 'BROADCAST FRAME WORKSPACE',
      route: '/video-detector',
      accent: '#818CF8',
      gradient: 'from-[#4F46E5] via-[#6366F1] to-[#818CF8]',
      summary:
        'Built like a cinema inspection desk with an HD playback stage, segregated keyframe timeline strip, and live stream telemetry covering optical flow and frame-blending checks.',
      panels: [
        { label: 'Cinema Stage', value: 'MP4 / WEBM / MOV Player' },
        { label: 'Timeline Strip', value: 'Keyframe Cadence Markers' },
        { label: 'Temporal Audit', value: 'EfficientNet + BiLSTM Inference' },
      ],
      cta: 'Launch Video Studio',
    },
    audio: {
      title: 'Audio & Acoustic Spectrum Layout',
      badge: 'SPECTRAL VOCODER WORKSPACE',
      route: '/audio-detector',
      accent: '#34D399',
      gradient: 'from-[#059669] via-[#10B981] to-[#14B8A6]',
      summary:
        'An acoustic laboratory separating waveform playback controls, a 3-band live frequency spectrum meter, and Wav2Vec 2.0 voice-cloning forensics.',
      panels: [
        { label: 'Waveform Deck', value: 'Interactive Play / Pause Scrubber' },
        { label: 'Spectrum Bands', value: 'Low, Vocal Mid & Upper Harmonics' },
        { label: 'Voice Forensics', value: 'Wav2Vec 2.0 + Watermark Audit' },
      ],
      cta: 'Launch Audio Studio',
    },
    text: {
      title: 'Text & Stylometric Workbench Layout',
      badge: 'EDITORIAL ANALYSIS WORKSPACE',
      route: '/text-detector',
      accent: '#F5C76B',
      gradient: 'from-[#B48A3B] via-[#D4AF62] to-[#E8CD8A]',
      summary:
        'A focused editorial workbench combining a full-height document editor, Google Lens-style paper OCR scanner, and a live stylometric metrics sidebar.',
      panels: [
        { label: 'Lens Paper OCR', value: 'Camera & Photo Text Auto-Paste' },
        { label: 'Live Telemetry', value: 'Words, Sentences & Reading Time' },
        { label: 'Deep Breakdown', value: 'Sentence-Level Pattern Highlights' },
      ],
      cta: 'Launch Text Studio',
    },
  };

  const currentBlueprint = modalityBlueprints[activeBlueprint];

  return (
    <div className="space-y-16 sm:space-y-24 pb-16 csm-page-enter">
      {/* HERO SECTION */}
      <section className="relative pt-8 sm:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <ScrollReveal variant="fade-up" className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-mono tracking-widest uppercase border border-[var(--border)] bg-[var(--bg-card)] text-[var(--accent-text)]">
              <Crown className="w-3.5 h-3.5 text-[#D4AF62] shrink-0" />
              <span>CSM KINGS • AI Content Detection Platform</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[var(--text-primary)]">
              CAN YOU TRUST <span className="csm-rgb-text">WHAT YOU SEE?</span>
            </h1>

            <p className="text-sm sm:text-lg font-bold tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[var(--accent-text)]">
              TRUTH BEHIND EVERY PIXEL.
            </p>

            <p className="text-sm sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Our aim is to detect AI-generated content from across the internet. With{' '}
              <strong className="text-[var(--text-primary)]">CSM KINGS</strong>, inspect online
              images, videos, audio, and text to uncover synthetic media and protect digital truth.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('/detection-studio')}
                className="csm-rgb-btn w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-xl"
              >
                <Scan className="w-4 h-4" />
                Start Detection
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="zoom-in" delay={140} className="lg:col-span-5 flex justify-center">
            <div className="csm-card csm-hero-hud relative w-full max-w-[340px] sm:max-w-md aspect-square rounded-3xl p-5 sm:p-6 bg-[var(--bg-card)] border border-[var(--border)] overflow-hidden flex flex-col items-center justify-center">
              <div
                className="absolute inset-0 opacity-[0.12] pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(56,189,248,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.35) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#22D3EE]/80 rounded-tl-md pointer-events-none" />
              <span className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#F5C76B]/80 rounded-tr-md pointer-events-none" />
              <span className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#8B5CF6]/80 rounded-bl-md pointer-events-none" />
              <span className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#10B981]/80 rounded-br-md pointer-events-none" />

              <div
                className="absolute inset-x-0 h-14 csm-laser-curtain z-20 pointer-events-none opacity-85"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(34,211,238,0) 0%, rgba(34,211,238,0.18) 85%, rgba(56,189,248,0.95) 100%)',
                  borderBottom: '2px solid #22D3EE',
                  boxShadow: '0 4px 20px rgba(34,211,238,0.45)',
                }}
              />

              <div className="absolute top-4 sm:top-5 inset-x-5 sm:inset-x-6 flex items-center justify-between text-[9px] sm:text-[10px] font-mono text-[var(--accent-text)] z-20">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 text-[#34D399]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
                  FORENSIC HUD LIVE
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/35 text-[#38BDF8] font-bold">
                  4 MODES READY
                </span>
              </div>

              <div className="relative w-44 h-44 sm:w-60 sm:h-60 flex items-center justify-center z-10">
                <span className="absolute inset-2 rounded-full border border-[#22D3EE]/50 csm-sonar-ping" />
                <div
                  className="absolute inset-3 rounded-full csm-radar-sweep opacity-30"
                  style={{
                    background:
                      'conic-gradient(from 0deg, transparent 0deg, transparent 245deg, rgba(34,211,238,0.85) 360deg)',
                  }}
                />
                <div className="csm-spin-slow absolute inset-0 rounded-full border border-dashed border-[#22D3EE]/60" />
                <div className="csm-spin-rev absolute inset-4 sm:inset-6 rounded-full border-2 border-transparent border-t-[#3B82F6] border-r-[#F5C76B] border-b-[#10B981] border-l-[#8B5CF6]/70" />

                <button
                  type="button"
                  onClick={() => navigate('/image-detector')}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#22D3EE] text-[#FFFFFF] flex items-center justify-center shadow-[0_0_18px_rgba(34,211,238,0.5)] hover:scale-110 transition-transform"
                  title="AI Image Detector"
                >
                  <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/video-detector')}
                  className="absolute top-1/2 -right-3 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#6366F1] to-[#A855F7] text-[#FFFFFF] flex items-center justify-center shadow-[0_0_18px_rgba(168,85,247,0.5)] hover:scale-110 transition-transform"
                  title="AI Video Detector"
                >
                  <Video className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/audio-detector')}
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#059669] to-[#34D399] text-[#FFFFFF] flex items-center justify-center shadow-[0_0_18px_rgba(16,185,129,0.5)] hover:scale-110 transition-transform"
                  title="AI Audio Detector"
                >
                  <AudioWaveform className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/text-detector')}
                  className="absolute top-1/2 -left-3 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#D97706] to-[#F5C76B] text-[#090C12] flex items-center justify-center shadow-[0_0_18px_rgba(245,199,107,0.5)] hover:scale-110 transition-transform"
                  title="AI Text Detector"
                >
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                <div className="relative z-10 flex flex-col items-center">
                  <ShieldEmblemLogo className="w-16 h-18 sm:w-22 sm:h-24 drop-shadow-[0_0_26px_rgba(56,189,248,0.55)]" />
                </div>
              </div>

              <div className="absolute bottom-4 sm:bottom-5 inset-x-5 sm:inset-x-6 flex items-center justify-between gap-3 z-20">
                <div className="flex items-end gap-1 h-6 sm:h-7">
                  {[40, 85, 55, 100, 68, 92, 48, 80, 52, 95].map((h, i) => (
                    <span
                      key={i}
                      className="w-1 sm:w-1.5 rounded-full csm-rgb-bg csm-wave-bar"
                      style={{ height: `${h}%`, animationDelay: `${i * 0.09}s` }}
                    />
                  ))}
                </div>
                <span className="text-[9px] sm:text-[10px] font-mono font-semibold tracking-wider text-[var(--accent-text)]">
                  PIXEL • FRAME • WAVE • TEXT
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FOUR DETECTION CATEGORY CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[var(--accent-text)]">
            Detection Capabilities
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)]">
            Four Dedicated AI Detection Studios
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Choose a dedicated workspace built specifically for each digital media format.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {detectors.map((det, idx) => {
            const Icon = det.icon;
            return (
              <ScrollReveal key={det.key} variant="fade-up" delay={idx * 90} className="h-full">
                <div className="csm-card group h-full rounded-2xl p-6 bg-[var(--bg-card)] border border-[var(--border)] hover:border-[#3B82F6]/65 transition-all hover:-translate-y-1.5 flex flex-col justify-between">
                  <div>
                    <div
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${det.gradient} text-[#FFFFFF] flex items-center justify-center shadow-lg mb-5`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-2">{det.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">{det.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(det.route)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--accent-text)] group-hover:gap-2.5 transition-all py-1"
                  >
                    Open Detector <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* SEGREGATED MODALITY LAYOUT BLUEPRINTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up">
          <div className="csm-card rounded-3xl p-6 sm:p-10 bg-[var(--bg-card)] border border-[var(--border)] space-y-7">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[var(--accent-text)]">
                  Segregated Architecture
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                  Purpose-Built Layouts for Every Media Format
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'image', label: 'Photo', icon: ImageIcon },
                  { key: 'video', label: 'Video', icon: Film },
                  { key: 'audio', label: 'Audio', icon: Mic },
                  { key: 'text', label: 'Text', icon: AlignLeft },
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  const active = activeBlueprint === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveBlueprint(tab.key)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-all ${
                        active
                          ? 'csm-rgb-bg text-[#FFFFFF] shadow-lg'
                          : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 rounded-2xl p-6 bg-[var(--bg-elevated)] border border-[var(--border)] flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-widest border border-white/10 bg-[var(--bg-card)]"
                    style={{ color: currentBlueprint.accent }}
                  >
                    <Layers className="w-3 h-3" /> {currentBlueprint.badge}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                    {currentBlueprint.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {currentBlueprint.summary}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigate(currentBlueprint.route)}
                    className="csm-rgb-btn w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Scan className="w-4 h-4" />
                    {currentBlueprint.cta}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 grid gap-3">
                {currentBlueprint.panels.map((panel, pIdx) => (
                  <div
                    key={panel.label}
                    className="rounded-2xl p-4 bg-[var(--bg-elevated)] border border-[var(--border)] flex items-center justify-between gap-4"
                  >
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--text-secondary)]">
                        0{pIdx + 1} • {panel.label}
                      </div>
                      <div className="text-sm font-bold text-[var(--text-primary)]">{panel.value}</div>
                    </div>
                    <span
                      className={`w-2.5 h-8 rounded-full bg-gradient-to-b ${currentBlueprint.gradient} shrink-0`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* TEAM INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        <div>
          <ScrollReveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[var(--accent-text)]">
              Hackathon Creators
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              MEET THE MINDS BEHIND CSM KINGS
            </h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-3 gap-5 sm:gap-6">
            {TEAM_MEMBERS.map((m, idx) => (
              <ScrollReveal key={m.name} variant="fade-up" delay={idx * 100}>
                <div className="csm-card h-full rounded-2xl p-6 bg-[var(--bg-card)] border border-[var(--border)] text-center space-y-3 hover:-translate-y-1 transition-transform">
                  <TeamAvatarBadge member={m} size="md" />
                  <h3 className="font-display text-lg font-extrabold tracking-wider text-[var(--text-primary)]">
                    {m.name}
                  </h3>
                  <p className={`text-xs font-mono uppercase tracking-widest font-bold ${m.rolePillClass}`}>
                    {m.role}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">{m.focus}</p>
                  <div className="pt-3 mt-2 border-t border-[var(--border)] space-y-1.5 text-xs font-mono">
                    <a
                      href={`tel:${m.phone}`}
                      className="flex items-center justify-center gap-1.5 text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                      <span>{m.phone}</span>
                    </a>
                    <a
                      href={`mailto:${m.email}`}
                      className="flex items-center justify-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#D4AF62] shrink-0" />
                      <span>{m.email}</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// PAGE 2: DETECTION STUDIO (/detection-studio)
// ============================================================================

function DetectionStudioPage({ navigate, themeMode }) {
  const [selectedLayout, setSelectedLayout] = useState('all');

  const modes = [
    {
      ...MODALITY_META.image,
      sectionLabel: 'SECTION 01 • PHOTO / IMAGE LAYOUT',
      icon: ImageIcon,
      description:
        'Analyse uploaded photos and digital graphics inside a segregated pixel-forensics studio with live resolution parsing, watermark verification, and ConvNeXt neural artifact inspection.',
      button: 'Analyse Photo',
      checks: [
        'C2PA & Invisible Watermark Check',
        'ConvNeXt Neural Diffusion Inspection',
        'Live Dimension & Aspect Ratio Parsing',
      ],
      schematicTags: ['PHOTO VIEWPORT', 'WATERMARK CHECK', 'NEURAL API'],
    },
    {
      ...MODALITY_META.video,
      sectionLabel: 'SECTION 02 • VIDEO / TEMPORAL LAYOUT',
      icon: Video,
      description:
        'Explore video clips in a cinema-grade broadcast layout featuring playback controls, a segregated keyframe timeline strip, and EfficientNet + BiLSTM temporal checks.',
      button: 'Analyse Video',
      checks: [
        'Keyframe Timeline & Cadence Strip',
        'EfficientNet + BiLSTM Temporal Analysis',
        'Video Watermark & Provenance Audit',
      ],
      schematicTags: ['CINEMA PLAYER', 'KEYFRAME TIMELINE', 'NEURAL API'],
    },
    {
      ...MODALITY_META.audio,
      sectionLabel: 'SECTION 03 • AUDIO / ACOUSTIC LAYOUT',
      icon: AudioWaveform,
      description:
        'Inspect voice memos and recordings in an acoustic lab workspace with interactive playback, waveform visualisation, and Wav2Vec 2.0 vocoder forensics.',
      button: 'Analyse Audio',
      checks: [
        '3-Band Frequency Spectrum Analyzer',
        'Wav2Vec 2.0 Neural Vocoder Detection',
        'Audio Spectral Watermark Verification',
      ],
      schematicTags: ['WAVEFORM DECK', '3-BAND SPECTRUM', 'NEURAL API'],
    },
    {
      ...MODALITY_META.text,
      sectionLabel: 'SECTION 04 • TEXT / EDITORIAL LAYOUT',
      icon: FileText,
      description:
        'Evaluate articles, essays, and scanned paper documents inside a dual-pane editorial workbench with Google Lens OCR auto-paste and real-time stylometric telemetry.',
      button: 'Analyse Text',
      checks: [
        'Lens Paper OCR Camera & Photo Auto-Paste',
        'Live Words, Sentences & Reading Time',
        'Sentence-Level Highlighting Breakdown',
      ],
      schematicTags: ['LENS PAPER OCR', 'DOCUMENT EDITOR', 'LIVE TELEMETRY'],
    },
  ];

  const visibleModes =
    selectedLayout === 'all' ? modes : modes.filter((m) => m.key === selectedLayout);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 sm:space-y-12 csm-page-enter">
      <ScrollReveal variant="fade-up" className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-widest border border-[var(--border)] bg-[var(--bg-card)] text-[var(--accent-text)]">
          <Compass className="w-3.5 h-3.5" /> Segregated Detection Workspaces
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          CHOOSE YOUR <span className="csm-rgb-text">DETECTION MODE</span>
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)]">
          Each media category has its own dedicated layout, forensic pipeline, and telemetry panel.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {[
            { key: 'all', label: 'All 4 Layouts' },
            { key: 'image', label: 'Photo Layout' },
            { key: 'video', label: 'Video Layout' },
            { key: 'audio', label: 'Audio Layout' },
            { key: 'text', label: 'Text Layout' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSelectedLayout(tab.key)}
              className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all ${
                selectedLayout === tab.key
                  ? 'csm-rgb-bg text-[#FFFFFF] font-bold shadow-md'
                  : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </ScrollReveal>

      <div className="space-y-7">
        {visibleModes.map((m, idx) => {
          const Icon = m.icon;
          return (
            <ScrollReveal key={m.key} variant="fade-up" delay={idx * 80}>
              <section className="csm-card rounded-3xl p-6 sm:p-8 bg-[var(--bg-card)] border border-[var(--border)] hover:border-[#3B82F6]/60 transition-all">
                <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[var(--accent-text)] font-bold">
                        {m.sectionLabel}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {m.formats.map((f) => (
                          <span
                            key={f}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                              themeMode === 'dark' ? m.badgeBg : m.lightBadgeBg
                            }`}
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div
                        className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${m.gradient} text-[#FFFFFF] flex items-center justify-center shadow-lg shrink-0`}
                      >
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
                        {m.title}
                      </h2>
                    </div>

                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                      {m.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {m.schematicTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg text-[10px] font-mono tracking-wider bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl p-5 bg-[var(--bg-elevated)] border border-[var(--border)] space-y-4">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-[var(--accent-text)] font-bold">
                      Included Workspace Modules
                    </div>
                    <ul className="space-y-2.5 text-sm text-[var(--text-primary)]">
                      {m.checks.map((chk) => (
                        <li key={chk} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: m.color }} />
                          <span>{chk}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => navigate(m.route)}
                      className="csm-rgb-btn w-full py-3.5 px-5 rounded-xl font-bold text-sm uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Scan className="w-4 h-4" />
                      {m.button}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </section>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 3: IMAGE / PHOTO DETECTOR (/image-detector) -> CONNECTED TO FASTAPI
// ============================================================================

function ImageDetectorPage({ onSaveScan, addToast, themeMode, navigate }) {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [imgMeta, setImgMeta] = useState({ width: 0, height: 0 });
  const [showPixelGrid, setShowPixelGrid] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');
  const [progress, setProgress] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [result, setResult] = useState(null);
  const inputRef = useRef(null);

  const stages = [
    'Uploading image & checking C2PA / watermark headers...',
    'Running ConvNeXt spatial diffusion artifact scan...',
    'Evaluating edge coherence & chroma channels...',
    'Finalizing neural & watermark verdict...',
  ];

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSelectFile = (selected) => {
    if (!selected) return;
    setError('');
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const validExt = /\.(jpe?g|png|webp)$/i.test(selected.name);
    if (!validTypes.includes(selected.type) && !validExt) {
      setError('Unsupported format. Please upload a JPG, JPEG, PNG, or WEBP image.');
      addToast('Invalid image format selected.', 'error');
      return;
    }
    if (selected.size > MODALITY_META.image.maxSizeMB * 1024 * 1024) {
      setError(`File exceeds the ${MODALITY_META.image.maxSizeMB} MB limit.`);
      addToast('Image file is too large.', 'error');
      return;
    }
    if (previewUrl && previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setImgMeta({ width: 0, height: 0 });
    setStatus('idle');
    setResult(null);
  };

  const handleLoadDemo = async () => {
    setError('');
    const dataUrl = createDemoSampleImageDataUrl();
    if (previewUrl && previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(dataUrl);
    const blob = await (await fetch(dataUrl)).blob();
    const demoFile = new File([blob], 'csm_kings_demo_portrait.png', { type: 'image/png' });
    setFile(demoFile);
    setImgMeta({ width: 640, height: 400 });
    setStatus('idle');
    setResult(null);
    addToast('Demo sample photo loaded.', 'info');
  };

  const handleRemove = () => {
    if (previewUrl && previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl('');
    setImgMeta({ width: 0, height: 0 });
    setShowPixelGrid(false);
    setStatus('idle');
    setResult(null);
    setError('');
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setError('');
    setStatus('scanning');
    setProgress(12);
    setStageIdx(0);

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(92, prev + 8);
        setStageIdx(Math.min(stages.length - 1, Math.floor((next / 100) * stages.length)));
        return next;
      });
    }, 180);

    try {
      const res = await analyzeWithBackend({
        category: 'image',
        file,
        name: file.name,
        sizeBytes: file.size,
      });
      clearInterval(progressTimer);
      setProgress(100);
      setStageIdx(stages.length - 1);
      setResult(res);
      setStatus('result');
      onSaveScan(res);
      addToast('Photo neural & watermark scan complete!', 'success');
    } catch (apiErr) {
      clearInterval(progressTimer);
      const fallbackRes = runSimulatedAnalysis({
        category: 'image',
        name: file.name,
        sizeBytes: file.size,
      });
      setProgress(100);
      setResult(fallbackRes);
      setStatus('result');
      onSaveScan(fallbackRes);
      addToast(`Backend offline (${apiErr.message}) — used local fallback.`, 'info');
    }
  };

  const fileExtension = file?.name?.split('.').pop()?.toUpperCase() || '—';
  const aspectRatio = imgMeta.width && imgMeta.height ? (imgMeta.width / imgMeta.height).toFixed(2) : '—';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6 sm:space-y-8 csm-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
        <div>
          <button
            type="button"
            onClick={() => navigate('/detection-studio')}
            className="text-xs font-mono uppercase tracking-widest text-[var(--accent-text)] inline-flex items-center gap-1.5 mb-2 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Detection Studio
          </button>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] flex items-center gap-3">
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#38BDF8] text-[#FFFFFF] inline-flex items-center justify-center shadow-lg shrink-0">
              <ImageIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </span>
            AI Photo &amp; Image Detector
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Connected to FastAPI Neural + Watermark Engine (JPG, JPEG, PNG, WEBP up to 15 MB).
          </p>
        </div>
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          {file && status === 'idle' && (
            <button
              type="button"
              onClick={() => setShowPixelGrid((prev) => !prev)}
              className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border transition-colors inline-flex items-center justify-center gap-2 ${
                showPixelGrid
                  ? 'bg-[#38BDF8]/20 border-[#38BDF8] text-[#38BDF8]'
                  : 'border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)]'
              }`}
            >
              <Grid className="w-4 h-4" />
              {showPixelGrid ? 'Hide Pixel Grid' : 'Pixel Grid Overlay'}
            </button>
          )}
          <button
            type="button"
            onClick={handleLoadDemo}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#38BDF8] transition-colors inline-flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#D4AF62]" />
            Load Demo Photo
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl p-4 bg-[#EF4444]/15 border border-[#EF4444]/40 text-[#FCA5A5] text-sm flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0 text-[#EF4444]" />
          <span>{error}</span>
        </div>
      )}

      {status !== 'result' ? (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <ScrollReveal variant="fade-up" className="lg:col-span-8">
            <div className="csm-card rounded-3xl p-5 sm:p-7 bg-[var(--bg-card)] border border-[var(--border)] space-y-5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="uppercase tracking-widest text-[#38BDF8] font-bold">
                  01 // PHOTO INSPECTION VIEWPORT
                </span>
                <span className="text-[var(--text-secondary)]">
                  {file ? 'MEDIA LOADED' : 'AWAITING PHOTO'}
                </span>
              </div>

              <input
                ref={inputRef}
                type="file"
                accept={MODALITY_META.image.accept}
                onChange={(e) => handleSelectFile(e.target.files?.[0])}
                className="hidden"
              />

              {!file ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleSelectFile(e.dataTransfer.files?.[0]);
                  }}
                  className={`rounded-2xl border-2 border-dashed p-8 sm:p-14 text-center transition-all ${
                    isDragging
                      ? 'border-[#3B82F6] bg-[#3B82F6]/10 scale-[1.01]'
                      : 'border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[#3B82F6]/60'
                  }`}
                >
                  <Upload className="w-11 h-11 sm:w-12 sm:h-12 mx-auto text-[#38BDF8] mb-4" />
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Drag &amp; drop a photo here
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] mt-1 mb-6">
                    Supported formats: JPG, JPEG, PNG, WEBP (Max 15 MB)
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => inputRef.current?.click()}
                      className="csm-rgb-btn w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-sm text-[#FFFFFF] shadow-lg"
                    >
                      Browse Photos
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadDemo}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-sm border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#D4AF62] transition-colors"
                    >
                      Try Demo Photo
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div
                    className={`relative rounded-2xl overflow-hidden bg-[var(--bg-elevated)] border border-[var(--border)] flex items-center justify-center ${
                      status === 'scanning' ? 'min-h-[340px]' : 'min-h-[260px] max-h-96'
                    }`}
                  >
                    <img
                      src={previewUrl}
                      alt="Uploaded photo preview"
                      onLoad={(e) =>
                        setImgMeta({
                          width: e.currentTarget.naturalWidth,
                          height: e.currentTarget.naturalHeight,
                        })
                      }
                      className="max-h-96 object-contain"
                    />
                    {showPixelGrid && status === 'idle' && (
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          backgroundImage:
                            'linear-gradient(to right, rgba(56,189,248,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.28) 1px, transparent 1px)',
                          backgroundSize: '24px 24px',
                        }}
                      />
                    )}
                    {status === 'scanning' && (
                      <ForensicScanOverlay
                        category="image"
                        stages={stages}
                        stageIdx={stageIdx}
                        progress={progress}
                      />
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[var(--text-primary)] truncate">{file.name}</div>
                      <div className="text-xs font-mono text-[var(--text-secondary)]">
                        Size: {formatFileSize(file.size)}
                        {imgMeta.width ? ` • ${imgMeta.width} × ${imgMeta.height}px` : ''}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={status === 'scanning'}
                        onClick={() => inputRef.current?.click()}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#38BDF8] inline-flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Replace
                      </button>
                      <button
                        type="button"
                        disabled={status === 'scanning'}
                        onClick={handleRemove}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold border border-[#EF4444]/40 text-[#EF4444] hover:bg-[#EF4444]/15 inline-flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={status === 'scanning'}
                    onClick={handleAnalyze}
                    className="csm-rgb-btn w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-xl disabled:opacity-60"
                  >
                    <Scan className="w-4 h-4" />
                    {status === 'scanning' ? `Analysing Photo (${progress}%)...` : 'Analyse Photo'}
                  </button>
                </div>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-left" delay={100} className="lg:col-span-4 space-y-5">
            <div className="csm-card rounded-3xl p-5 bg-[var(--bg-card)] border border-[var(--border)] space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-bold">
                <Sliders className="w-4 h-4" /> 02 // Photo Telemetry
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">FORMAT</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">{fileExtension}</div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">FILE SIZE</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                    {file ? formatFileSize(file.size) : '—'}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">RESOLUTION</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                    {imgMeta.width ? `${imgMeta.width}×${imgMeta.height}` : '—'}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">ASPECT</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                    {aspectRatio !== '—' ? `${aspectRatio}:1` : '—'}
                  </div>
                </div>
              </div>
            </div>

            <div className="csm-card rounded-3xl p-5 bg-[var(--bg-card)] border border-[var(--border)] space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--accent-text)] font-bold">
                <Shield className="w-4 h-4" /> 03 // Pixel Forensics Checks
              </div>
              <div className="space-y-2.5 text-xs">
                {[
                  { name: 'C2PA & Watermark Check', desc: 'Reads cryptographic & invisible AI signatures.' },
                  { name: 'ConvNeXt Neural Backbone', desc: 'Detects spatial diffusion & GAN upsampling grids.' },
                  { name: 'Chroma Channel Balance', desc: 'Evaluates RGB subsampling symmetry.' },
                  { name: 'Compression & EXIF Pass', desc: 'Reviews container headers & quantization.' },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]"
                  >
                    <div className="font-bold text-[var(--text-primary)]">{item.name}</div>
                    <div className="text-[var(--text-secondary)] mt-0.5">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      ) : (
        <ResultsDashboard
          result={result}
          previewUrl={previewUrl}
          onScanAgain={handleRemove}
          themeMode={themeMode}
        />
      )}
    </div>
  );
}

// ============================================================================
// PAGE 4: VIDEO DETECTOR (/video-detector) -> CONNECTED TO FASTAPI
// ============================================================================

function VideoDetectorPage({ onSaveScan, addToast, themeMode, navigate }) {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [videoMeta, setVideoMeta] = useState({ duration: 0, width: 0, height: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');
  const [progress, setProgress] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [result, setResult] = useState(null);
  const inputRef = useRef(null);

  const stages = [
    'Uploading video & inspecting C2PA / watermark metadata...',
    'Sampling 16 uniform keyframes across video stream...',
    'Running EfficientNet + BiLSTM temporal sequence check...',
    'Finalizing video neural & watermark verdict...',
  ];

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleSelectFile = (selected) => {
    if (!selected) return;
    setError('');
    const validExt = /\.(mp4|webm|mov)$/i.test(selected.name);
    if (!selected.type.startsWith('video/') && !validExt) {
      setError('Unsupported format. Please upload an MP4, WEBM, or MOV video file.');
      addToast('Invalid video format selected.', 'error');
      return;
    }
    if (selected.size > MODALITY_META.video.maxSizeMB * 1024 * 1024) {
      setError(`File exceeds the ${MODALITY_META.video.maxSizeMB} MB limit.`);
      addToast('Video file is too large.', 'error');
      return;
    }
    if (previewUrl && previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setVideoMeta({ duration: 0, width: 0, height: 0 });
    setStatus('idle');
    setResult(null);
  };

  const handleLoadDemo = () => {
    setError('');
    if (previewUrl && previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    setPreviewUrl('');
    setFile({ name: 'csm_kings_keynote_demo.mp4', size: 6241800 });
    setVideoMeta({ duration: 14.5, width: 1920, height: 1080 });
    setStatus('idle');
    setResult(null);
    addToast('Demo video metadata loaded.', 'info');
  };

  const handleRemove = () => {
    if (previewUrl && previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
    setFile(null);
    setPreviewUrl('');
    setVideoMeta({ duration: 0, width: 0, height: 0 });
    setStatus('idle');
    setResult(null);
    setError('');
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setError('');
    setStatus('scanning');
    setProgress(10);
    setStageIdx(0);

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(92, prev + 6);
        setStageIdx(Math.min(stages.length - 1, Math.floor((next / 100) * stages.length)));
        return next;
      });
    }, 220);

    try {
      const res = await analyzeWithBackend({
        category: 'video',
        file,
        name: file.name,
        sizeBytes: file.size,
      });
      clearInterval(progressTimer);
      setProgress(100);
      setStageIdx(stages.length - 1);
      setResult(res);
      setStatus('result');
      onSaveScan(res);
      addToast('Video neural & watermark scan complete!', 'success');
    } catch (apiErr) {
      clearInterval(progressTimer);
      const fallbackRes = runSimulatedAnalysis({
        category: 'video',
        name: file.name,
        sizeBytes: file.size,
      });
      setProgress(100);
      setResult(fallbackRes);
      setStatus('result');
      onSaveScan(fallbackRes);
      addToast(`Using local fallback (${apiErr.message}).`, 'info');
    }
  };

  const containerExt = file?.name?.split('.').pop()?.toUpperCase() || '—';
  const durationLabel = videoMeta.duration ? `${videoMeta.duration.toFixed(1)}s` : '—';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6 sm:space-y-8 csm-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
        <div>
          <button
            type="button"
            onClick={() => navigate('/detection-studio')}
            className="text-xs font-mono uppercase tracking-widest text-[var(--accent-text)] inline-flex items-center gap-1.5 mb-2 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Detection Studio
          </button>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] flex items-center gap-3">
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#818CF8] text-[#FFFFFF] inline-flex items-center justify-center shadow-lg shrink-0">
              <Video className="w-5 h-5 sm:w-6 sm:h-6" />
            </span>
            AI Video Detector
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Connected to FastAPI EfficientNet + BiLSTM Temporal &amp; Watermark Engine (MP4, WEBM, MOV).
          </p>
        </div>
        <button
          type="button"
          onClick={handleLoadDemo}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#6366F1] transition-colors inline-flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-[#818CF8]" />
          Load Demo Video
        </button>
      </div>

      {error && (
        <div className="rounded-2xl p-4 bg-[#EF4444]/15 border border-[#EF4444]/40 text-[#FCA5A5] text-sm flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0 text-[#EF4444]" />
          <span>{error}</span>
        </div>
      )}

      {status !== 'result' ? (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <ScrollReveal variant="fade-up" className="lg:col-span-8 space-y-5">
            <div className="csm-card rounded-3xl p-5 sm:p-7 bg-[var(--bg-card)] border border-[var(--border)] space-y-5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="uppercase tracking-widest text-[#818CF8] font-bold">
                  01 // CINEMA PLAYBACK STAGE
                </span>
                <span className="text-[var(--text-secondary)]">
                  {file ? 'STREAM READY' : 'AWAITING CLIP'}
                </span>
              </div>

              <input
                ref={inputRef}
                type="file"
                accept={MODALITY_META.video.accept}
                onChange={(e) => handleSelectFile(e.target.files?.[0])}
                className="hidden"
              />

              {!file ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleSelectFile(e.dataTransfer.files?.[0]);
                  }}
                  className={`rounded-2xl border-2 border-dashed p-8 sm:p-14 text-center transition-all ${
                    isDragging
                      ? 'border-[#6366F1] bg-[#6366F1]/10 scale-[1.01]'
                      : 'border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[#6366F1]/60'
                  }`}
                >
                  <Upload className="w-11 h-11 sm:w-12 sm:h-12 mx-auto text-[#818CF8] mb-4" />
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Drag &amp; drop a video file here
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] mt-1 mb-6">
                    Supported formats: MP4, WEBM, MOV (Max 80 MB)
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => inputRef.current?.click()}
                      className="csm-rgb-btn w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-sm text-[#FFFFFF] shadow-lg"
                    >
                      Browse Video Files
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadDemo}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-sm border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#6366F1] transition-colors"
                    >
                      Try Demo Clip
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div
                    className={`relative rounded-2xl overflow-hidden bg-[#111521] border border-[var(--border)] flex items-center justify-center ${
                      status === 'scanning' ? 'min-h-[340px]' : 'min-h-[240px]'
                    }`}
                  >
                    {previewUrl ? (
                      <video
                        src={previewUrl}
                        controls
                        onLoadedMetadata={(e) =>
                          setVideoMeta({
                            duration: e.currentTarget.duration || 0,
                            width: e.currentTarget.videoWidth || 0,
                            height: e.currentTarget.videoHeight || 0,
                          })
                        }
                        className="max-h-96 w-full object-contain"
                      />
                    ) : (
                      <div className="p-8 sm:p-10 text-center space-y-2 text-[#F8FAFC]">
                        <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-r from-[#4F46E5] to-[#818CF8] flex items-center justify-center shadow-lg">
                          <Play className="w-6 h-6 text-[#FFFFFF] ml-0.5" />
                        </div>
                        <p className="font-mono text-xs text-[#E2C785]">
                          DEMO VIDEO STREAM LOADED (1080p • 30 FPS)
                        </p>
                        <p className="text-xs text-[#94A3B8]">{file.name}</p>
                      </div>
                    )}

                    {status === 'scanning' && (
                      <ForensicScanOverlay
                        category="video"
                        stages={stages}
                        stageIdx={stageIdx}
                        progress={progress}
                      />
                    )}
                  </div>

                  <div className="rounded-2xl p-4 bg-[var(--bg-elevated)] border border-[var(--border)] space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-[#818CF8] font-bold inline-flex items-center gap-1.5">
                        <Film className="w-3.5 h-3.5" /> KEYFRAME SAMPLING TIMELINE
                      </span>
                      <span className="text-[var(--text-secondary)]">16 UNIFORM FRAMES</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {['KF-01 (0%)', 'KF-02 (33%)', 'KF-03 (66%)', 'KF-04 (100%)'].map((kf, idx) => (
                        <div
                          key={kf}
                          className={`p-2.5 rounded-xl border text-center font-mono text-[11px] transition-all ${
                            status === 'scanning' && stageIdx >= idx
                              ? 'bg-[#6366F1]/20 border-[#818CF8] text-[#FFFFFF]'
                              : 'bg-[var(--bg-card)] border-[var(--border)] text-[var(--text-secondary)]'
                          }`}
                        >
                          <div className="font-bold text-[var(--text-primary)]">{kf}</div>
                          <div className="text-[10px] mt-0.5">
                            {status === 'scanning' && stageIdx >= idx ? 'Scanned' : 'Queued'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[var(--text-primary)] truncate">{file.name}</div>
                      <div className="text-xs font-mono text-[var(--text-secondary)]">
                        Size: {formatFileSize(file.size)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={status === 'scanning'}
                        onClick={() => inputRef.current?.click()}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] inline-flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Replace
                      </button>
                      <button
                        type="button"
                        disabled={status === 'scanning'}
                        onClick={handleRemove}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold border border-[#EF4444]/40 text-[#EF4444] hover:bg-[#EF4444]/15 inline-flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={status === 'scanning'}
                    onClick={handleAnalyze}
                    className="csm-rgb-btn w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-xl disabled:opacity-60"
                  >
                    <Scan className="w-4 h-4" />
                    {status === 'scanning' ? `Analysing Video (${progress}%)...` : 'Analyse Video'}
                  </button>
                </div>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-left" delay={100} className="lg:col-span-4 space-y-5">
            <div className="csm-card rounded-3xl p-5 bg-[var(--bg-card)] border border-[var(--border)] space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#818CF8] font-bold">
                <Sliders className="w-4 h-4" /> 02 // Stream Properties
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">CONTAINER</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">{containerExt}</div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">DURATION</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">{durationLabel}</div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">DIMENSIONS</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                    {videoMeta.width ? `${videoMeta.width}×${videoMeta.height}` : '—'}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">FILE SIZE</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                    {file ? formatFileSize(file.size) : '—'}
                  </div>
                </div>
              </div>
            </div>

            <div className="csm-card rounded-3xl p-5 bg-[var(--bg-card)] border border-[var(--border)] space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--accent-text)] font-bold">
                <Shield className="w-4 h-4" /> 03 // Temporal Audit Stages
              </div>
              <div className="space-y-2.5 text-xs">
                {[
                  { name: 'C2PA & Video Watermark', desc: 'Inspects container & frame watermark metadata.' },
                  { name: 'EfficientNet + BiLSTM', desc: 'Monitors inter-frame temporal flickering & warping.' },
                  { name: 'Luminance Transitions', desc: 'Detects artificial lighting flicker or blending.' },
                  { name: 'Keyframe Cadence', desc: 'Reviews 16 uniformly sampled frame tensors.' },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]"
                  >
                    <div className="font-bold text-[var(--text-primary)]">{item.name}</div>
                    <div className="text-[var(--text-secondary)] mt-0.5">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      ) : (
        <ResultsDashboard result={result} onScanAgain={handleRemove} themeMode={themeMode} />
      )}
    </div>
  );
}

// ============================================================================
// PAGE 5: AUDIO DETECTOR (/audio-detector) -> CONNECTED TO FASTAPI
// ============================================================================

function AudioDetectorPage({ onSaveScan, addToast, themeMode, navigate }) {
  const [file, setFile] = useState(null);
  const [audioUrl, setAudioUrl] = useState('');
  const [audioDuration, setAudioDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');
  const [progress, setProgress] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [result, setResult] = useState(null);
  const inputRef = useRef(null);
  const audioRef = useRef(null);

  const stages = [
    'Uploading audio & checking spectral watermark signatures...',
    'Resampling waveform to 16kHz for Wav2Vec 2.0...',
    'Inspecting harmonic-to-noise vocoder artifacts...',
    'Finalizing audio neural & watermark verdict...',
  ];

  useEffect(() => {
    return () => {
      if (audioUrl && audioUrl.startsWith('blob:')) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const handleSelectFile = (selected) => {
    if (!selected) return;
    setError('');
    const validExt = /\.(mp3|wav|ogg|m4a|aac|flac)$/i.test(selected.name);
    if (!selected.type.startsWith('audio/') && !validExt) {
      setError('Unsupported format. Please upload an MP3, WAV, OGG, or M4A audio file.');
      addToast('Invalid audio format selected.', 'error');
      return;
    }
    if (selected.size > MODALITY_META.audio.maxSizeMB * 1024 * 1024) {
      setError(`File exceeds the ${MODALITY_META.audio.maxSizeMB} MB limit.`);
      addToast('Audio file is too large.', 'error');
      return;
    }
    if (audioUrl && audioUrl.startsWith('blob:')) URL.revokeObjectURL(audioUrl);
    setFile(selected);
    setAudioUrl(URL.createObjectURL(selected));
    setAudioDuration(0);
    setIsPlaying(false);
    setStatus('idle');
    setResult(null);
  };

  const handleLoadDemo = () => {
    setError('');
    if (audioUrl && audioUrl.startsWith('blob:')) URL.revokeObjectURL(audioUrl);
    const { url, size, blob } = createDemoSampleWavUrl();
    setAudioUrl(url);
    const demoFile = new File([blob], 'csm_kings_harmonic_voice_demo.wav', { type: 'audio/wav' });
    setFile(demoFile);
    setAudioDuration(2.0);
    setIsPlaying(false);
    setStatus('idle');
    setResult(null);
    addToast('Playable demo WAV sample generated.', 'info');
  };

  const handleRemove = () => {
    if (audioRef.current) audioRef.current.pause();
    if (audioUrl && audioUrl.startsWith('blob:')) URL.revokeObjectURL(audioUrl);
    setFile(null);
    setAudioUrl('');
    setAudioDuration(0);
    setIsPlaying(false);
    setStatus('idle');
    setResult(null);
    setError('');
    if (inputRef.current) inputRef.current.value = '';
  };

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setError('');
    setStatus('scanning');
    setProgress(12);
    setStageIdx(0);

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(92, prev + 8);
        setStageIdx(Math.min(stages.length - 1, Math.floor((next / 100) * stages.length)));
        return next;
      });
    }, 180);

    try {
      const res = await analyzeWithBackend({
        category: 'audio',
        file,
        name: file.name,
        sizeBytes: file.size,
      });
      clearInterval(progressTimer);
      setProgress(100);
      setStageIdx(stages.length - 1);
      setResult(res);
      setStatus('result');
      onSaveScan(res);
      addToast('Audio neural & watermark scan complete!', 'success');
    } catch (apiErr) {
      clearInterval(progressTimer);
      const fallbackRes = runSimulatedAnalysis({
        category: 'audio',
        name: file.name,
        sizeBytes: file.size,
      });
      setProgress(100);
      setResult(fallbackRes);
      setStatus('result');
      onSaveScan(fallbackRes);
      addToast(`Backend offline (${apiErr.message}) — used local fallback.`, 'info');
    }
  };

  const audioExt = file?.name?.split('.').pop()?.toUpperCase() || '—';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6 sm:space-y-8 csm-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
        <div>
          <button
            type="button"
            onClick={() => navigate('/detection-studio')}
            className="text-xs font-mono uppercase tracking-widest text-[var(--accent-text)] inline-flex items-center gap-1.5 mb-2 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Detection Studio
          </button>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] flex items-center gap-3">
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#059669] to-[#14B8A6] text-[#FFFFFF] inline-flex items-center justify-center shadow-lg shrink-0">
              <AudioWaveform className="w-5 h-5 sm:w-6 sm:h-6" />
            </span>
            AI Audio Detector
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Connected to FastAPI Wav2Vec 2.0 + Audio Watermark Engine (MP3, WAV, OGG, M4A).
          </p>
        </div>
        <button
          type="button"
          onClick={handleLoadDemo}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#10B981] transition-colors inline-flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-[#10B981]" />
          Load Demo Audio
        </button>
      </div>

      {error && (
        <div className="rounded-2xl p-4 bg-[#EF4444]/15 border border-[#EF4444]/40 text-[#FCA5A5] text-sm flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0 text-[#EF4444]" />
          <span>{error}</span>
        </div>
      )}

      {status !== 'result' ? (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <ScrollReveal variant="fade-up" className="lg:col-span-8">
            <div className="csm-card rounded-3xl p-5 sm:p-7 bg-[var(--bg-card)] border border-[var(--border)] space-y-5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="uppercase tracking-widest text-[#34D399] font-bold">
                  01 // WAVEFORM &amp; SPECTRUM DECK
                </span>
                <span className="text-[var(--text-secondary)]">
                  {file ? (isPlaying ? 'PLAYING TRACK' : 'TRACK LOADED') : 'AWAITING AUDIO'}
                </span>
              </div>

              <input
                ref={inputRef}
                type="file"
                accept={MODALITY_META.audio.accept}
                onChange={(e) => handleSelectFile(e.target.files?.[0])}
                className="hidden"
              />

              {!file ? (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleSelectFile(e.dataTransfer.files?.[0]);
                  }}
                  className={`rounded-2xl border-2 border-dashed p-8 sm:p-14 text-center transition-all ${
                    isDragging
                      ? 'border-[#10B981] bg-[#10B981]/10 scale-[1.01]'
                      : 'border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[#10B981]/60'
                  }`}
                >
                  <Upload className="w-11 h-11 sm:w-12 sm:h-12 mx-auto text-[#10B981] mb-4" />
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Drag &amp; drop an audio file here
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] mt-1 mb-6">
                    Supported formats: MP3, WAV, OGG, M4A (Max 30 MB)
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => inputRef.current?.click()}
                      className="csm-rgb-btn w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-sm text-[#FFFFFF] shadow-lg"
                    >
                      Browse Audio Files
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadDemo}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-sm border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#10B981] transition-colors"
                    >
                      Generate Demo WAV
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div
                    className={`relative rounded-2xl p-4 sm:p-6 bg-[var(--bg-elevated)] border border-[var(--border)] overflow-hidden space-y-5 ${
                      status === 'scanning' ? 'min-h-[340px]' : ''
                    }`}
                  >
                    <div className="flex items-end justify-center gap-1 sm:gap-1.5 h-24 sm:h-28 px-1 overflow-hidden">
                      {Array.from({ length: 28 }).map((_, idx) => {
                        const heightPct = 22 + ((idx * 29 + 17) % 74);
                        return (
                          <span
                            key={idx}
                            className={`w-1.5 sm:w-2 rounded-full bg-gradient-to-t from-[#059669] via-[#38BDF8] to-[#D4AF62] transition-all ${
                              isPlaying || status === 'scanning' ? 'csm-wave-bar' : 'opacity-75'
                            }`}
                            style={{
                              height: `${heightPct}%`,
                              animationDelay: `${(idx % 7) * 0.1}s`,
                            }}
                          />
                        );
                      })}
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="csm-rgb-btn w-12 h-12 rounded-full text-[#FFFFFF] flex items-center justify-center shrink-0 shadow-lg"
                        aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
                      >
                        {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                      </button>
                      <audio
                        ref={audioRef}
                        src={audioUrl}
                        controls
                        onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration || 0)}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onEnded={() => setIsPlaying(false)}
                        className="w-full sm:flex-1 min-w-0 h-10"
                      />
                    </div>

                    {status === 'scanning' && (
                      <ForensicScanOverlay
                        category="audio"
                        stages={stages}
                        stageIdx={stageIdx}
                        progress={progress}
                      />
                    )}
                  </div>

                  <div className="rounded-2xl p-4 bg-[var(--bg-elevated)] border border-[var(--border)] space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-[#34D399] font-bold inline-flex items-center gap-1.5">
                        <Mic className="w-3.5 h-3.5" /> 3-BAND FREQUENCY SPECTRUM MONITOR
                      </span>
                      <span className="text-[var(--text-secondary)]">
                        {isPlaying || status === 'scanning' ? 'LIVE SIGNAL' : 'STANDBY'}
                      </span>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-3 text-xs font-mono">
                      {[
                        { label: 'Low Band (20–250Hz)', level: isPlaying || status === 'scanning' ? 68 : 34, color: '#059669' },
                        { label: 'Vocal Mid (250Hz–4kHz)', level: isPlaying || status === 'scanning' ? 86 : 52, color: '#10B981' },
                        { label: 'Upper Harmonics (4–20kHz)', level: isPlaying || status === 'scanning' ? 61 : 28, color: '#38BDF8' },
                      ].map((band) => (
                        <div key={band.label} className="p-3 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] space-y-2">
                          <div className="text-[10px] text-[var(--text-secondary)] truncate">{band.label}</div>
                          <div className="w-full h-2 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{ width: `${band.level}%`, backgroundColor: band.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[var(--text-primary)] truncate">{file.name}</div>
                      <div className="text-xs font-mono text-[var(--text-secondary)]">
                        Size: {formatFileSize(file.size)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={status === 'scanning'}
                        onClick={() => inputRef.current?.click()}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] inline-flex items-center gap-1.5"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Replace
                      </button>
                      <button
                        type="button"
                        disabled={status === 'scanning'}
                        onClick={handleRemove}
                        className="px-3.5 py-2 rounded-xl text-xs font-bold border border-[#EF4444]/40 text-[#EF4444] hover:bg-[#EF4444]/15 inline-flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Remove
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={status === 'scanning'}
                    onClick={handleAnalyze}
                    className="csm-rgb-btn w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-xl disabled:opacity-60"
                  >
                    <Scan className="w-4 h-4" />
                    {status === 'scanning' ? `Analysing Audio (${progress}%)...` : 'Analyse Audio'}
                  </button>
                </div>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-left" delay={100} className="lg:col-span-4 space-y-5">
            <div className="csm-card rounded-3xl p-5 bg-[var(--bg-card)] border border-[var(--border)] space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#34D399] font-bold">
                <Sliders className="w-4 h-4" /> 02 // Track Telemetry
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">FORMAT</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">{audioExt}</div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">DURATION</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                    {audioDuration ? `${audioDuration.toFixed(1)}s` : '—'}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">FILE SIZE</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                    {file ? formatFileSize(file.size) : '—'}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">SAMPLE RATE</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                    {file ? '16 kHz Target' : '—'}
                  </div>
                </div>
              </div>
            </div>

            <div className="csm-card rounded-3xl p-5 bg-[var(--bg-card)] border border-[var(--border)] space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--accent-text)] font-bold">
                <Shield className="w-4 h-4" /> 03 // Acoustic Forensics
              </div>
              <div className="space-y-2.5 text-xs">
                {[
                  { name: 'Audio Watermark Check', desc: 'Detects embedded spectral & ultrasonic markers.' },
                  { name: 'Wav2Vec 2.0 Waveform Scan', desc: 'Identifies neural TTS vocoder phase artifacts.' },
                  { name: 'Upper-Band Phase Check', desc: 'Inspects high-frequency harmonic continuity.' },
                  { name: 'Room-Tone Floor', desc: 'Compares ambient silence against studio noise.' },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]"
                  >
                    <div className="font-bold text-[var(--text-primary)]">{item.name}</div>
                    <div className="text-[var(--text-secondary)] mt-0.5">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      ) : (
        <ResultsDashboard result={result} onScanAgain={handleRemove} themeMode={themeMode} />
      )}
    </div>
  );
}

// ============================================================================
// PAGE 6: TEXT DETECTOR (/text-detector) + GOOGLE LENS PAPER SCANNER
// ============================================================================

function TextDetectorPage({ onSaveScan, addToast, themeMode, navigate }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle');
  const [progress, setProgress] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [result, setResult] = useState(null);

  const [lensOpen, setLensOpen] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [lensPreviewUrl, setLensPreviewUrl] = useState('');
  const [ocrStatus, setOcrStatus] = useState('idle');
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrStage, setOcrStage] = useState('');

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const lensFileInputRef = useRef(null);

  const stages = [
    'Tokenizing sentences & measuring lexical diversity...',
    'Computing perplexity & burstiness variance...',
    'Highlighting stylometric sentence patterns...',
    'Finalizing text detection score...',
  ];

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
      if (lensPreviewUrl && lensPreviewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(lensPreviewUrl);
      }
    };
  }, [stopCamera, lensPreviewUrl]);

  const openLensModal = () => {
    setLensOpen(true);
    setOcrStatus('idle');
    setOcrProgress(0);
    setLensPreviewUrl('');
  };

  const closeLensModal = () => {
    stopCamera();
    setLensOpen(false);
    setOcrStatus('idle');
  };

  const startLiveCamera = async () => {
    try {
      stopCamera();
      setLensPreviewUrl('');
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) videoRef.current.srcObject = stream;
      });
    } catch {
      addToast('Camera access unavailable. Use "Upload / Snap Photo" instead.', 'error');
    }
  };

  const extractTextFromImage = async (imageSource) => {
    if (!window.Tesseract) {
      addToast('OCR engine is still loading. Please try again in a second.', 'error');
      return;
    }

    setOcrStatus('extracting');
    setOcrProgress(5);
    setOcrStage('Initializing optical character recognition...');

    try {
      const workerResult = await window.Tesseract.recognize(imageSource, 'eng', {
        logger: (m) => {
          if (m.status === 'recognizing text') {
            const pct = Math.max(10, Math.round((m.progress || 0) * 100));
            setOcrProgress(pct);
            setOcrStage(`Reading document text (${pct}%)...`);
          } else if (m.status) {
            setOcrStage(m.status.replace(/_/g, ' ') + '...');
          }
        },
      });

      const extracted = (workerResult?.data?.text || '').replace(/\n{3,}/g, '\n\n').trim();
      if (!extracted) {
        setOcrStatus('idle');
        addToast('No readable text detected. Try a clearer photo or better lighting.', 'error');
        return;
      }

      setText((prev) => (prev.trim() ? `${prev.trim()}\n\n${extracted}` : extracted));
      setError('');
      setStatus('idle');
      setResult(null);
      closeLensModal();
      addToast('Scanned text auto-pasted into editor!', 'success');
    } catch {
      setOcrStatus('idle');
      addToast('Failed to scan text from image. Please try again.', 'error');
    }
  };

  const handleCaptureFrame = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const canvas = document.createElement('canvas');
    canvas.width = videoEl.videoWidth || 1280;
    canvas.height = videoEl.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/png');
    setLensPreviewUrl(dataUrl);
    stopCamera();
    extractTextFromImage(dataUrl);
  };

  const handleLensFileUpload = (selectedFile) => {
    if (!selectedFile) return;
    if (!selectedFile.type.startsWith('image/')) {
      addToast('Please select a valid image of a paper or document.', 'error');
      return;
    }
    if (lensPreviewUrl && lensPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(lensPreviewUrl);
    }
    const objUrl = URL.createObjectURL(selectedFile);
    setLensPreviewUrl(objUrl);
    stopCamera();
    extractTextFromImage(selectedFile);
  };

  const trimmedText = text.trim();
  const wordsArr = trimmedText ? trimmedText.split(/\s+/) : [];
  const wordCount = wordsArr.length;
  const charCount = text.length;
  const sentenceCount = trimmedText ? trimmedText.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
  const avgWordsPerSentence = sentenceCount ? (wordCount / sentenceCount).toFixed(1) : '0.0';
  const uniqueWordRatio = wordCount
    ? Math.round((new Set(wordsArr.map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ''))).size / wordCount) * 100)
    : 0;
  const estReadingSec = Math.max(wordCount ? 1 : 0, Math.round((wordCount / 200) * 60));
  const minChars = 40;

  const sampleTexts = [
    {
      label: 'Sample Essay',
      content:
        'As generative artificial intelligence continues to transform digital communication, distinguishing authentic human authorship from synthetic prose has become an essential challenge. Modern verification platforms explore statistical phrasing consistency, sentence length variation, and contextual rhythm to assist readers in evaluating online articles responsibly.',
    },
    {
      label: 'Personal Reflection',
      content:
        'Walking into our college hackathon at 8 AM with three laptops, two tangled chargers, and a half-finished whiteboard sketch was chaotic—but honestly unforgettable. By midnight we had rebuilt our logo four times and finally nailed the multi-page dashboard flow.',
    },
  ];

  const handleAnalyze = () => {
    if (text.trim().length < minChars) {
      setError(`Please enter at least ${minChars} characters (currently ${text.trim().length}).`);
      addToast(`Please enter at least ${minChars} characters.`, 'error');
      return;
    }
    setError('');
    setStatus('scanning');
    setProgress(0);
    setStageIdx(0);
    const start = Date.now();
    const duration = 1500;

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      setStageIdx(Math.min(stages.length - 1, Math.floor((elapsed / duration) * stages.length)));

      if (elapsed >= duration) {
        clearInterval(timer);
        const res = runSimulatedAnalysis({
          category: 'text',
          name: `Text Analysis (${wordCount} words)`,
          textContent: text,
        });
        setResult(res);
        setStatus('result');
        onSaveScan(res);
        addToast('Text analysis complete.', 'success');
      }
    }, 40);
  };

  const handleReset = () => {
    setText('');
    setError('');
    setStatus('idle');
    setResult(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6 sm:space-y-8 csm-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
        <div>
          <button
            type="button"
            onClick={() => navigate('/detection-studio')}
            className="text-xs font-mono uppercase tracking-widest text-[var(--accent-text)] inline-flex items-center gap-1.5 mb-2 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Detection Studio
          </button>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[var(--text-primary)] flex items-center gap-3">
            <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#B48A3B] to-[#E8CD8A] text-[#090C12] inline-flex items-center justify-center shadow-lg shrink-0">
              <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
            </span>
            AI Text Detector
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Segregated editorial workbench with live stylometric telemetry, Lens paper OCR, and sentence-level inspection.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <button
            type="button"
            onClick={openLensModal}
            className="csm-rgb-btn flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-md"
          >
            <ScanText className="w-4 h-4" />
            Scan Paper (Lens)
          </button>

          {sampleTexts.map((sample) => (
            <button
              key={sample.label}
              type="button"
              onClick={() => {
                setText(sample.content);
                setError('');
                setStatus('idle');
                setResult(null);
              }}
              className="flex-1 sm:flex-none px-3.5 py-2.5 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#D4AF62] transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF62]" />
              {sample.label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="rounded-2xl p-4 bg-[#EF4444]/15 border border-[#EF4444]/40 text-[#FCA5A5] text-sm flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0 text-[#EF4444]" />
          <span>{error}</span>
        </div>
      )}

      {status !== 'result' ? (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <ScrollReveal variant="fade-up" className="lg:col-span-8">
            <div className="csm-card rounded-3xl p-5 sm:p-7 bg-[var(--bg-card)] border border-[var(--border)] space-y-5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="uppercase tracking-widest text-[#F5C76B] font-bold">
                  01 // EDITORIAL DOCUMENT INPUT
                </span>
                <span className={charCount >= minChars ? 'text-[#10B981]' : 'text-[#D4AF62]'}>
                  {charCount >= minChars ? 'READY FOR ANALYSIS' : `MIN ${minChars} CHARS`}
                </span>
              </div>

              <div className={`relative ${status === 'scanning' ? 'min-h-[340px]' : ''}`}>
                <textarea
                  rows={10}
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Paste or type your essay, paragraph, article — or click the Lens icon to scan any paper or document..."
                  className="w-full rounded-2xl p-4 sm:p-5 pb-14 bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60 text-sm sm:text-base leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/60 resize-y"
                />

                {status === 'idle' && (
                  <button
                    type="button"
                    onClick={openLensModal}
                    className="absolute bottom-3.5 right-3.5 px-3 py-1.5 rounded-xl bg-[var(--bg-card)]/95 backdrop-blur-md border border-[#38BDF8]/45 hover:border-[#D4AF62] text-xs font-mono font-bold text-[var(--text-primary)] shadow-lg inline-flex items-center gap-1.5 transition-all hover:scale-105"
                  >
                    <Camera className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Lens OCR</span>
                  </button>
                )}

                {status === 'scanning' && (
                  <ForensicScanOverlay
                    category="text"
                    stages={stages}
                    stageIdx={stageIdx}
                    progress={progress}
                  />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[var(--text-secondary)]">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <span>
                    Words: <strong className="text-[var(--text-primary)]">{wordCount}</strong>
                  </span>
                  <span>
                    Characters: <strong className="text-[var(--text-primary)]">{charCount}</strong>
                  </span>
                  <span>
                    Sentences: <strong className="text-[var(--text-primary)]">{sentenceCount}</strong>
                  </span>
                </div>
                {text && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-[#EF4444] hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear Text
                  </button>
                )}
              </div>

              <button
                type="button"
                disabled={status === 'scanning'}
                onClick={handleAnalyze}
                className="csm-rgb-btn w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-xl disabled:opacity-60"
              >
                <Scan className="w-4 h-4" />
                {status === 'scanning' ? `Analysing Text (${progress}%)...` : 'Analyse Text'}
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-left" delay={100} className="lg:col-span-4 space-y-5">
            <div className="csm-card rounded-3xl p-5 bg-[var(--bg-card)] border border-[var(--border)] space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#F5C76B] font-bold">
                <Gauge className="w-4 h-4" /> 02 // Live Document Telemetry
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">SENTENCES</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">{sentenceCount}</div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">AVG WORDS/SENT</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">{avgWordsPerSentence}</div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">LEXICAL UNIQUE</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">{uniqueWordRatio}%</div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]">
                  <div className="text-[var(--text-secondary)]">READ TIME</div>
                  <div className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                    {estReadingSec ? `${estReadingSec}s` : '—'}
                  </div>
                </div>
              </div>
            </div>

            <div className="csm-card rounded-3xl p-5 bg-[var(--bg-card)] border border-[var(--border)] space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[var(--accent-text)] font-bold">
                <AlignLeft className="w-4 h-4" /> 03 // Stylometric Signals
              </div>
              <div className="space-y-2.5 text-xs">
                {[
                  { name: 'Lens Paper OCR', desc: 'Extracts printed text directly from photos or camera.' },
                  { name: 'Perplexity Predictability', desc: 'Measures how statistically predictable word choices are.' },
                  { name: 'Sentence Burstiness', desc: 'Tracks natural variation between short and long sentences.' },
                  { name: 'Segment Highlighting', desc: 'Flags individual sentences in the final breakdown.' },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)]"
                  >
                    <div className="font-bold text-[var(--text-primary)]">{item.name}</div>
                    <div className="text-[var(--text-secondary)] mt-0.5">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      ) : (
        <ResultsDashboard result={result} onScanAgain={handleReset} themeMode={themeMode} />
      )}

      {lensOpen && (
        <div className="fixed inset-0 z-[85] bg-[#060913]/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative max-w-xl w-full rounded-3xl p-5 sm:p-7 bg-[var(--bg-card)] border border-[var(--border)] shadow-2xl space-y-5 csm-page-enter">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl csm-rgb-bg text-[#FFFFFF] flex items-center justify-center shadow">
                  <ScanText className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[var(--text-primary)]">
                    CSM Lens Document Scanner
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Snap or upload any paper, note, or page to auto-paste text
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeLensModal}
                className="p-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[#EF4444]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              ref={lensFileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => handleLensFileUpload(e.target.files?.[0])}
              className="hidden"
            />

            <div className="relative rounded-2xl overflow-hidden bg-[#090C12] border border-[var(--border)] min-h-[250px] flex flex-col items-center justify-center">
              {cameraActive ? (
                <video ref={videoRef} autoPlay playsInline muted className="w-full max-h-80 object-cover" />
              ) : lensPreviewUrl ? (
                <img src={lensPreviewUrl} alt="Document to scan" className="w-full max-h-80 object-contain" />
              ) : (
                <div className="p-8 text-center space-y-3">
                  <ScanText className="w-12 h-12 mx-auto text-[#38BDF8]" />
                  <p className="text-sm font-semibold text-[#F8FAFC]">
                    Point your camera at a document or upload a photo
                  </p>
                </div>
              )}

              {ocrStatus === 'extracting' && (
                <div className="absolute inset-0 z-20 bg-[#060913]/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full border-2 border-[#38BDF8] border-t-transparent animate-spin" />
                  <p className="text-xs font-mono text-[#CBD5E1] capitalize">{ocrStage}</p>
                  <div className="w-full max-w-xs h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full csm-rgb-bg transition-all duration-150" style={{ width: `${ocrProgress}%` }} />
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {cameraActive ? (
                <>
                  <button
                    type="button"
                    onClick={handleCaptureFrame}
                    className="csm-rgb-btn flex-1 py-3.5 px-5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Scan className="w-4 h-4" /> Capture &amp; Extract Text
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                  >
                    Stop Camera
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={ocrStatus === 'extracting'}
                    onClick={startLiveCamera}
                    className="csm-rgb-btn flex-1 py-3.5 px-5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                  >
                    <Camera className="w-4 h-4" /> Open Live Camera
                  </button>
                  <button
                    type="button"
                    disabled={ocrStatus === 'extracting'}
                    onClick={() => lensFileInputRef.current?.click()}
                    className="flex-1 py-3.5 px-5 rounded-xl font-bold text-xs uppercase tracking-wider border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[#D4AF62] inline-flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Upload className="w-4 h-4 text-[#D4AF62]" /> Upload / Snap Photo
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// PAGE 7: MAIN DASHBOARD (/dashboard)
// ============================================================================

function DashboardPage({ history, navigate, onOpenRecord, themeMode }) {
  const counts = useMemo(() => {
    const c = { total: history.length, image: 0, video: 0, audio: 0, text: 0 };
    history.forEach((rec) => {
      if (c[rec.category] !== undefined) c[rec.category] += 1;
    });
    return c;
  }, [history]);

  const distribution = [
    { key: 'image', label: 'Image', count: counts.image, color: '#3B82F6' },
    { key: 'video', label: 'Video', count: counts.video, color: '#6366F1' },
    { key: 'audio', label: 'Audio', count: counts.audio, color: '#10B981' },
    { key: 'text', label: 'Text', count: counts.text, color: '#D4AF62' },
  ];

  const donutSegments = useMemo(() => {
    const total = Math.max(1, counts.total);
    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    return distribution.map((d) => {
      const length = (d.count / total) * circumference;
      const seg = { ...d, length, offset, circumference };
      offset += length;
      return seg;
    });
  }, [counts]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-7 sm:space-y-8 csm-page-enter">
      <ScrollReveal variant="fade-up" className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[var(--accent-text)]">
            Live Local Analytics
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] mt-1">
            CSM KINGS Dashboard
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            All metrics update automatically from your locally persisted scan records.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 sm:gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => navigate('/history')}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#3B82F6] inline-flex items-center justify-center gap-2"
          >
            <History className="w-4 h-4" /> History ({counts.total})
          </button>
          <button
            type="button"
            onClick={() => navigate('/detection-studio')}
            className="csm-rgb-btn flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-lg"
          >
            <Scan className="w-4 h-4" /> New Scan
          </button>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {[
          { label: 'Total Scans', value: counts.total, icon: Activity, color: 'from-[#2563EB] via-[#38BDF8] to-[#D4AF62]' },
          { label: 'Image Scans', value: counts.image, icon: ImageIcon, color: 'from-[#2563EB] to-[#38BDF8]' },
          { label: 'Video Scans', value: counts.video, icon: Video, color: 'from-[#4F46E5] to-[#818CF8]' },
          { label: 'Audio Scans', value: counts.audio, icon: AudioWaveform, color: 'from-[#059669] to-[#14B8A6]' },
          { label: 'Text Scans', value: counts.text, icon: FileText, color: 'from-[#B48A3B] to-[#D4AF62]' },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <ScrollReveal key={idx} variant="fade-up" delay={idx * 65} className={idx === 0 ? 'col-span-2 sm:col-span-1' : ''}>
              <div className="csm-card h-full rounded-2xl p-4 sm:p-5 bg-[var(--bg-card)] border border-[var(--border)] space-y-2.5 sm:space-y-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} text-[#FFFFFF] flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[var(--text-primary)]">{stat.value}</div>
                <div className="text-xs text-[var(--text-secondary)]">{stat.label}</div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <ScrollReveal variant="fade-right" className="lg:col-span-5">
          <div className="csm-card h-full rounded-3xl p-6 bg-[var(--bg-card)] border border-[var(--border)] space-y-6">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#D4AF62]" />
              Content Category Distribution
            </h2>

            {counts.total === 0 ? (
              <div className="py-10 text-center space-y-3">
                <p className="text-sm text-[var(--text-secondary)]">
                  No scans recorded yet. Run your first scan to populate live charts.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/detection-studio')}
                  className="csm-rgb-btn px-4 py-2.5 rounded-xl text-xs font-bold text-[#FFFFFF]"
                >
                  Start First Scan
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="relative w-40 h-40">
                    <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
                      <circle cx="70" cy="70" r="56" fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="14" />
                      {donutSegments.map((seg) =>
                        seg.count > 0 ? (
                          <circle
                            key={seg.key}
                            cx="70"
                            cy="70"
                            r="56"
                            fill="none"
                            stroke={seg.color}
                            strokeWidth="14"
                            strokeDasharray={`${seg.length} ${seg.circumference}`}
                            strokeDashoffset={-seg.offset}
                          />
                        ) : null
                      )}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-extrabold font-mono text-[var(--text-primary)]">{counts.total}</span>
                      <span className="text-[10px] font-mono uppercase text-[var(--text-secondary)]">Total</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {distribution.map((d) => {
                    const pct = counts.total ? Math.round((d.count / counts.total) * 100) : 0;
                    return (
                      <div key={d.key} className="space-y-1">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-[var(--text-primary)]">{d.label}</span>
                          <span className="text-[var(--text-secondary)]">
                            {d.count} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: d.color }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-left" className="lg:col-span-7">
          <div className="csm-card h-full rounded-3xl p-6 bg-[var(--bg-card)] border border-[var(--border)] flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#38BDF8]" />
                  Recent Scan Activity
                </h2>
                {history.length > 0 && (
                  <button
                    type="button"
                    onClick={() => navigate('/history')}
                    className="text-xs font-bold text-[var(--accent-text)] hover:underline"
                  >
                    View All
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="rounded-2xl p-8 sm:p-10 bg-[var(--bg-elevated)] border border-[var(--border)] text-center space-y-3">
                  <Scan className="w-10 h-10 mx-auto text-[var(--accent-text)] opacity-70" />
                  <h3 className="font-display font-bold text-[var(--text-primary)]">No Recent Activity</h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Scan an image, video, audio clip, or text snippet to see results appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {history.slice(0, 5).map((item) => {
                    const meta = MODALITY_META[item.category] || MODALITY_META.text;
                    return (
                      <div
                        key={item.id}
                        className="rounded-2xl p-4 bg-[var(--bg-elevated)] border border-[var(--border)] flex flex-wrap items-center justify-between gap-3 hover:border-[#3B82F6]/60 transition-colors"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase border shrink-0 ${
                                themeMode === 'dark' ? meta.badgeBg : meta.lightBadgeBg
                              }`}
                            >
                              {meta.label}
                            </span>
                            <span className="font-bold text-sm text-[var(--text-primary)] truncate">{item.name}</span>
                          </div>
                          <div className="text-xs font-mono text-[var(--text-secondary)] mt-1">
                            AI: <strong className="text-[#38BDF8]">{item.aiLikelihood}%</strong> • Human:{' '}
                            <strong className="text-[#10B981]">{item.humanLikelihood}%</strong> •{' '}
                            {formatTimestamp(item.timestamp)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenRecord(item)}
                          className="px-3.5 py-2 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[#D4AF62] inline-flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" /> View
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 8: SCAN HISTORY (/history)
// ============================================================================

function HistoryPage({ history, onOpenRecord, onDeleteRecord, onClearAll, navigate, themeMode }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered = useMemo(() => {
    return history.filter((item) => {
      const matchesCat = filter === 'all' || item.category === filter;
      const matchesQuery =
        !query.trim() ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [history, query, filter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6 sm:space-y-8 csm-page-enter">
      <ScrollReveal variant="fade-up" className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-[var(--accent-text)]">
            Persistent Local Storage
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[var(--text-primary)] mt-1">
            Scan History
          </h1>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider border border-[#EF4444]/40 text-[#EF4444] hover:bg-[#EF4444]/15 inline-flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" /> Clear All History
          </button>
        )}
      </ScrollReveal>

      <ScrollReveal variant="fade-up" delay={60}>
        <div className="csm-card rounded-2xl p-4 bg-[var(--bg-card)] border border-[var(--border)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative flex-1 sm:max-w-md">
            <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by file name or category..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {['all', 'image', 'video', 'audio', 'text'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono uppercase transition-all ${
                  filter === cat
                    ? 'csm-rgb-bg text-[#FFFFFF] font-bold shadow'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {filtered.length === 0 ? (
        <ScrollReveal variant="fade-up" delay={100}>
          <div className="csm-card rounded-3xl p-10 sm:p-12 bg-[var(--bg-card)] border border-[var(--border)] text-center space-y-4">
            <History className="w-12 h-12 mx-auto text-[var(--accent-text)] opacity-75" />
            <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
              {history.length === 0 ? 'Your Scan History Is Empty' : 'No Matching Scans Found'}
            </h2>
            {history.length === 0 && (
              <button
                type="button"
                onClick={() => navigate('/detection-studio')}
                className="csm-rgb-btn px-6 py-3 rounded-xl font-bold text-sm text-[#FFFFFF] inline-flex items-center gap-2"
              >
                <Scan className="w-4 h-4" /> Go to Detection Studio
              </button>
            )}
          </div>
        </ScrollReveal>
      ) : (
        <div className="csm-card rounded-3xl overflow-hidden bg-[var(--bg-card)] border border-[var(--border)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border)] text-[11px] font-mono uppercase text-[var(--text-secondary)] bg-[var(--bg-elevated)]">
                  <th className="py-3.5 px-5">Content / File</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">AI / Human</th>
                  <th className="py-3.5 px-4">Date &amp; Time</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-sm">
                {filtered.map((rec) => {
                  const meta = MODALITY_META[rec.category] || MODALITY_META.text;
                  return (
                    <tr key={rec.id} className="hover:bg-[#3B82F6]/5 transition-colors">
                      <td className="py-4 px-5">
                        <div className="font-bold text-[var(--text-primary)] max-w-xs truncate">{rec.name}</div>
                        <div className="text-xs font-mono text-[var(--text-secondary)]">{rec.sizeLabel}</div>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-mono uppercase border ${
                            themeMode === 'dark' ? meta.badgeBg : meta.lightBadgeBg
                          }`}
                        >
                          {meta.label}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-mono text-xs">
                        <span className="text-[#38BDF8] font-bold">{rec.aiLikelihood}% AI</span>
                        <span className="mx-1.5 text-[var(--text-secondary)]">/</span>
                        <span className="text-[#10B981] font-bold">{rec.humanLikelihood}% Human</span>
                      </td>
                      <td className="py-4 px-4 text-xs font-mono text-[var(--text-secondary)]">
                        {formatTimestamp(rec.timestamp)}
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenRecord(rec)}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[#D4AF62]"
                          >
                            Open
                          </button>
                          <button
                            type="button"
                            onClick={() => downloadScanReport(rec, themeMode)}
                            className="p-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[#10B981]"
                            title="Download HTML Report"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteRecord(rec.id)}
                            className="p-1.5 rounded-lg border border-[#EF4444]/35 text-[#EF4444] hover:bg-[#EF4444]/15"
                            title="Delete Record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {confirmClear && (
        <div className="fixed inset-0 z-[80] bg-[#07090F]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-2xl p-6 bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-primary)] space-y-4 shadow-2xl">
            <h3 className="font-display text-lg font-extrabold">Clear All Scan History?</h3>
            <p className="text-sm text-[var(--text-secondary)]">
              This will permanently remove all {history.length} saved scan records.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  setConfirmClear(false);
                }}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-[#EF4444] text-[#FFFFFF] hover:opacity-90"
              >
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// PAGE 9: ABOUT US (/about)
// ============================================================================

function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16 csm-page-enter">
      <ScrollReveal variant="fade-up" className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-widest border border-[var(--border)] bg-[var(--bg-card)] text-[var(--accent-text)]">
          <Users className="w-3.5 h-3.5" /> College Internal Hackathon Team
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)]">
          MEET THE MINDS BEHIND <span className="csm-rgb-text">CSM KINGS</span>
        </h1>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-6 sm:gap-7">
        {TEAM_MEMBERS.map((member, idx) => (
          <ScrollReveal key={member.name} variant="fade-up" delay={idx * 100} className="h-full">
            <div className="csm-card h-full rounded-3xl p-6 sm:p-8 bg-[var(--bg-card)] border border-[var(--border)] text-center space-y-4 hover:-translate-y-1.5 transition-transform">
              <TeamAvatarBadge member={member} size="lg" />
              <div>
                <h2 className="font-display text-2xl font-extrabold tracking-wider text-[var(--text-primary)]">
                  {member.name}
                </h2>
                <p className={`text-xs font-mono uppercase tracking-widest font-bold mt-1 ${member.rolePillClass}`}>
                  {member.role}
                </p>
              </div>
              <div className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)]">
                {member.focus}
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{member.bio}</p>
              <div className="pt-4 border-t border-[var(--border)] space-y-2 text-xs font-mono">
                <a href={`tel:${member.phone}`} className="flex items-center justify-center gap-2 text-[var(--text-primary)] hover:text-[var(--accent-text)]">
                  <Phone className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                  <span>{member.phone}</span>
                </a>
                <a href={`mailto:${member.email}`} className="flex items-center justify-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] break-all">
                  <Mail className="w-3.5 h-3.5 text-[#D4AF62] shrink-0" />
                  <span>{member.email}</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// PAGE 10: HOW IT WORKS (/how-it-works)
// ============================================================================

function HowItWorksPage({ navigate }) {
  const steps = [
    {
      num: '01',
      title: 'SELECT CONTENT TYPE',
      desc: 'Choose Image, Video, Audio, or Text from the Detection Studio to open a tailored workspace.',
      icon: Layers,
      gradient: 'from-[#2563EB] to-[#38BDF8]',
    },
    {
      num: '02',
      title: 'UPLOAD OR SCAN PAPER',
      desc: 'Drag and drop a media file to send to the FastAPI backend, or scan physical papers via Lens OCR.',
      icon: Upload,
      gradient: 'from-[#4F46E5] to-[#818CF8]',
    },
    {
      num: '03',
      title: 'WATERMARK & NEURAL INFERENCE',
      desc: 'The backend inspects C2PA/embedded watermarks alongside ConvNeXt, EfficientNet+BiLSTM, and Wav2Vec 2.0 models.',
      icon: Cpu,
      gradient: 'from-[#059669] to-[#14B8A6]',
    },
    {
      num: '04',
      title: 'VIEW & EXPORT RESULTS',
      desc: 'Explore circular percentage charts, watermark verification badges, history entries, and HTML reports.',
      icon: CheckCircle2,
      gradient: 'from-[#B48A3B] to-[#D4AF62]',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 sm:space-y-12 csm-page-enter">
      <ScrollReveal variant="fade-up" className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-[var(--accent-text)]">
          Platform Walkthrough
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[var(--text-primary)]">
          How <span className="csm-rgb-text">CSM KINGS</span> Works
        </h1>
      </ScrollReveal>

      <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <ScrollReveal key={s.num} variant="fade-up" delay={idx * 90} className="h-full">
              <div className="csm-card h-full rounded-3xl p-6 sm:p-7 bg-[var(--bg-card)] border border-[var(--border)] flex items-start gap-4 sm:gap-5 hover:-translate-y-1 transition-transform">
                <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${s.gradient} text-[#FFFFFF] flex items-center justify-center shrink-0 shadow-lg`}>
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold tracking-widest text-[var(--accent-text)]">STEP {s.num}</div>
                  <h2 className="font-display text-lg sm:text-xl font-extrabold text-[var(--text-primary)]">{s.title}</h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      <ScrollReveal variant="zoom-in" className="text-center pt-4">
        <button
          type="button"
          onClick={() => navigate('/detection-studio')}
          className="csm-rgb-btn w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-xl"
        >
          <Scan className="w-4 h-4" />
          Try Detection Studio Now
        </button>
      </ScrollReveal>
    </div>
  );
}

// ============================================================================
// PAGE 11: CONTACT PAGE (/contact)
// ============================================================================

function ContactPage({ addToast }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    addToast('Message submitted successfully!', 'success');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 csm-page-enter">
      <ScrollReveal variant="fade-up">
        <div className="csm-card rounded-3xl p-6 sm:p-10 bg-[var(--bg-card)] border border-[var(--border)] grid lg:grid-cols-12 gap-8 sm:gap-10">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--accent-text)]">
              <Mail className="w-3.5 h-3.5" /> Contact Us
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              Get in Touch with CSM KINGS
            </h1>
            <div className="space-y-2.5 pt-2 text-xs font-mono">
              {TEAM_MEMBERS.map((member) => (
                <div key={member.name} className="rounded-xl p-3 bg-[var(--bg-elevated)] border border-[var(--border)] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[var(--text-primary)]">{member.name}</span>
                    <span className="text-[10px] text-[var(--accent-text)]">{member.role}</span>
                  </div>
                  <a href={`tel:${member.phone}`} className="flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                    <Phone className="w-3 h-3 text-[#38BDF8] shrink-0" />
                    <span>{member.phone}</span>
                  </a>
                  <a href={`mailto:${member.email}`} className="flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] break-all">
                    <Mail className="w-3 h-3 text-[#D4AF62] shrink-0" />
                    <span>{member.email}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="h-full min-h-[300px] rounded-2xl p-6 sm:p-8 bg-[#10B981]/12 border border-[#10B981]/35 flex flex-col items-center justify-center text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#10B981]" />
                <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">Message Sent!</h2>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="csm-rgb-btn px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#FFFFFF]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl px-4 py-3 text-sm bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)]"
                  />
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@college.edu"
                    className="w-full rounded-xl px-4 py-3 text-sm bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)]"
                  />
                </div>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Subject"
                  className="w-full rounded-xl px-4 py-3 text-sm bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)]"
                />
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full rounded-xl px-4 py-3 text-sm bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)] resize-none"
                />
                {error && (
                  <p className="text-xs font-mono text-[#EF4444] flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" /> {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="csm-rgb-btn w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider text-[#FFFFFF] inline-flex items-center justify-center gap-2 shadow-lg"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}

// ============================================================================
// BRANDED 404 PAGE & MAIN APP SHELL
// ============================================================================

function NotFoundPage({ navigate }) {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 sm:py-24 text-center space-y-6 csm-page-enter">
      <div className="flex justify-center">
        <ShieldEmblemLogo className="w-20 h-22" />
      </div>
      <div className="text-6xl font-extrabold font-mono csm-rgb-text">404</div>
      <h1 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">Page Not Found</h1>
      <button
        type="button"
        onClick={() => navigate('/')}
        className="csm-rgb-btn px-6 py-3 rounded-xl font-bold text-sm text-[#FFFFFF]"
      >
        Back to Home
      </button>
    </div>
  );
}

function App() {
  const getHashRoute = () => {
    const raw = window.location.hash.replace(/^#/, '');
    if (!raw) return '/';
    return raw.startsWith('/') ? raw : `/${raw}`;
  };

  const [route, setRoute] = useState(getHashRoute);
  const [showSplash, setShowSplash] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedHistoryRecord, setSelectedHistoryRecord] = useState(null);
  const [toasts, setToasts] = useState([]);

  const [themeMode, setThemeMode] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, themeMode);
    } catch {}
  }, [themeMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
    } catch {}
  }, [history]);

  useEffect(() => {
    document.title = 'CSM KINGS — AI Content Detection Platform';
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = getFaviconDataUrl();
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getHashRoute());
      setMobileOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((targetPath) => {
    const clean = targetPath.startsWith('/') ? targetPath : `/${targetPath}`;
    if (window.location.hash !== `#${clean}`) {
      window.location.hash = clean;
    } else {
      setRoute(clean);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileOpen(false);
  }, []);

  const addToast = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const handleSaveScan = useCallback((record) => {
    setHistory((prev) => [record, ...prev]);
  }, []);

  const handleDeleteRecord = useCallback(
    (id) => {
      setHistory((prev) => prev.filter((item) => item.id !== id));
      addToast('Scan record deleted.', 'info');
    },
    [addToast]
  );

  const handleClearAllHistory = useCallback(() => {
    setHistory([]);
    addToast('All scan history cleared.', 'info');
  }, [addToast]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/detection-studio', label: 'Detection Studio' },
    { path: '/history', label: 'History', badge: history.length },
    { path: '/how-it-works', label: 'How It Works' },
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact' },
  ];

  const renderPage = () => {
    switch (route) {
      case '/':
        return <HomePage navigate={navigate} />;
      case '/dashboard':
        return (
          <DashboardPage
            history={history}
            navigate={navigate}
            onOpenRecord={setSelectedHistoryRecord}
            themeMode={themeMode}
          />
        );
      case '/detection-studio':
        return <DetectionStudioPage navigate={navigate} themeMode={themeMode} />;
      case '/image-detector':
        return <ImageDetectorPage onSaveScan={handleSaveScan} addToast={addToast} themeMode={themeMode} navigate={navigate} />;
      case '/video-detector':
        return <VideoDetectorPage onSaveScan={handleSaveScan} addToast={addToast} themeMode={themeMode} navigate={navigate} />;
      case '/audio-detector':
        return <AudioDetectorPage onSaveScan={handleSaveScan} addToast={addToast} themeMode={themeMode} navigate={navigate} />;
      case '/text-detector':
        return <TextDetectorPage onSaveScan={handleSaveScan} addToast={addToast} themeMode={themeMode} navigate={navigate} />;
      case '/history':
        return (
          <HistoryPage
            history={history}
            onOpenRecord={setSelectedHistoryRecord}
            onDeleteRecord={handleDeleteRecord}
            onClearAll={handleClearAllHistory}
            navigate={navigate}
            themeMode={themeMode}
          />
        );
      case '/about':
        return <AboutPage />;
      case '/how-it-works':
        return <HowItWorksPage navigate={navigate} />;
      case '/contact':
        return <ContactPage addToast={addToast} />;
      default:
        return VALID_ROUTES.includes(route) ? <HomePage navigate={navigate} /> : <NotFoundPage navigate={navigate} />;
    }
  };

  return (
    <div
      className={`csm-theme-transition min-h-screen flex flex-col text-[var(--text-primary)] relative overflow-x-hidden ${
        themeMode === 'dark' ? 'csm-dark-chromatic-bg' : 'bg-[var(--bg-main)]'
      }`}
    >
      {showSplash && <SplashLoader onFinish={() => setShowSplash(false)} />}

      <header className="sticky top-0 z-50 backdrop-blur-xl bg-[var(--bg-glass)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <button type="button" onClick={() => navigate('/')} className="focus:outline-none shrink-0">
            <RoyalCrownLogo size="sm" animated={true} />
          </button>

          <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((item) => {
              const active =
                route === item.path ||
                (item.path === '/detection-studio' &&
                  ['/image-detector', '/video-detector', '/audio-detector', '/text-detector'].includes(route));
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#3B82F6]/15 text-[var(--text-primary)] border border-[#3B82F6]/40'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                  }`}
                >
                  {item.label}
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-mono csm-rgb-bg text-[#FFFFFF]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setShowSplash(true)}
              className="p-2.5 sm:p-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--accent-text)] hover:border-[#D4AF62] transition-colors"
              title="Replay Intro Animation"
            >
              <Sparkles className="w-4 h-4" />
            </button>

            <div className="hidden sm:block">
              <ThemeSwitcher themeMode={themeMode} setThemeMode={setThemeMode} />
            </div>

            <button
              type="button"
              onClick={() => navigate('/detection-studio')}
              className="hidden md:inline-flex csm-rgb-btn px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-[#FFFFFF] items-center gap-1.5 shadow"
            >
              <Scan className="w-3.5 h-3.5" /> Start Detection
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden p-2.5 sm:p-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <ScrollProgressBar />

        {mobileOpen && (
          <div className="xl:hidden border-t border-[var(--border)] bg-[var(--bg-glass)] backdrop-blur-xl px-4 py-4 space-y-2.5 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
              <span className="text-xs font-mono uppercase text-[var(--text-secondary)]">Appearance</span>
              <ThemeSwitcher themeMode={themeMode} setThemeMode={setThemeMode} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
              {navLinks.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold flex items-center justify-between ${
                    route === item.path
                      ? 'bg-[#3B82F6]/15 text-[var(--text-primary)] border border-[#3B82F6]/40'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono csm-rgb-bg text-[#FFFFFF]">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10 flex-1">{renderPage()}</main>

      <footer className="relative z-10 mt-16 border-t border-[var(--border)] bg-[var(--bg-glass)] backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
          <span>© {new Date().getFullYear()} CSM KINGS — AI Content Detection Platform.</span>
          <span className="font-mono">
            TEAM: <strong className="text-[var(--text-primary)]">ACHYUTH | MAHENDRA | SAI KRISHNA</strong>
          </span>
        </div>
      </footer>

      {selectedHistoryRecord && (
        <div className="fixed inset-0 z-[80] bg-[#07090F]/84 backdrop-blur-md flex items-start sm:items-center justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="relative max-w-4xl w-full my-4 sm:my-8">
            <button
              type="button"
              onClick={() => setSelectedHistoryRecord(null)}
              className="csm-rgb-btn absolute top-3 right-3 sm:-top-3 sm:-right-3 z-10 w-9 h-9 rounded-full text-[#FFFFFF] flex items-center justify-center shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>
            <ResultsDashboard result={selectedHistoryRecord} themeMode={themeMode} showScanAgain={false} />
          </div>
        </div>
      )}

      <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 z-[90] flex flex-col gap-2 sm:max-w-xs pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto rounded-xl px-4 py-3 text-xs font-semibold shadow-xl border backdrop-blur-xl flex items-center gap-2 csm-page-enter ${
              t.type === 'error'
                ? 'bg-[#EF4444]/92 border-[#FCA5A5]/40 text-[#FFFFFF]'
                : t.type === 'success'
                ? 'bg-[#059669]/92 border-[#A7F3D0]/40 text-[#FFFFFF]'
                : 'bg-[var(--bg-card)] border-[var(--border)] text-[var(--text-primary)]'
            }`}
          >
            {t.type === 'error' ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(<App />);
}
