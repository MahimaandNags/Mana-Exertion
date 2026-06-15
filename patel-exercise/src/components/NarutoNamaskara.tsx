import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DesignPattern } from "../types";

interface NarutoNamaskaraProps {
  theme: DesignPattern;
}

const SHINOBI_QUOTES = [
  "Namaskara! Let's restore your body and mind like a true Shinobi! Dattebayo! 🙏",
  "I never run back on my word... because that is my ninja way! Believe in your focus! 🌟",
  "Hard work is worthless for those that don't believe in themselves! Let's start the recovery! 💪",
  "To become a Hokage, there are no shortcuts! Let's fix that core posture together! 🌀",
  "If you don't like your destiny, don't accept it. Instead, have the courage to change it! ✊"
];

export function NarutoNamaskara({ theme }: NarutoNamaskaraProps) {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [actionState, setActionState] = useState<"idle" | "jump" | "charge">("idle");
  const [chakraLevel, setChakraLevel] = useState(40);

  // Theme color maps for the background container glow
  const themeGlowMap = {
    EXECUTIVE_DARK: {
      glow: "rgba(0,123,255,0.15)",
      border: "border-white/5",
      text: "text-blue-400",
      bubbleBg: "bg-white/5 border-white/10 text-white",
      line: "stroke-blue-400/30"
    },
    VINTAGE_SERENE: {
      glow: "rgba(79,99,82,0.15)",
      border: "border-stone-200",
      text: "text-emerald-700",
      bubbleBg: "bg-stone-50 border-stone-200 text-stone-800",
      line: "stroke-emerald-400/30"
    },
    TECH_BRUTALIST: {
      glow: "rgba(57,255,20,0.15)",
      border: "border-2 border-[#39FF14]",
      text: "text-[#39FF14]",
      bubbleBg: "bg-black border-2 border-[#39FF14] text-[#39FF14] font-mono",
      line: "stroke-[#39FF14]/30"
    },
    SWISS_CHROME: {
      glow: "rgba(0,0,0,0.06)",
      border: "border-black",
      text: "text-black",
      bubbleBg: "bg-zinc-50 border border-black text-black",
      line: "stroke-black/20"
    }
  };

  const style = themeGlowMap[theme] || themeGlowMap.EXECUTIVE_DARK;

  const handleCharacterClick = () => {
    // Jump Up action!
    setActionState("jump");
    // Cycle quote
    setQuoteIndex((prev) => (prev + 1) % SHINOBI_QUOTES.length);
    // Increase chakra meter slightly
    setChakraLevel((prev) => Math.min(100, prev + 15));
    
    setTimeout(() => {
      setActionState("idle");
    }, 900);
  };

  const handleChargeChakra = () => {
    setActionState("charge");
    setChakraLevel(100);
    setTimeout(() => {
      setActionState("idle");
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4 w-full max-w-sm mx-auto mb-6 select-none relative">
      
      {/* Absolute floating chakra particles in background to show high activity */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-2xl h-44 -z-10">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 6 + 3,
              height: Math.random() * 6 + 3,
              backgroundColor: actionState === "charge" ? "#00F0FF" : "#FF9800",
              boxShadow: actionState === "charge" 
                ? "0 0 8px #00F0FF, 0 0 16px #00F0FF" 
                : "0 0 6px #FF9800",
              left: `${15 + i * 15}%`,
              bottom: "10%"
            }}
            animate={{
              y: [-10, -90 - Math.random() * 40],
              x: [0, (Math.random() - 0.5) * 30],
              opacity: [0, 0.8, 0],
              scale: [0.5, 1.2, 0.4]
            }}
            transition={{
              duration: 2.2 + Math.random() * 1.5,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeOut"
            }}
          />
        ))}
      </div>

      {/* Speech bubble representing traditional welcome Namaskara */}
      <motion.div 
        key={quoteIndex}
        initial={{ opacity: 0, scale: 0.85, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 12 }}
        className={`relative px-4 py-3 rounded-2xl border text-xs leading-relaxed text-center shadow-md max-w-xs ${style.bubbleBg}`}
      >
        <span className="font-bold flex items-center justify-center gap-1 text-[10px] uppercase tracking-wide mb-1 text-orange-500">
          🌀 Dattebayo! Welcoming Greet
        </span>
        <p className="font-medium">
          &quot;{SHINOBI_QUOTES[quoteIndex]}&quot;
        </p>
        
        {/* Pointer arrow facing downstairs */}
        <div className={`absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 w-3 h-3 border-r border-b rotate-45 ${
          theme === "VINTAGE_SERENE" ? "bg-stone-50 border-stone-200" :
          theme === "TECH_BRUTALIST" ? "bg-black border-r-[#39FF14] border-b-[#39FF14]" :
          theme === "SWISS_CHROME" ? "bg-zinc-50 border-r-black border-b-black" :
          "bg-[#222] border-r-white/10 border-b-white/10"
        }`}></div>
      </motion.div>

      {/* Main Naruto Anime Character Container with glowing aura */}
      <div 
        onClick={handleCharacterClick}
        className="relative w-36 h-36 flex items-center justify-center cursor-pointer group"
        title="Click Naruto to trigger interactive Ninja Flip & cycle Quotes!"
      >
        {/* Interactive hover circle pulse trigger element */}
        <div className="absolute inset-0 rounded-full border border-dashed border-orange-500/0 group-hover:border-orange-500/20 group-hover:scale-105 active:scale-95 transition-all duration-300 pointer-events-none" />

        {/* Pulse Aura Background representing intense Chakra presence */}
        <motion.div 
          animate={{
            scale: actionState === "charge" ? [1, 1.4, 1.1] : [1, 1.12, 1],
            opacity: actionState === "charge" ? [0.4, 0.7, 0.4] : [0.15, 0.35, 0.15],
            rotate: actionState === "charge" ? 360 : 0
          }}
          transition={{
            duration: actionState === "charge" ? 0.7 : 3,
            repeat: actionState === "charge" ? Infinity : Infinity,
            ease: "easeInOut"
          }}
          style={{ backgroundColor: actionState === "charge" ? "#00F3FF" : "#FF6200" }}
          className="absolute w-28 h-28 rounded-full filter blur-2xl pointer-events-none"
        />

        {/* Little spinning Rasengan or nature chakra disc when charging */}
        <AnimatePresence>
          {actionState === "charge" && (
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: 0 }}
              animate={{ scale: [1, 1.2, 1], opacity: 0.9, rotate: 360 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="absolute w-24 h-24 rounded-full border-2 border-dotted border-cyan-400 bg-gradient-to-tr from-cyan-400/20 to-transparent flex items-center justify-center filter blur-[1px] pointer-events-none z-20"
            >
              <div className="w-10 h-10 rounded-full bg-white filter blur-md opacity-70" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chibi Naruto SVG with custom layered animated state */}
        <motion.div
          animate={
            actionState === "jump" 
              ? {
                  y: [0, -32, 0],
                  rotate: [0, 360, 360],
                  scale: [1, 1.15, 1],
                  skewY: [0, 10, 0]
                }
              : actionState === "charge"
              ? {
                  y: [1, -2, 1],
                  scaleX: [0.96, 1.04, 0.96],
                  scaleY: [1.04, 0.96, 1.04]
                }
              : {
                  y: [2, -2, 2],
                  scaleY: [0.98, 1.02, 0.98]
                }
          }
          transition={{
            duration: actionState === "jump" ? 0.85 : actionState === "charge" ? 0.25 : 3.5,
            repeat: actionState === "jump" ? 0 : Infinity,
            ease: "easeInOut"
          }}
          className="w-32 h-32 relative z-10"
        >
          <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
            {/* 1. Behind Hair Spikes (Glowing Yellow locks with active motion) */}
            <motion.g 
              fill="#FFD200" 
              stroke="#D27F00" 
              strokeWidth="1.2"
              animate={actionState === "charge" ? { fill: ["#FFD200", "#FFEC00", "#FFD200"] } : {}}
              transition={{ duration: 0.4, repeat: Infinity }}
            >
              {/* Top main spike */}
              <path d="M60,10 L50,26 L70,26 Z" />
              {/* Diagonal Left spikes */}
              <path d="M38,20 L36,36 L52,30 Z" />
              <path d="M24,32 L26,48 L41,38 Z" />
              <path d="M16,48 L22,62 L35,50 Z" />
              {/* Diagonal Right spikes */}
              <path d="M82,20 L68,30 L84,36 Z" />
              <path d="M96,32 L79,38 L94,48 Z" />
              <path d="M104,48 L85,50 L98,62 Z" />
            </motion.g>

            {/* 2. Ears */}
            <circle cx="28" cy="62" r="7.5" fill="#FCE3CC" stroke="#EAA18A" strokeWidth="1" />
            <circle cx="92" cy="62" r="7.5" fill="#FCE3CC" stroke="#EAA18A" strokeWidth="1" />

            {/* 3. Base Face Plate */}
            <rect x="32" y="42" width="56" height="50" rx="25" fill="#FCE3CC" stroke="#EAA18A" strokeWidth="1" />

            {/* 4. Front bangs covering parts of headband */}
            <g fill="#FFD200" stroke="#D27F00" strokeWidth="1">
              <path d="M34,44 L44,52 L42,42 Z" />
              <path d="M46,42 L52,54 L54,42 Z" />
              <path d="M66,42 L68,54 L74,42 Z" />
              <path d="M78,42 L76,52 L86,44 Z" />
            </g>

            {/* 5. Iconic Ninja Headband (Forehead protector) */}
            <g>
              {/* Fabric Band */}
              <path d="M26,45 C45,41 75,41 94,45 L93,54 C75,50 45,50 27,54 Z" fill="#2D3748" />
              
              {/* Metallic Plate */}
              <rect x="46" y="44" width="28" height="9" rx="1.5" fill="#CBD5E1" stroke="#64748B" strokeWidth="1" />
              
              {/* Rivets on plate */}
              <circle cx="48.5" cy="48.5" r="0.6" fill="#475569" />
              <circle cx="48.5" cy="51.5" r="0.6" fill="#475569" />
              <circle cx="71.5" cy="48.5" r="0.6" fill="#475569" />
              <circle cx="71.5" cy="51.5" r="0.6" fill="#475569" />

              {/* Hidden Leaf Village Symbol (Spiral with tiny triangle) */}
              <path d="M57,48.5 A2,2 0 1,1 58,46.5 L61,45 L60.5,49 L58,48" fill="none" stroke="#1E293B" strokeWidth="0.8" strokeLinecap="round" />
            </g>

            {/* 6. Friendly Bright Blue Anime Eyes with Organic Blinking Cycle! */}
            <g>
              {/* Left Eye Container */}
              <g>
                <motion.ellipse 
                  cx="44" 
                  cy="64" 
                  rx="5" 
                  ry="6" 
                  fill="#1E293B" 
                  animate={{ scaleY: [1, 1, 1, 0.1, 1, 1, 1, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.ellipse 
                  cx="44" 
                  cy="64" 
                  rx="3.5" 
                  ry="4.5" 
                  fill={actionState === "charge" ? "#00F2FF" : "#00B2FF"} 
                  animate={{ scaleY: [1, 1, 1, 0.1, 1, 1, 1, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.circle 
                  cx="42.5" 
                  cy="61.5" 
                  r="1.5" 
                  fill="#FFFFFF" 
                  animate={{ scaleY: [1, 1, 1, 0.1, 1, 1, 1, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <path d="M38,58 Q44,56 48,58" fill="none" stroke="#2D3748" strokeWidth="1.5" strokeLinecap="round" />
              </g>
              
              {/* Right Eye Container */}
              <g>
                <motion.ellipse 
                  cx="76" 
                  cy="64" 
                  rx="5" 
                  ry="6" 
                  fill="#1E293B" 
                  animate={{ scaleY: [1, 1, 1, 0.1, 1, 1, 1, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.ellipse 
                   cx="76" 
                  cy="64" 
                  rx="3.5" 
                  ry="4.5" 
                  fill={actionState === "charge" ? "#00F2FF" : "#00B2FF"} 
                  animate={{ scaleY: [1, 1, 1, 0.1, 1, 1, 1, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.circle 
                  cx="74.5" 
                  cy="61.5" 
                  r="1.5" 
                  fill="#FFFFFF" 
                  animate={{ scaleY: [1, 1, 1, 0.1, 1, 1, 1, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <path d="M72,58 Q76,56 82,58" fill="none" stroke="#2D3748" strokeWidth="1.5" strokeLinecap="round" />
              </g>
            </g>

            {/* 7. Naruto's Signature Whisker Marks */}
            <g stroke="#2C1D11" strokeWidth="1.2" strokeLinecap="round">
              {/* Left Cheek */}
              <line x1="38" y1="67" x2="31" y2="65" />
              <line x1="37" y1="71" x2="30" y2="71" />
              <line x1="38" y1="75" x2="32" y2="77" />
              
              {/* Right Cheek */}
              <line x1="82" y1="67" x2="89" y2="65" />
              <line x1="83" y1="71" x2="90" y2="71" />
              <line x1="82" y1="75" x2="88" y2="77" />
            </g>

            {/* 8. Happy Smiling Mouth & Interactive Blush */}
            <g>
              {/* Happy Smile Mouth */}
              <motion.path 
                d="M55,75 Q60,82 65,75" 
                fill="none" 
                stroke="#1E293B" 
                strokeWidth="1.8" 
                strokeLinecap="round" 
                animate={actionState === "charge" ? { d: "M54,73 Q60,86 66,73" } : {}}
              />
              
              {/* Blushing pink ellipses */}
              <ellipse cx="38" cy="71" rx="4" ry="2" fill="rgba(244,63,94,0.4)" />
              <ellipse cx="82" cy="71" rx="4" ry="2" fill="rgba(244,63,94,0.4)" />
            </g>

            {/* 9. Neck and Orange Jacket Collar */}
            <g>
              {/* Neck */}
              <rect x="52" y="87" width="16" height="10" fill="#FCE3CC" stroke="#EAA18A" strokeWidth="1" />
              
              {/* Blue/Black neck warmer inside orange jacket */}
              <path d="M48,91 C48,91 52,95 60,95 C68,95 72,91 72,91 L70,97 L50,97 Z" fill="#2D3748" />

              {/* Orange Jacket shoulders */}
              <path d="M30,105 C40,98 50,96 60,96 C70,96 80,98 90,105 L87,120 L33,120 Z" fill="#FF5722" stroke="#D03D14" strokeWidth="1" />

              {/* White collar stripes on both sides */}
              <path d="M38,98 Q48,102 52,108" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M82,98 Q72,102 68,108" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            </g>

            {/* 10. Traditional NAMASKARA (Praying hands / Namaste joined palms) with subtle interactive float */}
            <motion.g
              animate={
                actionState === "charge" 
                  ? {
                      scale: [1, 1.15, 1],
                      y: [0, -4, 0]
                    }
                  : {
                      scale: [1, 1.05, 1],
                      y: [0, -1, 0]
                    }
              }
              transition={{
                duration: actionState === "charge" ? 0.3 : 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              {/* Left folded sleeve coming up */}
              <path d="M32,118 C34,110 46,104 53,103 L55,108 Z" fill="#FF5722" stroke="#D03D14" strokeWidth="1" />
              {/* Right folded sleeve coming up */}
              <path d="M88,118 C86,110 74,104 67,103 L65,108 Z" fill="#FF5722" stroke="#D03D14" strokeWidth="1" />

              {/* Welcoming Folded Palms meeting in central prayer axis */}
              {/* Joined hands silhouette */}
              <path d="M60,86 C54,92 56,108 60,111 C64,108 66,92 60,86 Z" fill="#FCE3CC" stroke="#EAA18A" strokeWidth="1.2" />
              
              {/* Wrist bands / glove edges */}
              <path d="M51,105 C54,107 58,108 60,108 C62,108 66,107 69,105" fill="none" stroke="#2D3748" strokeWidth="1.8" />
              
              {/* Central fold split line representing the seam of two folded hands */}
              <line x1="60" y1="88" x2="60" y2="108" stroke="#D03D14" strokeWidth="0.8" strokeDasharray="1 1" />
            </motion.g>
          </svg>
        </motion.div>
      </div>

      {/* Interactive Controls & Chakra Meter directly inside layout */}
      <div className="w-full flex flex-col items-center gap-2 max-w-[240px]">
        {/* Chakra Level Bar */}
        <div className="w-full bg-zinc-800/60 p-1 border border-zinc-700/60 rounded-full flex items-center justify-between">
          <span className="text-[8px] font-mono font-bold text-zinc-400 pl-2">CHAKRA LEVEL</span>
          <div className="w-1/2 h-2 bg-black/60 rounded-full overflow-hidden mr-1 relative">
            <motion.div 
              className="h-full bg-gradient-to-r from-orange-500 to-amber-400"
              style={{ width: `${chakraLevel}%` }}
              animate={actionState === "charge" ? { opacity: [0.6, 1, 0.6] } : {}}
              transition={{ duration: 0.3, repeat: Infinity }}
            />
          </div>
        </div>

        {/* Action Buttons to Trigger Shinobi Magic */}
        <div className="flex gap-2 w-full justify-center">
          <button
            type="button"
            onClick={handleCharacterClick}
            className={`text-[9px] font-mono font-bold border px-2.5 py-1 transition-all rounded-xs cursor-pointer active:scale-95 ${
              theme === "TECH_BRUTALIST" 
                ? "border-[#39FF14] text-[#39FF14] hover:bg-[#39FF14]/10" 
                : theme === "VINTAGE_SERENE"
                ? "border-[#8B6230] text-[#8B6230] hover:bg-[#8B6230]/5"
                : "border-orange-500/35 text-orange-500 hover:bg-orange-500/10"
            }`}
          >
            🌀 Jump & Quote
          </button>
          
          <button
            type="button"
            onClick={handleChargeChakra}
            className={`text-[9px] font-mono font-bold text-black bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 px-2.5 py-1 transition-all rounded-xs cursor-pointer shadow-sm active:scale-95`}
          >
            ⚡ Charge Chakra
          </button>
        </div>
      </div>
    </div>
  );
}
