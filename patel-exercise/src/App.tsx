import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Zap, 
  Brain, 
  CheckCircle, 
  Play, 
  AlertCircle, 
  Loader2, 
  Flame,
  Volume2,
  VolumeX
} from "lucide-react";
import { ScreenState, RecoveryPlan, CurrentPhase, DesignPattern } from "./types";
import { Typewriter } from "./components/Typewriter";
import { BreathingGuide } from "./components/BreathingGuide";
import { AndroidPhoneWrapper } from "./components/AndroidPhoneWrapper";
import { ExerciseAnimeCharacter } from "./components/ExerciseAnimeCharacter";
import { NarutoNamaskara } from "./components/NarutoNamaskara";
import { speakText, stopSpeaks, getSpeechSettings, setSpeechSettings } from "./lib/speech";
import { getMCQQuestionsByCategory, MCQQuestion } from "./data/mcqs";

const THEME_CONFIGS = {
  EXECUTIVE_DARK: {
    bg: "bg-[#161616]",
    textMain: "text-white",
    textMuted: "text-white/60",
    textDimmed: "text-white/40",
    textSubtle: "text-white/20",
    border: "border-white/5",
    borderFocus: "focus:border-[#007bff]",
    accentText: "text-[#007bff]",
    accentTextHover: "hover:text-[#007bff] text-[#007bff]",
    accentBg: "bg-[#007bff]",
    accentBgHover: "hover:bg-blue-600",
    accentBorder: "border-[#007bff]/20",
    navBg: "bg-white/10",
    navActive: "bg-[#007bff]",
    card: "bg-[#222]/95 border-l-4 border-[#007bff] text-white",
    cardAccent: "bg-[#007bff]",
    button: "bg-[#007bff] hover:bg-blue-600 text-white shadow-[0_4px_20px_rgba(0,123,255,0.35)]",
    inputBg: "bg-white/5 border-white/20 text-white placeholder-white/20",
    fontSans: "font-sans", // Outfit
    fontSerif: "font-serif", // Playfair Display
    fontMono: "font-mono", // JetBrains Mono
    headerBg: "bg-[#161616]/40",
    navWrap: "max-w-4xl mx-auto",
    glow: "rgba(0, 123, 255, 0.05)",
    bannerSubtext: "System Active",
    testChimeBtn: "text-[#007bff] bg-[#007bff]/10 border-[#007bff]/20 hover:text-white hover:bg-[#007bff]/20",
    presetBtn: "bg-white/5 border-white/10 text-white/70 hover:border-[#007bff]/80 hover:text-white hover:bg-white/10",
    progressGlow: "shadow-[0_0_15px_rgba(0,123,255,0.5)]",
    statusText: "text-[#10b981]",
    statusTextFallback: "text-[#007bff]"
  },
  VINTAGE_SERENE: {
    bg: "bg-[#F4F5F0]", // Beautiful, gentle matcha/linen white background
    textMain: "text-[#2E3B2E]", // Soft charcoal-forest green primary text
    textMuted: "text-[#2E3B2E]/75",
    textDimmed: "text-[#2E3B2E]/55",
    textSubtle: "text-[#2E3B2E]/35",
    border: "border-[#4F6352]/15",
    borderFocus: "focus:border-[#4F6352]",
    accentText: "text-[#4F6352]", // Gentle sage forest green
    accentTextHover: "hover:text-[#4F6352] text-[#4F6352]",
    accentBg: "bg-[#4F6352]",
    accentBgHover: "hover:bg-[#3D4D40]",
    accentBorder: "border-[#4F6352]/20",
    navBg: "bg-[#4F6352]/10",
    navActive: "bg-[#4F6352]",
    card: "bg-[#FAFAF7] border-l-4 border-[#4F6352] text-[#2E3B2E] shadow-[0_12px_35px_rgba(79,99,82,0.06)] border border-[#4F6352]/10",
    cardAccent: "bg-[#4F6352]",
    button: "bg-[#4F6352] hover:bg-[#3D4D40] text-white shadow-[0_4px_15px_rgba(79,99,82,0.2)]",
    inputBg: "bg-[#4F6352]/5 border-[#4F6352]/15 text-[#2E3B2E] placeholder-[#2E3B2E]/35",
    fontSans: "font-inter", // Inter
    fontSerif: "font-cormorant", // Cormorant Garamond
    fontMono: "font-mono", // JetBrains Mono soft
    headerBg: "bg-[#F4F5F0]/65",
    navWrap: "max-w-4xl mx-auto",
    glow: "rgba(79, 99, 82, 0.04)",
    bannerSubtext: "Eye-Comfort Serenity Mode",
    testChimeBtn: "text-[#4F6352] bg-[#4F6352]/10 border-[#4F6352]/20 hover:text-white hover:bg-[#4F6352]",
    presetBtn: "bg-[#4F6352]/5 border-[#4F6352]/10 text-[#2E3B2E]/75 hover:border-[#4F6352] hover:text-[#2E3B2E] hover:bg-[#4F6352]/10",
    progressGlow: "shadow-[0_0_10px_rgba(79,99,82,0.15)]",
    statusText: "text-[#4A7C59]",
    statusTextFallback: "text-[#4F6352]"
  },
  TECH_BRUTALIST: {
    bg: "bg-[#090C09]",
    textMain: "text-[#39FF14]",
    textMuted: "text-[#39FF14]/85",
    textDimmed: "text-[#39FF14]/60",
    textSubtle: "text-[#39FF14]/40",
    border: "border-[#39FF14]/25",
    borderFocus: "focus:border-[#39FF14]",
    accentText: "text-[#39FF14]",
    accentTextHover: "hover:text-white text-[#39FF14]",
    accentBg: "bg-[#39FF14]",
    accentBgHover: "hover:bg-white hover:text-black",
    accentBorder: "border-[#39FF14]/40",
    navBg: "bg-[#39FF14]/15",
    navActive: "bg-[#39FF14]",
    card: "bg-black border-2 border-[#39FF14] text-[#39FF14] shadow-[6px_6px_0px_0px_rgba(57,255,20,0.25)]",
    cardAccent: "bg-[#39FF14]",
    button: "bg-[#39FF14] text-black hover:bg-white font-bold border border-[#39FF14] shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]",
    inputBg: "bg-black border-[#39FF14]/30 text-[#39FF14] placeholder-[#39FF14]/30",
    fontSans: "font-mono", // JetBrains Mono
    fontSerif: "font-mono", // JetBrains Mono
    fontMono: "font-mono", // JetBrains Mono
    headerBg: "bg-black",
    navWrap: "max-w-4xl mx-auto",
    glow: "rgba(57, 255, 20, 0.03)",
    bannerSubtext: "INDUSTRIAL PROTOCOL",
    testChimeBtn: "text-[#39FF14] bg-[#39FF14]/10 border-[#39FF14]/35 hover:bg-[#39FF14] hover:text-black",
    presetBtn: "bg-[#39FF14]/5 border-[#39FF14]/20 text-[#39FF14]/85 hover:bg-[#39FF14]/20 hover:text-white hover:border-[#39FF14]",
    progressGlow: "shadow-[0_0_12px_rgba(57,255,20,0.6)]",
    statusText: "text-[#39FF14] font-bold underline",
    statusTextFallback: "text-[#39FF14] font-bold"
  },
  SWISS_CHROME: {
    bg: "bg-[#ECEFF1]",
    textMain: "text-zinc-950",
    textMuted: "text-zinc-700",
    textDimmed: "text-zinc-500",
    textSubtle: "text-zinc-400",
    border: "border-black/15",
    borderFocus: "focus:border-black",
    accentText: "text-black",
    accentTextHover: "hover:text-black text-black",
    accentBg: "bg-black",
    accentBgHover: "hover:bg-zinc-800",
    accentBorder: "border-black/30",
    navBg: "bg-black/10",
    navActive: "bg-black",
    card: "bg-white border-2 border-black text-zinc-950 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
    cardAccent: "bg-black",
    button: "bg-black text-white hover:bg-zinc-800 font-bold border-2 border-black tracking-widest",
    inputBg: "bg-white border-black/25 text-zinc-950 placeholder-zinc-400",
    fontSans: "font-syne", // Syne (for visual flair)
    fontSerif: "font-inter", // Inter pairing
    fontMono: "font-mono", // mono for timer
    headerBg: "bg-white border-b-2 border-black",
    navWrap: "max-w-4xl mx-auto",
    glow: "rgba(0, 0, 0, 0.01)",
    bannerSubtext: "CHROME MINIMUM SPA",
    testChimeBtn: "text-black bg-zinc-100 hover:bg-black hover:text-white border-2 border-black",
    presetBtn: "bg-white border-2 border-black/30 text-zinc-700 hover:border-black hover:text-black hover:bg-zinc-50",
    progressGlow: "shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)]",
    statusText: "text-zinc-950 font-bold",
    statusTextFallback: "text-zinc-800"
  },
  SHINOBI_CLASSIC: {
    bg: "bg-[#0c0806]",
    textMain: "text-[#FF8100]",
    textMuted: "text-[#FF8100]/80",
    textDimmed: "text-[#FF8100]/55",
    textSubtle: "text-[#FF8100]/30",
    border: "border-[#FF5722]/30",
    borderFocus: "focus:border-[#FF5722]",
    accentText: "text-[#FF5722]",
    accentTextHover: "hover:text-white text-[#FF5722]",
    accentBg: "bg-[#FF5722]",
    accentBgHover: "hover:bg-[#E64A19]",
    accentBorder: "border-[#FF5722]/40",
    navBg: "bg-[#FF5722]/15",
    navActive: "bg-[#FF5722]",
    card: "bg-[#160f0c] border-2 border-[#FF5722] text-[#FFE0B2] shadow-[0_12px_35px_rgba(255,87,34,0.18)]",
    cardAccent: "bg-[#FF5722]",
    button: "bg-gradient-to-r from-[#FF5722] to-[#FFA000] hover:from-[#E64A19] hover:to-[#FF8F00] text-black font-extrabold uppercase tracking-widest shadow-[0_4px_22px_rgba(255,87,34,0.45)] border border-[#FFA000]/20",
    inputBg: "bg-[#1c1410] border-[#FF5722]/40 text-[#FFF3E0] placeholder-[#FF9800]/30",
    fontSans: "font-sans",
    fontSerif: "font-mono",
    fontMono: "font-mono",
    headerBg: "bg-[#0c0806]/95 border-b border-[#FF5722]/20",
    navWrap: "max-w-4xl mx-auto",
    glow: "rgba(255, 87, 34, 0.08)",
    bannerSubtext: "CLASSIC SHINOBI WAY",
    testChimeBtn: "text-[#FF9800] bg-[#FF5722]/15 border-[#FF5722]/30 hover:text-white hover:bg-[#FF5722]",
    presetBtn: "bg-[#FF5722]/10 border-[#FF5722]/20 text-[#FF9800]/85 hover:border-[#FF5722] hover:text-[#FF9800] hover:bg-[#FF5722]/20",
    progressGlow: "shadow-[0_0_18px_rgba(255,87,34,0.6)]",
    statusText: "text-[#FFA000] font-bold underline",
    statusTextFallback: "text-[#FF5722]"
  }
};

