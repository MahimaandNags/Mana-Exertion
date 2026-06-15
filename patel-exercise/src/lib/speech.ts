// Utility to handle text-to-speech voicing of exercises and hydrated water breaks
let activeUtterance: SpeechSynthesisUtterance | null = null;
let currentLanguage = "en-US";

export interface SpeechSettings {
  isMuted: boolean;
  rate: number;
  pitch: number;
  personaId: "nova" | "alistair" | "hazel" | "silicon" | "system";
  systemVoiceName: string;
}

// Low-friction global settings initialized from local storage
let settings: SpeechSettings = {
  isMuted: false,
  rate: 0.95,
  pitch: 1.05,
  personaId: "nova",
  systemVoiceName: "",
};

// Available premium tuned voice presets
export const PERSONA_PROFILES = {
  nova: {
    id: "nova",
    name: "Nova (Engaging & Sprightly)",
    pitch: 1.15,
    rate: 0.95,
    keywords: ["natural", "samantha", "google us english", "en-us", "zira"]
  },
  alistair: {
    id: "alistair",
    name: "Alistair (Calm & Reflective)",
    pitch: 0.82,
    rate: 0.85,
    keywords: ["david", "google uk", "en-gb", "daniel"]
  },
  hazel: {
    id: "hazel",
    name: "Hazel (Warm & Supportive)",
    pitch: 0.98,
    rate: 0.78,
    keywords: ["hazel", "zira", "en"]
  },
  silicon: {
    id: "silicon",
    name: "Silicon (Futuristic & Crisp)",
    pitch: 1.35,
    rate: 1.10,
    keywords: ["google", "microsoft", "en"]
  },
  system: {
    id: "system",
    name: "System Default Voice",
    pitch: 1.0,
    rate: 1.0,
    keywords: []
  }
};

if (typeof window !== "undefined") {
  const savedMute = localStorage.getItem("recoveryVoiceMuted");
  if (savedMute !== null) {
    settings.isMuted = savedMute === "true";
  }
  const savedPersona = localStorage.getItem("recoveryVoicePersona");
  if (savedPersona !== null && savedPersona in PERSONA_PROFILES) {
    settings.personaId = savedPersona as any;
  }
  const savedVoiceName = localStorage.getItem("recoveryVoiceName");
  if (savedVoiceName !== null) {
    settings.systemVoiceName = savedVoiceName;
  }
}

export function getSpeechSettings(): SpeechSettings {
  return settings;
}

export function setSpeechSettings(newSettings: Partial<SpeechSettings>) {
  settings = { ...settings, ...newSettings };
  if (typeof window !== "undefined") {
    localStorage.setItem("recoveryVoiceMuted", String(settings.isMuted));
    localStorage.setItem("recoveryVoicePersona", settings.personaId);
    localStorage.setItem("recoveryVoiceName", settings.systemVoiceName);
  }
}

/**
 * Helper to fetch English-speaking voices from active system
 */
export function getEnglishSystemVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return [];
  }
  try {
    const list = window.speechSynthesis.getVoices();
    return list.filter(v => v.lang.startsWith("en-") || v.lang.startsWith("en_") || v.lang === "en");
  } catch (err) {
    console.warn("Error getting system voices:", err);
    return [];
  }
}

/**
 * Halts any active text speaking stream immediately
 */
export function stopSpeaks() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      console.warn("Speech synthesis cancel failed:", e);
    }
  }
}

/**
 * Speaks the designated text in clear English with smooth pronunciation
 */
export function speakText(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }

  // Abort if muted
  if (settings.isMuted) {
    return;
  }

  try {
    // End any current speech to prevent overlapping queues
    window.speechSynthesis.cancel();

    const cleanText = text.replace(/[*#_]/g, ""); // stripping formatting markdown elements
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Fallback values for rate/pitch
    const profile = PERSONA_PROFILES[settings.personaId] || PERSONA_PROFILES.nova;
    utterance.rate = settings.rate || profile.rate;
    utterance.pitch = settings.pitch || profile.pitch;

    // Resolve an english voice if available
    const voices = window.speechSynthesis.getVoices();
    let chosenVoice: SpeechSynthesisVoice | null = null;

    // 1. Seek the saved system voice name explicitly
    if (settings.systemVoiceName) {
      chosenVoice = voices.find(v => v.name === settings.systemVoiceName) || null;
    }

    // 2. Fall back to search template matching active persona
    if (!chosenVoice) {
      const englishVoices = voices.filter(
        v => v.lang.startsWith("en-") || v.lang.startsWith("en_") || v.lang === "en"
      );

      // Match persona search keywords
      for (const keyword of profile.keywords) {
        chosenVoice = englishVoices.find(v => v.name.toLowerCase().includes(keyword.toLowerCase())) || null;
        if (chosenVoice) break;
      }

      // Default cascade match
      if (!chosenVoice) {
        chosenVoice = englishVoices.find(v => v.name.toLowerCase().includes("natural")) || englishVoices[0] || null;
      }
    }

    if (chosenVoice) {
      utterance.voice = chosenVoice;
      currentLanguage = chosenVoice.lang;
    } else {
      utterance.lang = "en-US";
    }

    activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn("Speech Synthesis failed:", err);
  }
}