// Audio chime generator using standard Web Audio API
const playChime = () => {
  try {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = "sine";
    // Smart executive chime: clear consecutive tech tones
    const now = audioCtx.currentTime;
    osc.frequency.setValueAtTime(523.25, now); // C5
    osc.frequency.setValueAtTime(659.25, now + 0.12); // E5
    osc.frequency.setValueAtTime(783.99, now + 0.24); // G5
    osc.frequency.setValueAtTime(987.77, now + 0.36); // B5 (bright resolution)
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(now);
    osc.stop(now + 0.9);
  } catch (err) {
    console.warn("Audio Context block or unsupported browser:", err);
  }
};

const FORM_GUIDANCE_TIPS = {
  GENERAL: [
    "Keep your back upright, avoid slouching, and coordinate with your breathing.",
    "Make sure your shoulders are fully relaxed and kept low.",
    "Breathe deeply through your nose, and exhale thoroughly.",
    "Do not force or over-extend any stretch. Stand clear and safe.",
    "Ensure your knees remain slightly flexed for balanced foot stability."
  ],
  CRICKET: [
    "Hold your imaginary bat handle firmly and check your shoulder alignment.",
    "Keep your eyes level and steady as you complete your defensive stance.",
    "Step forward into the shadow drive balanced on your front knee.",
    "Gently swing your shoulders and check your wrist extension form."
  ],
  FOOTBALL: [
    "Lock your ankle firmly as you simulate receiving the football.",
    "Stay light on your toes for agile lateral response triggers.",
    "Keep your core engaged to stabilize your hips during defensive stances.",
    "Make sure your hips are loose and follow through with a gentle leg kick."
  ],
  BASKETBALL: [
    "Flex your knees for proper leg shock absorption and wrist follow-through.",
    "Extend your shooting hand high to simulate a high-arc release form.",
    "Spread your fingers wide as if holding a regulation basketball.",
    "Ensure balanced feet alignment upon simulating ball release landing."
  ],
  TENNIS: [
    "Flex your knees and rotate your hips completely on each side swing.",
    "Keep your eyes on the imaginary ball impact point as you swing.",
    "Keep your wrist firm yet relaxed to prevent muscle strain.",
    "Engage your shoulders fully on backhand simulation motions."
  ],
  BADMINTON: [
    "Keep your racket grip light and practice snappy wrist extension releases.",
    "Be light and dynamic on your toes for rapid side-to-side transitions.",
    "Reach overhead completely with your arm extended, avoiding lockups.",
    "Focus on returning swiftly to your neutral center guard pose."
  ]
};

const SUGGESTED_SUBJECTS = [
  "Cricket Practice",
  "Football Agility",
  "Basketball Warmup",
  "Tennis Alignment",
  "Badminton Reflexes"
];

const getLocalRecoveryPlan = (sport: string): RecoveryPlan => {
  const norm = sport.toLowerCase().trim();
  let bodyTask = {
    title: "Agility & Dynamic Footwork",
    instruction: "Perform dynamic foot drills: shadow-step side-to-side, keep knees slightly bent, and practice quick directional transitions."
  };
  let mindTask = {
    title: "Tactical Execution & Play Focus",
    instruction: "Practice focused sport choreography: swing an imaginary racket/bat or coordinate an visual gameplay release. Stay 100% focused."
  };
  let prepTask = {
    title: "Joint Alignments & Soft Stretches",
    instruction: "Cool down with gentle joint stretching: roll your shoulders, swing wrists calmly, and synchronize breathing to normal rate."
  };

  if (norm.includes("cricket")) {
    bodyTask = {
      title: "Cricket Defensive Footwork & Shadow Plays",
      instruction: "Assume batting stance. Take a small step forward, shadow-play a solid defensive cover drive, and recover starting stance."
    };
    mindTask = {
      title: "Visualizing Ball Spin & Field Strategies",
      instruction: "Close eyes, visualize diverse ball deliveries (fast, spin) arriving. Align your imaginary shoulder and practice steady tracking."
    };
    prepTask = {
      title: "Wrist rolls & Shoulder flexibility",
      instruction: "Calmly roll your forearms, stretch your shoulders, and slow down your heartbeat. Focus on high physical alignment."
    };
  } else if (norm.includes("football") || norm.includes("soccer")) {
    bodyTask = {
      title: "Football Shadow Agility & Rib Shuffles",
      instruction: "Dribble an imaginary ball, shuffle your feet rapidly in place, and perform light side-to-side body weaves."
    };
    mindTask = {
      title: "Tactical Spatial awareness and Playmaking",
      instruction: "Visualize receiving a pass, select a spot to score in the net, and coordinate ankle-lock swinging motions."
    };
    prepTask = {
      title: "Calf stretches & Hip alignment",
      instruction: "Exhale deeply while performing gentle side lunges to release tense glutes, hamstrings, and lower limbs."
    };
  } else if (norm.includes("basketball")) {
    bodyTask = {
      title: "Basketball Defensive Slide & Jump Warmup",
      instruction: "Drop your hips into defensive stance, slide laterally three paces left, then right, and execute soft vertical hops."
    };
    mindTask = {
      title: "Free-Throw Alignment & Shooting Form",
      instruction: "Position your feet, bring up your shooting hand under the imaginary ball, and follow through smoothly checking your release."
    };
    prepTask = {
      title: "Tricep extensions & Chest openings",
      instruction: "Inhale, raise your arms high to stretch out your lateral back muscles, and pull chest open calmly."
    };
  } else if (norm.includes("tennis")) {
    bodyTask = {
      title: "Tennis Court Agility & Side Lunges",
      instruction: "Perform brief split-steps, execute shadow forehands and backhands, shifting weight fluidly from feet to hips."
    };
    mindTask = {
      title: "Server Precision & Ball Trajectory Visuals",
      instruction: "Toss an imaginary tennis ball up, bring the racket over your head, and practice the perfect extension sweep."
    };
    prepTask = {
      title: "Rotator cuff rolls & Torso twists",
      instruction: "Slowly rotate your shoulders backwards, twist your upper back side-to-side, and release rib muscle tension."
    };
  } else if (norm.includes("badminton")) {
    bodyTask = {
      title: "Badminton Court Shuffles & Lunges",
      instruction: "Lunge forward to simulate a nets drop, recover backwards quickly on your toes, and repeat with light movements."
    };
    mindTask = {
      title: "Wrist Snap Drills & Overhead Mimicry",
      instruction: "Coordinate snappy shadow-smashes using short, high-efficiency wrist snaps. Keep your gaze level and ready."
    };
    prepTask = {
      title: "Neck release & Arm relaxation",
      instruction: "Slowly look left and right, drop your head forward gently, and breathe out to relieve overhead arm fatigue."
    };
  }

  return {
    isFallback: true,
    bodyTask,
    mindTask,
    prepTask
  };
};

export default function App() {
  const [screenState, setScreenState] = useState<ScreenState>("AUDIT");
  const [subject, setSubject] = useState("");
  const [theme, setTheme] = useState<DesignPattern>(() => {
    const saved = localStorage.getItem("recoveryProtocolTheme");
    return (saved as DesignPattern) || "VINTAGE_SERENE";
  });

  const handleThemeChange = (newTheme: DesignPattern) => {
    setTheme(newTheme);
    localStorage.setItem("recoveryProtocolTheme", newTheme);
  };
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recoveryPlan, setRecoveryPlan] = useState<RecoveryPlan | null>(null);
  
  // Voice speaker controllers states
  const [isMuted, setIsMuted] = useState(() => getSpeechSettings().isMuted);

  const toggleMute = () => {
    const nextVal = !isMuted;
    setIsMuted(nextVal);
    setSpeechSettings({ isMuted: nextVal });
    if (!nextVal) {
      speakText("Voice guidance activated.");
    } else {
      stopSpeaks();
    }
  };

  // Stop after each 5 min of exercise for 1 minute to drink a glass of water
  const [isWaterBreak, setIsWaterBreak] = useState(false);
  const [waterBreakSecondsRemaining, setWaterBreakSecondsRemaining] = useState(60);

  // States for timer
  const [secondsRemaining, setSecondsRemaining] = useState(900); // 15 mins = 900 seconds
  const [sessionCount, setSessionCount] = useState(0);

  // General Knowledge MCQ state engine
  const [sessionMcqs, setSessionMcqs] = useState<MCQQuestion[]>([]);
  const [activeMcqIndex, setActiveMcqIndex] = useState(0);
  const [mcqSecondsLeft, setMcqSecondsLeft] = useState(30);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [activeFormCheck, setActiveFormCheck] = useState("Stand upright with feet shoulder-width apart to form-ready your posture.");

  // Ticking effect for the live 30-second general education question block
  useEffect(() => {
    if (screenState !== "COUNTDOWN" || isWaterBreak || sessionMcqs.length === 0 || activeMcqIndex >= sessionMcqs.length) {
      return;
    }

    const intervalId = setInterval(() => {
      setMcqSecondsLeft((prev) => {
        if (prev <= 1) {
          // Question timer expired! Progress to next item
          setActiveMcqIndex((idx) => idx + 1);
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [screenState, isWaterBreak, sessionMcqs, activeMcqIndex]);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex
    }));
    
    // Read aloud to the user in clean english on selection
    if (!isMuted) {
      const optionLetter = String.fromCharCode(65 + optionIndex);
      const matchText = sessionMcqs[activeMcqIndex]?.options[optionIndex] || "";
      speakText(`Option ${optionLetter} selected: ${matchText}. Saved.`);
    }
  };

  const handleNextMcq = () => {
    setActiveMcqIndex((prev) => prev + 1);
    setMcqSecondsLeft(30);
  };

  // Load session count from LocalStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("completedRecoverySessions");
    if (stored) {
      setSessionCount(parseInt(stored, 10));
    }
  }, []);

  // Timer tick effect synchronizing active rest and 1-minute glass of water pauses
  useEffect(() => {
    if (screenState !== "COUNTDOWN") return;

    const timerId = setInterval(() => {
      if (isWaterBreak) {
        setWaterBreakSecondsRemaining((prev) => {
          if (prev <= 1) {
            setIsWaterBreak(false);
            // Resume core exercise counting phase by reducing core balance
            setSecondsRemaining((s) => s - 1);
            return 60;
          }
          return prev - 1;
        });
        return;
      }

      setSecondsRemaining((prev) => {
        const next = prev - 1;

        // Play sports-specific form guidance check every 45 seconds of active training to ensure proper practice
        if (next > 0 && next % 45 === 0) {
          const normSub = subject.toLowerCase();
          let pool = FORM_GUIDANCE_TIPS.GENERAL;
          let sportName = "General drill";
          if (normSub.includes("cricket")) {
            pool = FORM_GUIDANCE_TIPS.CRICKET;
            sportName = "Cricket Practice";
          } else if (normSub.includes("football") || normSub.includes("soccer")) {
            pool = FORM_GUIDANCE_TIPS.FOOTBALL;
            sportName = "Football Agility";
          } else if (normSub.includes("basketball")) {
            pool = FORM_GUIDANCE_TIPS.BASKETBALL;
            sportName = "Basketball Warmup";
          } else if (normSub.includes("tennis")) {
            pool = FORM_GUIDANCE_TIPS.TENNIS;
            sportName = "Tennis Alignment";
          } else if (normSub.includes("badminton")) {
            pool = FORM_GUIDANCE_TIPS.BADMINTON;
            sportName = "Badminton Reflexes";
          }

          const tipIndex = Math.floor(next / 45) % pool.length;
          const tip = pool[tipIndex];
          const guidanceText = next % 90 === 0 
            ? `Proper Form: ${FORM_GUIDANCE_TIPS.GENERAL[Math.floor(next / 90) % FORM_GUIDANCE_TIPS.GENERAL.length]}`
            : `Form advice for ${sportName}: ${tip}`;
          
          setActiveFormCheck(guidanceText);
          speakText(guidanceText);
        }

        // Stop after each 5 min of exercise (exactly at 600 and 300 second thresholds)
        if (next === 600 || next === 300) {
          playChime();
          setIsWaterBreak(true);
          setWaterBreakSecondsRemaining(60);
          return prev; // Lock core countdown ticks at water stop boundaries
        } else if (next <= 0) {
          clearInterval(timerId);
          playChime();
          // Persist the finalized session output
          const updated = sessionCount + 1;
          setSessionCount(updated);
          localStorage.setItem("completedRecoverySessions", String(updated));
          setScreenState("FINISH");
          return 0;
        }

        return next;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [screenState, sessionCount, isWaterBreak, subject, isMuted]);

  // Determine active phase based on countdown progression
  const currentPhase: CurrentPhase = 
    secondsRemaining > 600 ? "BODY" : secondsRemaining > 300 ? "MIND" : "PREP";

  // Retreive active task for typewriter box
  const getCurrentTask = () => {
    if (!recoveryPlan) return { title: "Loading phase...", instruction: "Securing instruction feed." };
    if (currentPhase === "BODY") return recoveryPlan.bodyTask;
    if (currentPhase === "MIND") return recoveryPlan.mindTask;
    return recoveryPlan.prepTask;
  };

  const currentTask = getCurrentTask();

  // Dynamic voice synthesis effect (easy English guides)
  useEffect(() => {
    if (screenState !== "COUNTDOWN" || isMuted) {
      stopSpeaks();
      return;
    }

    if (isWaterBreak) {
      if (secondsRemaining === 600) {
        speakText("Time for a hydration break. Stop exercise, stand up, and drink a refreshing glass of water. Allow your companion to show you how to refresh.");
      } else {
        speakText("Water break. Take a moment to drink another glass of water. Keep your body hydrated to wash away academic stress.");
      }
    } else {
      const task = getCurrentTask();
      const phaseId = currentPhase === "BODY" ? "one" : currentPhase === "MIND" ? "two" : "three";
      const intro = `Phase ${phaseId} recovery begins. ${task.title}. Let's read the instructions: ${task.instruction}`;
      speakText(intro);
    }

    return () => stopSpeaks();
  }, [screenState, currentPhase, isWaterBreak, isMuted, recoveryPlan]);

  // Calculate percentage of timer elapsed for progress bar segments
  const getSegmentProgress = (phase: CurrentPhase) => {
    if (phase === "BODY") {
      if (secondsRemaining <= 600) return 100;
      if (secondsRemaining >= 900) return 0;
      return ((900 - secondsRemaining) / 300) * 100;
    }
    if (phase === "MIND") {
      if (secondsRemaining > 600) return 0;
      if (secondsRemaining <= 300) return 100;
      return ((600 - secondsRemaining) / 300) * 100;
    }
    if (phase === "PREP") {
      if (secondsRemaining > 300) return 0;
      if (secondsRemaining <= 0) return 100;
      return ((300 - secondsRemaining) / 300) * 100;
    }
    return 0;
  };

  // Skip Phase Action
  const handleSkipPhase = () => {
    stopSpeaks();
    setIsWaterBreak(false);
    let targetSeconds = 0;
    if (secondsRemaining > 600) {
      targetSeconds = 600; // Skip straight to Mind
    } else if (secondsRemaining > 300) {
      targetSeconds = 300; // Skip straight to Prep
    } else {
      targetSeconds = 0; // Skip to Finish
    }

    playChime();
    setSecondsRemaining(targetSeconds);

    if (targetSeconds === 0) {
      const updated = sessionCount + 1;
      setSessionCount(updated);
      localStorage.setItem("completedRecoverySessions", String(updated));
      setScreenState("FINISH");
    }
  };

  // Initiate physical/cognitive analysis and retrieve Gemini recovery schema
  const handleStartRecovery = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!subject.trim()) return;

    setLoading(true);
    setError(null);
    setIsWaterBreak(false);

    try {
      let data: RecoveryPlan;
      try {
        const response = await fetch("/api/recover", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subject: subject.trim() })
        });

        if (!response.ok) {
          throw new Error("Local fallback active");
        }
        data = await response.json();
      } catch (fe) {
        // Highly resilient offline-first dynamic program generator!
        data = getLocalRecoveryPlan(subject);
      }

      setRecoveryPlan(data);

      // Load specific target MCQ questions on start action
      const questions = getMCQQuestionsByCategory(subject.trim());
      setSessionMcqs(questions);
      setActiveMcqIndex(0);
      setMcqSecondsLeft(30);
      setUserAnswers({});

      setSecondsRemaining(900); // 15:00
      playChime();
      setScreenState("COUNTDOWN");
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred during tactical sync.");
    } finally {
      setLoading(false);
    }
  };

  // Reset metrics and return to screen 1 (Audit)
  const handleAbort = () => {
    stopSpeaks();
    setIsWaterBreak(false);
    setSecondsRemaining(900);
    setRecoveryPlan(null);
    setScreenState("AUDIT");
  };

  // Helper formatting for countdown digits
  const formatCountdown = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const cfg = THEME_CONFIGS[theme];

  return (
    <AndroidPhoneWrapper
      theme={theme}
      onThemeToggle={handleThemeChange}
      onHomeClick={handleAbort}
      onBackClick={handleAbort}
      sessionCount={sessionCount}
    >
      <div className={`min-h-screen w-full ${cfg.bg} ${cfg.textMain} flex flex-col justify-between overflow-x-hidden relative ${cfg.fontSans} transition-all duration-300`}>
      
      {/* Visual background overlays from Immersive Theme */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle at 50% 50%, ${cfg.glow} 0%, transparent 80%)` }}></div>
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" style={{ backgroundImage: theme === "TECH_BRUTALIST" ? "radial-gradient(#39FF14 1px, transparent 1px)" : theme === "VINTAGE_SERENE" ? "radial-gradient(#8B6230 1px, transparent 1px)" : theme === "SHINOBI_CLASSIC" ? "radial-gradient(#FF5722 1px, transparent 1px)" : "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
      <div className={`absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-${theme === "TECH_BRUTALIST" ? "[#39FF14]" : theme === "VINTAGE_SERENE" ? "[#8B6230]" : theme === "SHINOBI_CLASSIC" ? "[#FF5722]" : theme === "SWISS_CHROME" ? "black" : "[#007bff]"} to-transparent opacity-30`}></div>

      {/* Corporate Professional Header with Dynamic Theme Calibrator */}
      <header className={`flex flex-col lg:flex-row justify-between items-start lg:items-center p-6 md:p-8 pb-6 border-b ${cfg.border} relative z-10 ${cfg.headerBg} backdrop-blur-sm gap-4 transition-colors`}>
        <div className="space-y-1">
          <p className={`text-[10px] font-mono tracking-[0.3em] ${cfg.statusTextFallback} uppercase font-bold`}>{cfg.bannerSubtext}</p>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight uppercase leading-tight font-sans">Executive Recovery Protocol</h1>
        </div>
        
        {/* Dynamic Pattern Switcher Widget */}
        <div className="flex flex-col items-start lg:items-center gap-1.5 shrink-0 w-full lg:w-auto">
          <p className={`text-[9px] font-mono tracking-[0.2em] ${cfg.textDimmed} uppercase leading-none`}>Design Pattern // Font Style</p>
          <div className="flex flex-wrap gap-1 bg-black/15 p-1 rounded-sm border border-white/5 w-full lg:w-auto justify-start">
            {(["EXECUTIVE_DARK", "VINTAGE_SERENE", "TECH_BRUTALIST", "SWISS_CHROME", "SHINOBI_CLASSIC"] as DesignPattern[]).map((p) => {
              const names = {
                EXECUTIVE_DARK: "🌌 Cosmic Cobalt",
                VINTAGE_SERENE: "🌿 Serene Sage",
                TECH_BRUTALIST: "📟 Brutalist Neon",
                SWISS_CHROME: "🔲 Swiss Chrome",
                SHINOBI_CLASSIC: "🍥 Classic Shinobi"
              };
              const active = theme === p;
              return (
                <button
                  key={p}
                  onClick={() => handleThemeChange(p)}
                  className={`text-[9px] font-mono uppercase px-2.5 py-1.5 transition-all cursor-pointer select-none border-b-2 ${
                    active 
                      ? `${cfg.accentBg} text-white border-white/40 font-bold` 
                      : `${cfg.textMuted} border-transparent hover:text-white hover:bg-white/5`
                  }`}
                >
                  {names[p]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex justify-between items-center sm:text-right gap-4 pt-1 lg:pt-0 shrink-0 w-full lg:w-auto">
          <div className="text-left lg:text-right hidden sm:block">
            <p className={`text-[10px] font-mono tracking-[0.3em] ${cfg.textDimmed} uppercase leading-none`}>Diagnostics</p>
            <p className={`text-[9px] font-mono ${cfg.textMuted} tracking-widest mt-1 uppercase`}>Voice Synthesis Engine ON</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={toggleMute}
              title={isMuted ? "Unmute Voice Guide" : "Mute Voice Guide"}
              className={`text-[10px] sm:text-xs font-mono transition-all px-3 py-1.5 flex items-center gap-1.5 cursor-pointer uppercase border ${
                isMuted 
                  ? "bg-red-500/15 text-red-500 border-red-500/20 hover:bg-red-500/25" 
                  : cfg.testChimeBtn
              }`}
            >
              {isMuted ? (
                <VolumeX id="test-audio-mute" className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Volume2 id="test-audio-vol" className="w-3.5 h-3.5 shrink-0 animate-bounce" />
              )}
              {isMuted ? "VOICE OFF" : "VOICE ON"}
            </button>
            <button
              onClick={playChime}
              title="Audio Test Diagnostic Signal"
              className={`text-[10px] sm:text-xs font-mono transition-all rounded-xs px-3 py-1.5 flex items-center gap-1.5 cursor-pointer uppercase ${cfg.testChimeBtn}`}
            >
              CHIME
            </button>
          </div>
        </div>
      </header>
      {/* Segmented Navigation tracker - displayed during countdown phase */}
      <nav className={`w-full flex gap-2 px-6 md:px-10 pt-6 pb-0 z-10 ${cfg.navWrap}`}>
        <div className={`flex-1 h-2 relative rounded-xs overflow-hidden transition-all ${cfg.navBg}`}>
          <div 
            className={`absolute left-0 top-0 h-full ${cfg.navActive} ${cfg.progressGlow} transition-all duration-300`}
            style={{ width: `${screenState === "COUNTDOWN" ? getSegmentProgress("BODY") : screenState === "FINISH" ? 100 : 0}%` }}
          />
        </div>
        <div className={`flex-1 h-2 relative rounded-xs overflow-hidden transition-all ${cfg.navBg}`}>
          <div 
            className={`absolute left-0 top-0 h-full ${cfg.navActive} ${cfg.progressGlow} transition-all duration-300`}
            style={{ width: `${screenState === "COUNTDOWN" ? getSegmentProgress("MIND") : screenState === "FINISH" ? 100 : 0}%` }}
          />
        </div>
        <div className={`flex-1 h-2 relative rounded-xs overflow-hidden transition-all ${cfg.navBg}`}>
          <div 
            className={`absolute left-0 top-0 h-full ${cfg.navActive} ${cfg.progressGlow} transition-all duration-300`}
            style={{ width: `${screenState === "COUNTDOWN" ? getSegmentProgress("PREP") : screenState === "FINISH" ? 100 : 0}%` }}
          />
        </div>
      </nav>

      {/* Main interactive stage */}
      <main className="flex-grow flex flex-col items-center justify-center p-6 md:p-10 z-10 relative max-w-4xl mx-auto w-full">
        <AnimatePresence mode="wait">
          
          {/* STATE 1: AUDIT (THE INPUT) */}
          {screenState === "AUDIT" && (
            <motion.div
              key="audit-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full max-w-2xl text-center space-y-6 lg:space-y-10 py-4 lg:py-6"
            >
              <div className="space-y-3">
                <p className={`text-[11px] font-mono tracking-[0.4em] ${cfg.statusTextFallback} uppercase italic font-bold`}>State 1: The Audit</p>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight uppercase leading-none selection:bg-[#007bff]/45 animate-fade-in">
                  WHAT DID YOU JUST CRUSH?
                </h2>
                <p className={`text-sm ${cfg.textMuted} max-w-md mx-auto leading-relaxed`}>
                  Decalibrate library hunch and muscle strain loops. Input your preferred sport or select a target shortcut to calibrate your 15-minute training drill.
                </p>
              </div>

              <NarutoNamaskara theme={theme} />

              <form onSubmit={handleStartRecovery} className="space-y-8 flex flex-col items-center w-full">
                <div className="w-full max-w-md relative">
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Enter preferred sport/activity to practice (Cricket, Football...)"
                    className={`w-full border-b text-center text-lg md:text-xl tracking-wide focus:outline-none transition-all py-3 px-4 ${cfg.inputBg} ${cfg.borderFocus}`}
                    disabled={loading}
                    autoFocus
                  />
                  {subject.trim() && (
                    <span className={`absolute right-0 bottom-3 text-[9px] font-mono ${cfg.statusTextFallback} tracking-widest uppercase animate-pulse`}>
                      TGT LOCK
                    </span>
                  )}
                </div>

                {/* Micro-Preset Chips */}
                <div className="space-y-2 text-center w-full max-w-xl">
                  <p className={`text-[9px] font-mono ${cfg.textSubtle} tracking-[0.2em] uppercase`}>Target Shortcuts</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {SUGGESTED_SUBJECTS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setSubject(preset)}
                        disabled={loading}
                        className={`px-3.5 py-1.5 text-[10px] font-mono uppercase tracking-wider rounded-none transition-all cursor-pointer ${cfg.presetBtn}`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                {error && (
                  <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-left max-w-md w-full">
                    <AlertCircle id="audit-error" className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || !subject.trim()}
                  className={`w-full max-w-sm py-4.5 px-8 font-mono font-bold tracking-[0.2em] uppercase text-xs flex items-center justify-center gap-2.5 transition-all outline-none rounded-none shadow-xl ${
                    loading 
                      ? `${cfg.accentBg}/50 ${cfg.textMuted} cursor-not-allowed border ${cfg.border}`
                      : subject.trim()
                        ? `${cfg.button} cursor-pointer hover:scale-[1.01]`
                        : `${cfg.inputBg} cursor-not-allowed`
                  }`}
                >
                  {loading ? (
                    <>
                      <Loader2 id="analyzer-spin-icon" className="w-4 h-4 animate-spin text-white" />
                      GENERATING ROI PLAN...
                    </>
                  ) : (
                    <>
                      <Play id="play-trigger-icon" className="w-4 h-4 fill-white text-white" />
                      START 15-MIN RECOVERY
                    </>
                  )}
                </button>
              </form>

              {/* Status metrics footer */}
              <div className="w-full max-w-md mx-auto pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-white/30 gap-2">
                <span className="flex items-center gap-1.5 uppercase">
                  <Flame id="day-streak-indicator" className="w-3.5 h-3.5 text-[#007bff]" />
                  PERFORMANCE LEDGER: {sessionCount} SECURED
                </span>
                <span>ZERO DRIFT CONGRUENCY</span>
              </div>
            </motion.div>
          )}

          {/* STATE 2: ACTIVE RESET (THE COUNTDOWN) */}
          {screenState === "COUNTDOWN" && (
            <motion.div
              key="countdown-view"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.35 }}
              className="w-full max-w-3xl flex flex-col items-center space-y-6 lg:space-y-10 py-3 lg:py-6 text-center animate-fadeIn"
            >
              <div className="space-y-2">
                <p className={`text-[11px] font-mono tracking-[0.4em] ${cfg.textDimmed} uppercase italic`}>Recovering From</p>
                <p className={`text-2xl md:text-3xl font-light tracking-wide uppercase ${cfg.textMain} ${cfg.fontSans}`}>{subject}</p>
              </div>

              {/* Countdown clock with visual glow effects - Optimally aligned and sized for smart device views */}
              <div className="relative flex flex-col items-center select-none">
                <div className={`absolute -inset-10 ${isWaterBreak ? "bg-cyan-500/10" : `${cfg.accentBg}/10`} blur-[90px] rounded-full`}></div>
                
                <span className={`relative z-10 text-5xl min-[360px]:text-6xl sm:text-7xl md:text-[115px] lg:text-[160px] font-mono font-black tracking-tighter leading-none tabular-nums ${
                  isWaterBreak ? "text-cyan-500 font-bold" : cfg.textMain
                }`}>
                  {isWaterBreak 
                    ? `00:${String(waterBreakSecondsRemaining).padStart(2, "0")}` 
                    : formatCountdown(secondsRemaining)
                  }
                </span>
                
                <div className={`mt-2.5 px-4 py-1 border relative z-10 ${
                  isWaterBreak ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-500" : `${cfg.accentBg}/15 ${cfg.border} ${cfg.accentText}`
                }`}>
                  <p className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase">
                    {isWaterBreak ? "💧 HYDRATION STOP" : "Countdown Clock Source"}
                  </p>
                </div>
              </div>

              {/* Dynamic 5-Question MCQ Brain Training System */}
              {!isWaterBreak && sessionMcqs.length > 0 && (
                <div className={`w-full max-w-2xl px-5 py-4 rounded-none border text-left relative overflow-hidden ${cfg.card}`}>
                  {activeMcqIndex < sessionMcqs.length ? (
                    <div className="space-y-4">
                      {/* Telemetry Header */}
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-white/10 pb-2.5">
                        <div className="flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full ${cfg.accentBg} animate-ping`} />
                          <p className="text-[9px] font-mono font-bold tracking-widest uppercase">
                            🧠 COGNITIVE EXERCISE • QUESTION {activeMcqIndex + 1} OF 5
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 text-[9px] font-mono text-white/50 bg-black/35 px-2 py-0.5 border border-white/5 uppercase">
                          <span>Progress Timer:</span>
                          <span className={`font-bold ${mcqSecondsLeft <= 5 ? "text-red-400 animate-pulse" : "text-emerald-400"}`}>
                            {mcqSecondsLeft}s
                          </span>
                        </div>
                      </div>

                      {/* shrinking indicator line matching standard theme colors */}
                      <div className="w-full h-1 bg-white/5 relative overflow-hidden">
                        <motion.div
                          key={activeMcqIndex}
                          initial={{ width: "100%" }}
                          animate={{ width: `${(mcqSecondsLeft / 30) * 100}%` }}
                          transition={{ duration: 1, ease: "linear" }}
                          className={`absolute top-0 left-0 h-full ${cfg.accentBg}`}
                        />
                      </div>

                      {/* Question Content */}
                      <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                        {sessionMcqs[activeMcqIndex].question}
                      </p>

                      {/* Choices Grid */}
                      <div className="grid grid-cols-1 gap-2 pt-1">
                        {sessionMcqs[activeMcqIndex].options.map((opt, oIdx) => {
                          const optionLetter = String.fromCharCode(65 + oIdx);
                          const isSelected = userAnswers[sessionMcqs[activeMcqIndex].id] === oIdx;
                          const activeSelectBg = theme === "TECH_BRUTALIST"
                            ? "bg-[#39FF14] text-black border-[#39FF14]"
                            : theme === "VINTAGE_SERENE"
                            ? "bg-[#4F6352] text-white border-[#4F6352]"
                            : "bg-[#007bff] text-white border-[#007bff]";

                          return (
                            <button
                              key={oIdx}
                              onClick={() => handleSelectOption(sessionMcqs[activeMcqIndex].id, oIdx)}
                              className={`w-full text-left p-2.5 text-xs border transition-all cursor-pointer flex justify-between items-center ${
                                isSelected
                                  ? `${activeSelectBg} font-bold shadow-sm`
                                  : "border-white/10 hover:border-white/20 hover:bg-white/5 text-inherit"
                              }`}
                            >
                              <span className="flex items-center gap-2">
                                <span className={`w-4.5 h-4.5 rounded-sm flex items-center justify-center text-[9px] font-mono font-bold border ${isSelected ? "border-white/30" : "border-white/10"} shrink-0`}>
                                  {optionLetter}
                                </span>
                                <span>{opt}</span>
                              </span>
                              {isSelected && (
                                <span className="text-[9px] font-mono uppercase bg-white/15 px-1.5 py-0.5 rounded-xs">
                                  ✓ SAVED
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Skipping flow control */}
                      <div className="flex justify-between items-center text-[9px] font-mono opacity-50 pt-1">
                        <span>Pick your option to lock in for scoring</span>
                        {userAnswers[sessionMcqs[activeMcqIndex].id] !== undefined && (
                          <button
                            onClick={handleNextMcq}
                            className="flex items-center gap-0.5 hover:underline text-emerald-400 font-bold uppercase cursor-pointer"
                          >
                            Skip Timer ➔
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 py-2">
                      <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b ${cfg.border} pb-2.5`}>
                        <div className="flex items-center gap-2">
                          <CheckCircle className={`w-4.5 h-4.5 shrink-0 ${theme === "TECH_BRUTALIST" ? "text-[#39FF14]" : "text-emerald-500"}`} />
                          <h4 className="text-xs font-bold font-mono tracking-widest uppercase">
                            🏆 COGNITIVE PROTOCOL SECURED
                          </h4>
                        </div>
                        {(() => {
                          let score = 0;
                          sessionMcqs.forEach((q) => {
                            const uAns = userAnswers[q.id];
                            if (uAns !== undefined && uAns === q.correctIndex) {
                              score += 1;
                            }
                          });
                          const pct = Math.round((score / sessionMcqs.length) * 100);
                          return (
                            <span className={`text-[10px] font-mono font-bold ${theme === "TECH_BRUTALIST" ? "text-[#39FF14] bg-[#39FF14]/10 border-[#39FF14]/30" : "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"} px-2.5 py-0.5 border rounded-xs`}>
                              SCORE: {score}/5 ({pct}%)
                            </span>
                          );
                        })()}
                      </div>

                      <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                        {sessionMcqs.map((q, idx) => {
                          const uAns = userAnswers[q.id];
                          const isCorrect = uAns !== undefined && uAns === q.correctIndex;
                          const hasAns = uAns !== undefined;
                          const correctLetter = String.fromCharCode(65 + q.correctIndex);
                          const userLetter = hasAns ? String.fromCharCode(65 + uAns) : "Timed Out";

                          return (
                            <div key={q.id} className={`border-l-2 ${cfg.border} pl-3 py-0.5 space-y-1 text-xs`}>
                              <p className={`font-semibold ${cfg.textMain}`}>
                                <span className={`font-mono text-[10px] mr-1 ${cfg.textDimmed}`}>Q{idx + 1}.</span>
                                {q.question}
                              </p>
                              <div className="flex flex-wrap gap-1.5 text-[9px] font-mono uppercase">
                                <span className={`px-1.5 py-0.5 rounded-none border ${
                                  !hasAns
                                    ? "bg-amber-100/10 text-amber-300 border-amber-300/20"
                                    : isCorrect
                                    ? "bg-emerald-100/10 text-emerald-400 border-emerald-400/20"
                                    : "bg-red-100/10 text-red-400 border-red-400/20"
                                }`}>
                                  {!hasAns ? "⏳ TIMEOUT" : isCorrect ? "✓ RIGHT" : "✗ WRONG"}
                                </span>
                                <span className={cfg.textMuted}>
                                  Selected: {userLetter}
                                </span>
                                <span className="text-emerald-400 font-bold">
                                  Correct: {correctLetter}
                                </span>
                              </div>
                              <p className={`text-[10px] leading-relaxed italic ${cfg.textDimmed}`}>
                                {q.explanation}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Synchronized Physical & Cognitive Guides: Breathing and Anime Trainer Companion */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl px-2 items-center justify-center">
                <BreathingGuide theme={theme} />
                <ExerciseAnimeCharacter 
                  theme={theme} 
                  currentPhase={currentPhase} 
                  taskTitle={isWaterBreak ? "Hydrate with a glass of water" : currentTask.title} 
                  isWaterBreak={isWaterBreak}
                  onExit={handleAbort}
                />
              </div>

              {/* Live Form Execution & Voice Coach Panel */}
              <div className={`w-full max-w-2xl p-5 text-left border relative overflow-hidden transition-all duration-300 ${
                theme === "TECH_BRUTALIST" 
                  ? "bg-[#39FF14]/5 border-[#39FF14]/30 text-[#39FF14]" 
                  : theme === "VINTAGE_SERENE" 
                    ? "bg-[#4F6352]/5 border-[#4F6352]/30 text-zinc-800" 
                    : "bg-emerald-500/5 border-emerald-500/30 text-emerald-200"
              }`}>
                <div className="flex items-center gap-2 border-b border-white/10 pb-2 mb-2.5">
                  <span className={`h-2 w-2 rounded-full animate-ping ${
                    theme === "TECH_BRUTALIST" 
                      ? "bg-[#39FF14]" 
                      : theme === "VINTAGE_SERENE" 
                        ? "bg-[#4F6352]" 
                        : "bg-emerald-400"
                  }`} />
                  <span className={`text-[10px] font-mono font-bold tracking-wider uppercase ${
                    theme === "TECH_BRUTALIST" 
                      ? "text-[#39FF14]" 
                      : theme === "VINTAGE_SERENE" 
                        ? "text-[#4F6352]" 
                        : "text-emerald-400"
                  }`}>
                    📢 SPORTS FORM & COACH VOICE INSTRUCTIONS
                  </span>
                </div>
                <p className="text-xs leading-relaxed opacity-90 italic">
                  "{activeFormCheck}"
                </p>
                <div className="text-[9px] font-mono opacity-50 mt-1.5 flex justify-between items-center">
                  <span>💡 Tracking physical movements and speaking directions every 45s of active training.</span>
                  <span className={`font-bold uppercase animate-pulse ${
                    theme === "TECH_BRUTALIST" 
                      ? "text-[#39FF14]" 
                      : theme === "VINTAGE_SERENE" 
                        ? "text-[#4F6352]" 
                        : "text-emerald-400"
                  }`}>
                    COACH ACTIVE
                  </span>
                </div>
              </div>

              {/* Typewriter Instruction container matching Design HTML */}
              <div className={`w-full max-w-2xl p-8 relative overflow-hidden text-left ${isWaterBreak ? "bg-cyan-500/5 border-l-4 border-cyan-500 text-zinc-900 border border-cyan-500/10" : cfg.card}`}>
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 3v6h8V3h-8zm6 4h-4V5h4v2zm-6 14h8v-6h-8v6zm6-4h-4v2h4v-2zM3 21h8v-6H3v6zm2-4h4v2H5v-2zM3 3v6h8V3H3zm6 4H5V5h4v2z"/>
                  </svg>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-0.5 ${isWaterBreak ? "bg-cyan-500" : cfg.accentBg} text-[10px] font-bold uppercase tracking-wider text-white select-none`}>
                      {isWaterBreak 
                        ? `💧 SPECIAL RECOVERY STOP • HYDRATING` 
                        : `Phase ${currentPhase === "BODY" ? "1: Body" : currentPhase === "MIND" ? "2: Mind" : "3: Prep"} • ${currentTask.title}`
                      }
                    </span>
                    <div className={`h-[1px] flex-1 ${cfg.border} opacity-20`}></div>
                  </div>
                  
                  <div key={isWaterBreak ? "water" : currentPhase + "-" + currentTask.title} className={`text-xl md:text-2xl ${cfg.fontSerif} font-medium leading-relaxed italic ${isWaterBreak ? "text-cyan-700 font-semibold" : ""}`}>
                    <Typewriter 
                      text={isWaterBreak 
                        ? "Take a slow, deep breath, stand up, and drink a refreshing glass of water. Replenishing fluid increases cerebral blood circulation, allowing you to resume your work with absolute cognitive vitality." 
                        : currentTask.instruction
                      } 
                      className={`${cfg.fontSerif} text-xl md:text-2xl font-medium leading-relaxed italic`} 
                    />
                  </div>
                </div>
              </div>

              {/* Countdown actions bottom controls */}
              <footer className="w-full pt-4 flex flex-col sm:flex-row justify-between items-center z-10 gap-6">
                <div className="flex gap-6 items-center">
                  <button 
                    onClick={handleAbort}
                    className={`text-[11px] font-bold tracking-[0.2em] uppercase border px-8 py-3.5 transition-all rounded-none cursor-pointer ${
                      theme === "SWISS_CHROME" 
                        ? "border-black text-black hover:bg-black hover:text-white"
                        : theme === "VINTAGE_SERENE"
                        ? "border-[#8B6230] text-[#8B6230] hover:bg-[#8B6230] hover:text-white"
                        : "border-white/20 text-white/50 hover:bg-white hover:text-black hover:border-white"
                    }`}
                  >
                    Abort System
                  </button>
                  <button 
                    onClick={handleSkipPhase}
                    className={`text-[11px] font-bold tracking-[0.2em] uppercase hover:underline transition-all cursor-pointer ${cfg.textMuted}`}
                  >
                    Skip Phase
                  </button>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-right hidden sm:block font-mono">
                    <p className={`text-[10px] ${cfg.textSubtle} uppercase tracking-widest`}>System Status</p>
                    {recoveryPlan?.isFallback ? (
                      <p className={`text-xs ${cfg.statusTextFallback} font-bold tracking-wider`}>LOCAL SECURED PROTOCOL // NOMINAL</p>
                    ) : (
                      <p className={`text-xs ${cfg.statusText} font-bold tracking-wider`}>NOMINAL // ROI OPTIMIZING</p>
                    )}
                  </div>
                  <div className={`h-9 w-9 rounded-full border-2 ${cfg.accentText === "text-black" ? "border-black" : "border-[#007bff]"} border-t-transparent animate-spin`}></div>
                </div>
              </footer>
            </motion.div>
          )}

          {/* STATE 3: FINISH */}
          {screenState === "FINISH" && (
            <motion.div
              key="finish-view"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-2xl text-center space-y-10 py-6"
            >
              <div className="space-y-2">
                <p className={`text-[11px] font-mono tracking-[0.3em] ${cfg.statusText} uppercase font-bold`}>SYSTEM RESTORED</p>
                <div className="relative inline-block select-none">
                  <div className={`absolute -inset-10 ${cfg.accentBg}/10 blur-[70px] rounded-full`}></div>
                  <span className={`text-[110px] md:text-[145px] font-mono font-black tracking-tighter leading-none ${cfg.accentText} drop-shadow-[0_0_35px_rgba(16,185,129,0.15)]`}>
                    100%
                  </span>
                </div>
                <h2 className={`text-2xl md:text-3xl font-extrabold tracking-tight uppercase ${cfg.textMain}`}>SYSTEM ROI ACHIEVED</h2>
              </div>

              {/* Status readout with Custom dynamic border matching Design pattern styling */}
              <div className={`w-full max-w-xl p-8 relative overflow-hidden text-left mx-auto ${cfg.card}`}>
                <p className={`text-lg md:text-xl ${cfg.fontSerif} font-medium leading-relaxed italic`}>
                  "YOU ARE PLACEMENT READY. CHROME TABS MAY REMAIN ACTIVE, BUT YOUR REPAIRED BRAIN IS FULLY ARMED."
                </p>
              </div>

              {/* Performance metrics breakdown */}
              <div className={`w-full max-w-sm border rounded-none p-5 space-y-3 font-mono text-xs mx-auto text-left ${cfg.inputBg}`}>
                <div className={`flex justify-between items-center border-b ${cfg.border} pb-2`}>
                  <span className={`${cfg.textDimmed} uppercase`}>SUBJECT SECURED:</span>
                  <span className={`font-bold max-w-[170px] break-all text-right ${cfg.textMain}`}>{subject}</span>
                </div>
                <div className={`flex justify-between items-center border-b ${cfg.border} pb-2`}>
                  <span className={`${cfg.textDimmed} uppercase`}>COGNITIVE LOCK:</span>
                  <span className={`font-bold ${cfg.textMain}`}>15:00 SECURED</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className={`${cfg.textDimmed} uppercase`}>CUMULATIVE STREAK:</span>
                  <span className={`${theme === "SWISS_CHROME" ? "text-zinc-950" : theme === "VINTAGE_SERENE" ? "text-[#8B6230]" : "text-[#39FF14]"} font-bold`}>{sessionCount} RECOVERIES</span>
                </div>
              </div>

              {/* MCQ Cognitive Recovery results panel showing justifications and verified answers */}
              {sessionMcqs.length > 0 && (() => {
                let quizScore = 0;
                sessionMcqs.forEach((q) => {
                  const uAns = userAnswers[q.id];
                  if (uAns !== undefined && uAns === q.correctIndex) {
                    quizScore += 1;
                  }
                });
                const accuracy = Math.round((quizScore / sessionMcqs.length) * 100);

                return (
                  <div className="w-full max-w-xl mx-auto space-y-3 text-left">
                    <div className={`p-5 border ${cfg.border} ${cfg.inputBg} relative overflow-hidden shadow-sm`}>
                      <div className="flex justify-between items-center border-b border-white/10 pb-2.5 mb-3">
                        <div className="space-y-0.5">
                          <span className="text-[8px] font-mono opacity-55 tracking-wider uppercase font-bold">EXECUTIVE VERDICT SUMMARY</span>
                          <h3 className="text-xs font-bold uppercase font-mono tracking-wide flex items-center gap-1.5">
                            📚 General Knowledge Results
                          </h3>
                        </div>
                        <div className="text-right">
                          <span className={`text-base font-black font-mono ${theme === "TECH_BRUTALIST" ? "text-[#39FF14]" : "text-emerald-400"}`}>
                            {quizScore}/{sessionMcqs.length} Correct
                          </span>
                          <p className="text-[9px] font-mono opacity-50 uppercase leading-none">
                            Accuracy: {accuracy}%
                          </p>
                        </div>
                      </div>

                      {/* Reporting list */}
                      <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                        {sessionMcqs.map((q, idx) => {
                          const uAns = userAnswers[q.id];
                          const isCorrect = uAns !== undefined && uAns === q.correctIndex;
                          const hasAns = uAns !== undefined;
                          const correctLetter = String.fromCharCode(65 + q.correctIndex);
                          const userLetter = hasAns ? String.fromCharCode(65 + uAns) : "Timer Expired";

                          return (
                            <div key={q.id} className="border-l border-white/10 pl-3.5 py-0.5 space-y-1">
                              <p className="text-xs font-medium leading-relaxed">
                                <span className="opacity-45 mr-1 text-[11px] font-mono">Q{idx + 1}.</span>
                                {q.question}
                              </p>

                              <div className="flex flex-wrap gap-1.5 text-[9px] font-mono uppercase">
                                <span className={`px-1.5 py-0.5 rounded-none border ${
                                  !hasAns
                                    ? "bg-amber-100/10 text-amber-300 border-amber-300/20"
                                    : isCorrect
                                    ? "bg-emerald-100/10 text-emerald-400 border-emerald-400/20"
                                    : "bg-red-100/10 text-red-400 border-red-400/20"
                                }`}>
                                  {!hasAns 
                                    ? "⏳ TIMED OUT" 
                                    : isCorrect 
                                    ? "✓ CORRECT" 
                                    : `✗ INCORRECT`
                                  }
                                </span>
                                <span className="bg-white/5 border border-white/10 px-1.5 py-0.5 text-white/60">
                                  Selected: {userLetter}
                                </span>
                                <span className="bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 text-emerald-400">
                                  Correct: {correctLetter}
                                </span>
                              </div>

                              <div className="text-[10px] leading-relaxed text-white/55 bg-black/15 p-2 border border-white/5 font-sans">
                                <strong className={`${cfg.accentText} uppercase text-[8px] font-mono tracking-wider block mb-0.5`}>
                                  Analysis Explanation:
                                </strong>
                                {q.explanation}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })()}

              <div className="flex justify-center pt-2">
                <button
                  onClick={handleAbort}
                  className={`px-10 py-4 font-mono font-bold tracking-[0.2em] uppercase text-xs rounded-none transition-all hover:scale-[1.01] cursor-pointer ${cfg.button}`}
                >
                  RETURN TO CRUSHING IT
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Corporate Professional Footer */}
      <footer className={`p-6 md:p-8 border-t ${cfg.border} flex flex-col sm:flex-row justify-between items-center z-10 text-[10px] font-mono ${cfg.textDimmed} gap-2 ${cfg.headerBg} backdrop-blur-sm transition-colors`}>
        <div className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${cfg.accentBg}`} />
          <span>ZERO COGNITIVE DEBT PROTOCOL</span>
        </div>
        <span>BUILT FOR MBA REVENUE GENERATORS</span>
      </footer>

      </div>
    </AndroidPhoneWrapper>
  );
}
