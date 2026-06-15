import { motion } from "motion/react";
import { DesignPattern, CurrentPhase } from "../types";

interface ExerciseAnimeCharacterProps {
  theme: DesignPattern;
  currentPhase: CurrentPhase;
  taskTitle: string;
  isWaterBreak?: boolean;
  onExit?: () => void;
}

const CONTEXT_THEMES = {
  EXECUTIVE_DARK: {
    primary: "#007bff", // Cosmic Blue
    secondary: "#3b82f6",
    accent: "#60a5fa",
    bg: "rgba(0,123,255,0.06)",
    cheek: "rgba(244,63,94,0.4)",
    cardBg: "bg-[#252525]/90 border-[#007bff]/25",
    badge: "text-[#007bff] bg-[#007bff]/10",
    particleColor: "bg-blue-400"
  },
  VINTAGE_SERENE: {
    primary: "#4F6352", // Forest Green
    secondary: "#7A927E",
    accent: "#A7BCAB",
    bg: "rgba(79,99,82,0.08)",
    cheek: "rgba(235,145,145,0.45)",
    cardBg: "bg-[#FAFAF7] border-[#4F6352]/20",
    badge: "text-[#4F6352] bg-[#4F6352]/10",
    particleColor: "bg-emerald-600"
  },
  TECH_BRUTALIST: {
    primary: "#39FF14", // Brutalist Neon Green
    secondary: "#10b981",
    accent: "#66ff66",
    bg: "rgba(57,255,20,0.08)",
    cheek: "rgba(255,50,150,0.7)",
    cardBg: "bg-black border-2 border-[#39FF14]",
    badge: "text-[#39FF14] bg-[#39FF14]/15 border border-[#39FF14]/30",
    particleColor: "bg-[#39FF14]"
  },
  SWISS_CHROME: {
    primary: "#000000", // Monochromatic Black
    secondary: "#52525b",
    accent: "#8c8c8c",
    bg: "rgba(0,0,0,0.04)",
    cheek: "rgba(0,0,0,0.15)",
    cardBg: "bg-white border-2 border-black",
    badge: "text-black bg-zinc-100 border border-black",
    particleColor: "bg-black"
  },
  SHINOBI_CLASSIC: {
    primary: "#FF5722", // Naruto fiery orange
    secondary: "#FFA000",
    accent: "#FFCC80",
    bg: "rgba(255,87,34,0.1)",
    cheek: "rgba(244,63,94,0.5)",
    cardBg: "bg-[#160f0c] border border-[#FF5722]/30",
    badge: "text-[#FFA000] bg-[#FF5722]/15 border border-[#FF5722]/20",
    particleColor: "bg-[#FF5722]"
  }
};

export function ExerciseAnimeCharacter({ theme, currentPhase, taskTitle, isWaterBreak = false, onExit }: ExerciseAnimeCharacterProps) {
  const cls = CONTEXT_THEMES[theme] || CONTEXT_THEMES.EXECUTIVE_DARK;

  // Determine the current gesture classification based on keywords inside task details
  const getActiveGesture = (): "DRINK_WATER" | "WRIST_ROLL" | "CHEST_STRETCH" | "EYE_FOCUS" | "HEAD_ROLL" | "ZEN_BREATHING" => {
    if (isWaterBreak) return "DRINK_WATER";
    
    const text = (taskTitle + " " + (currentPhase || "")).toLowerCase();
    if (text.includes("water") || text.includes("drink") || text.includes("glass") || text.includes("hydrat")) {
      return "DRINK_WATER";
    }
    if (text.includes("wrist") || text.includes("finger") || text.includes("hand") || text.includes("arm") || text.includes("releas")) {
      return "WRIST_ROLL";
    }
    if (text.includes("chest") || text.includes("posture") || text.includes("spinal") || text.includes("back") || text.includes("hunch") || text.includes("slouch")) {
      return "CHEST_STRETCH";
    }
    if (text.includes("eye") || text.includes("ocular") || text.includes("stare") || text.includes("focus") || text.includes("blink")) {
      return "EYE_FOCUS";
    }
    if (text.includes("neck") || text.includes("head") || text.includes("jaw") || text.includes("chin") || text.includes("roll")) {
      return "HEAD_ROLL";
    }
    return "ZEN_BREATHING";
  };

  const gesture = getActiveGesture();

  return (
    <div className={`p-4 rounded-2xl flex flex-col items-center justify-center border transition-all duration-300 w-full max-w-sm mx-auto shadow-md relative overflow-hidden h-[240px] ${cls.cardBg}`}>
      
      {/* Background ambient radial glowing glow */}
      <div 
         className="absolute w-32 h-32 blur-[45px] rounded-full opacity-30 pointer-events-none" 
        style={{ backgroundColor: cls.primary, top: '20%', left: '25%' }}
      />

      <div className="flex items-center justify-between w-full mb-2 select-none z-10">
        <span className={`text-[8px] font-mono font-bold tracking-[0.2em] uppercase px-2 py-0.5 ${cls.badge}`}>
          RECOVERY COMPANION
        </span>
        <div className="flex items-center gap-1.5 select-none pointer-events-auto">
          <span className="text-[9px] font-mono text-zinc-400 font-semibold animate-pulse uppercase">
            {isWaterBreak 
              ? "💧 WATER BREAK" 
              : gesture === "WRIST_ROLL" 
              ? "💪 WRISTS RELEASE"
              : gesture === "CHEST_STRETCH"
              ? "🧍 POSTURE STRETCH"
              : gesture === "EYE_FOCUS"
              ? "👁️ EYE UNSTRAIN"
              : gesture === "HEAD_ROLL"
              ? "💆 NECK/HEAD CALM"
              : "💤 FOCUS FLOW"}
          </span>
          {onExit && (
            <button
              onClick={onExit}
              className={`text-[8px] font-mono font-black px-1.5 py-0.5 border cursor-pointer transition-all uppercase rounded-xs tracking-wider select-none active:scale-95 ${
                theme === "TECH_BRUTALIST"
                  ? "border-[#39FF14] text-black bg-[#39FF14] hover:bg-white hover:text-black hover:border-white"
                  : theme === "VINTAGE_SERENE"
                  ? "border-[#4F6352] text-white bg-[#4F6352] hover:bg-[#3D4D40]"
                  : theme === "SWISS_CHROME"
                  ? "border-black text-white bg-black hover:bg-zinc-800"
                  : "border-[#007bff]/45 text-[#007bff] bg-[#007bff]/10 hover:text-white hover:bg-[#007bff]"
              }`}
              title="Exit Session"
            >
              🚪 Exit
            </button>
          )}
        </div>
      </div>

      {/* SVG Canvas Area */}
      <div className="relative w-28 h-28 flex items-center justify-center my-0.5 select-none">
        
        {/* Floating background zen bubbles/particles depending on gesture */}
        {gesture === "DRINK_WATER" ? (
          // Water splashes!
          <>
            <motion.div
              animate={{ y: [-10, -50], x: [-5, -15], opacity: [0, 0.9, 0], scale: [0.6, 1.2, 0.4] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              className="absolute w-2 h-2 rounded-full bg-blue-300 bottom-8 left-8"
            />
            <motion.div
              animate={{ y: [-5, -45], x: [10, 20], opacity: [0, 0.8, 0], scale: [0.5, 1, 0.3] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
              className="absolute w-1.5 h-1.5 rounded-full bg-cyan-300 bottom-10 right-8"
            />
          </>
        ) : (
          <>
            <motion.div
              animate={{ y: [-4, 4, -4], scale: [0.9, 1.1, 0.9] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className={`absolute w-2.5 h-2.5 rounded-full opacity-25 ${cls.particleColor} top-2 left-6`}
            />
            <motion.div
              animate={{ y: [4, -4, 4], scale: [1, 0.8, 1] }}
              transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className={`absolute w-2 h-2 rounded-full opacity-15 ${cls.particleColor} bottom-4 right-6`}
            />
          </>
        )}

        {/* Dynamic Character Layout */}
        <motion.div
          animate={
            gesture === "DRINK_WATER"
              ? { y: [1, -3, 1], scale: [1, 1.01, 1] }
              : gesture === "CHEST_STRETCH"
              ? { y: [2, -5, 2], scaleY: [0.98, 1.04, 0.98] }
              : gesture === "HEAD_ROLL"
              ? { y: [0, 1, 0] }
              : { y: [3, -3, 3], scaleY: [0.98, 1.02, 0.98] }
          }
          transition={{
            duration: gesture === "ZEN_BREATHING" ? 4.5 : gesture === "HEAD_ROLL" ? 3 : 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="w-24 h-24 flex items-center justify-center"
        >
          <svg viewBox="0 0 120 120" className="w-20 h-20 overflow-visible">
            {/* 1. Hair Back (Anime fluffy locks) */}
            <path
              d="M35,60 C25,40 40,20 60,18 C80,20 95,40 85,60 C90,75 80,85 60,85 C40,85 30,75 35,60 Z"
              fill={cls.primary}
              opacity="0.85"
            />

            {/* 2. Soft Ears */}
            <circle cx="34" cy="58" r="6.5" fill="#FCE3CC" />
            <circle cx="86" cy="58" r="6.5" fill="#FCE3CC" />

            {/* 3. Smooth Face Plate & animated head turn for head rolls */}
            <motion.g
              animate={gesture === "HEAD_ROLL" ? {
                rotate: [0, 5, 0, -5, 0],
                y: [0, -2, 0, -1, 0]
              } : {}}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <rect x="38" y="38" width="44" height="42" rx="20" fill="#FCE3CC" />

              {/* Blushing Cheeks */}
              <ellipse cx="46" cy="62" rx="4.5" ry="2.5" fill={cls.cheek} />
              <ellipse cx="74" cy="62" rx="4.5" ry="2.5" fill={cls.cheek} />

              {/* Hairstyle Front (Bangs/Fringe locks) */}
              <path
                d="M38,38 C42,28 50,30 54,36 C58,30 66,28 72,32 C78,28 82,34 82,42 C72,40 50,40 38,38 Z"
                fill={cls.primary}
              />
              <path d="M36,44 C34,52 35,60 38,65 L37,67 L34,58 Z" fill={cls.primary} />
              <path d="M84,44 C86,52 85,60 82,65 L83,67 L86,58 Z" fill={cls.primary} />

              {/* Face Details based on specific gesture */}
              {gesture === "DRINK_WATER" ? (
                // Sparkling eyes taking water break
                <g>
                  {/* Happy closed arched eyes */}
                  <path d="M42,52 Q47,48 52,52" fill="none" stroke={cls.primary} strokeWidth="3" strokeLinecap="round" />
                  <path d="M68,52 Q73,48 78,52" fill="none" stroke={cls.primary} strokeWidth="3" strokeLinecap="round" />
                  {/* Open smiling cheerful mouth */}
                  <path d="M56,64 Q60,71 64,64" fill="none" stroke={cls.primary} strokeWidth="3" strokeLinecap="round" />
                </g>
              ) : gesture === "EYE_FOCUS" ? (
                // Alternating looking eyes to release strain!
                <g>
                  {/* Moving pupils */}
                  <ellipse cx="48" cy="52" rx="5" ry="6.5" fill="#1C1A17" />
                  <ellipse cx="72" cy="52" rx="5" ry="6.5" fill="#1C1A17" />
                  
                  {/* Sliding highlights (looking left and right) */}
                  <motion.circle 
                    animate={{ cx: [46, 50, 46] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    cy="50" r="2" fill="#FFFFFF" 
                  />
                  <motion.circle 
                    animate={{ cx: [70, 74, 70] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    cy="50" r="2" fill="#FFFFFF" 
                  />
                  {/* Cute curved focus lines around the eyes */}
                  <path d="M38,52 L36,52" stroke={cls.primary} strokeWidth="1.5" />
                  <path d="M82,52 L84,52" stroke={cls.primary} strokeWidth="1.5" />
                  {/* Open calm mouth */}
                  <circle cx="60" cy="65" r="2.5" fill={cls.primary} />
                </g>
              ) : gesture === "HEAD_ROLL" ? (
                // Sleepy neck rolls
                <g>
                  {/* Completely relaxed straight lines */}
                  <path d="M43,51 H51" stroke={cls.primary} strokeWidth="3" strokeLinecap="round" />
                  <path d="M69,51 H77" stroke={cls.primary} strokeWidth="3" strokeLinecap="round" />
                  {/* Oh so comfy sigh-ing curved mouth */}
                  <path d="M57,64 Q60,67 63,64" fill="none" stroke={cls.primary} strokeWidth="2.5" />
                </g>
              ) : gesture === "WRIST_ROLL" ? (
                // Focused stretch eyes
                <g>
                  <ellipse cx="48" cy="52" rx="5" ry="6" fill="#1C1A17" />
                  <ellipse cx="72" cy="52" rx="5" ry="6" fill="#1C1A17" />
                  <circle cx="49" cy="50" r="1.5" fill="#FFFFFF" />
                  <circle cx="73" cy="50" r="1.5" fill="#FFFFFF" />
                  <path d="M56,66 C58,63 62,63 64,66" fill="none" stroke={cls.primary} strokeWidth="2.5" strokeLinecap="round" />
                </g>
              ) : (
                // ZEN_BREATHING: slow breathing, soft face blinking eyes occasionally
                <g>
                  <motion.path 
                    animate={{
                      d: [
                        "M42,52 Q47,56 52,52", // Closed
                        "M42,50 C44,53 50,53 52,50", // Blinking
                        "M42,52 Q47,56 52,52"  // Closed
                      ]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    fill="none" 
                    stroke={cls.primary} 
                    strokeWidth="3.2" 
                    strokeLinecap="round" 
                  />
                  <motion.path 
                    animate={{
                      d: [
                        "M68,52 Q73,56 78,52",
                        "M68,50 C70,53 76,53 78,50",
                        "M68,52 Q73,56 78,52"
                      ]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    fill="none" 
                    stroke={cls.primary} 
                    strokeWidth="3.2" 
                    strokeLinecap="round" 
                  />
                  {/* Exhaling mouth scaling up and down with breathing */}
                  <motion.circle 
                    animate={{ r: [1.5, 3.5, 1.5] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    cx="60" cy="65" fill={cls.primary} 
                  />
                </g>
              )}
            </motion.g>

            {/* 7. Animated Neck & Body Outfit with Pose gestures */}
            <g>
              {/* Neck */}
              <rect x="56" y="73" width="8" height="10" fill="#E8C3A4" />

              {/* Outfits with kinetic movements depending on stretch types */}
              {gesture === "CHEST_STRETCH" ? (
                // Breathing and expanding shoulders dynamic wide path
                <motion.path
                  animate={{
                    d: [
                      "M36,90 C40,84 80,84 84,90 L88,110 L32,110 Z", // Constricted chest
                      "M24,96 C30,78 90,78 96,96 L98,110 L22,110 Z",  // Chest completely open!
                      "M36,90 C40,84 80,84 84,90 L88,110 L32,110 Z"
                    ]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  fill={cls.primary}
                />
              ) : gesture === "DRINK_WATER" ? (
                // Comfy drinking pose
                <path d="M30,88 C30,81 90,81 90,88 L94,110 L26,110 Z" fill={cls.primary} />
              ) : (
                // Steady outfit
                <path d="M32,88 C32,82 88,82 88,88 L92,110 L28,110 Z" fill={cls.primary} />
              )}
            </g>

            {/* 8. Kinetic Arm & Hands gestures corresponding perfectly to user request */}
            {gesture === "DRINK_WATER" ? (
              // Water cup holding and drinking cycle
              <g>
                {/* Arm bringing water cup to the mouth dynamically! */}
                <motion.g
                  animate={{
                    y: [12, -26, 12], // rise up to mouth and tilt back down
                    rotate: [0, -18, 0], // tilt cup to sip
                    x: [2, -6, 2]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  {/* Arm path */}
                  <path d="M84,92 Q72,80 66,72" fill="none" stroke="#FCE3CC" strokeWidth="8" strokeLinecap="round" />
                  
                  {/* Blue Water glass (cup) */}
                  <rect x="54" y="58" width="16" height="22" rx="2" fill="rgba(6,182,212,0.65)" stroke="#FFFFFF" strokeWidth="1.5" />
                  
                  {/* Water liquid waves inside class */}
                  <ellipse cx="62" cy="62" rx="7" ry="1.5" fill="#0891B2" />
                  
                  {/* Clasping hand */}
                  <circle cx="68" cy="70" r="4.5" fill="#FCE3CC" />
                </motion.g>

                {/* Left rest hand holding waist */}
                <circle cx="30" cy="98" r="4.5" fill="#FCE3CC" />
              </g>
            ) : gesture === "CHEST_STRETCH" ? (
              // Shoulders and arms spreading wide to stretch chest
              <g>
                {/* Left hand reaching far left */}
                <motion.path
                  animate={{
                    d: [
                      "M35,92 Q20,95 24,103", // normal
                      "M30,92 Q5,90 2,82",   // far stretch!
                      "M35,92 Q20,95 24,103"
                    ]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  fill="none"
                  stroke="#FCE3CC"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                
                {/* Right hand reaching far right */}
                <motion.path
                  animate={{
                    d: [
                      "M85,92 Q100,95 96,103", // normal
                      "M90,92 Q115,90 118,82",  // stretch!
                      "M85,92 Q100,95 96,103"
                    ]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  fill="none"
                  stroke="#FCE3CC"
                  strokeWidth="7"
                  strokeLinecap="round"
                />

                {/* Chest expansion stretch vectors/wind arcs */}
                <motion.g
                  animate={{ opacity: [0, 0.7, 0], scale: [0.7, 1.2, 0.7] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                >
                  <path d="M46,88 Q40,94 34,88" fill="none" stroke={cls.accent} strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M74,88 Q80,94 86,88" fill="none" stroke={cls.accent} strokeWidth="1.5" strokeLinecap="round" />
                </motion.g>
              </g>
            ) : gesture === "WRIST_ROLL" ? (
              // Rotating wrists/hands forward
              <g>
                {/* Hands crossing and spinning */}
                <motion.g
                  animate={{
                    y: [0, -3, 0, 3, 0],
                    rotate: [0, 360],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="origin-[50px_94px]"
                >
                  {/* Left hand */}
                  <circle cx="44" cy="94" r="5" fill="#FCE3CC" />
                  {/* Right hand */}
                  <circle cx="76" cy="94" r="5" fill="#FCE3CC" />
                </motion.g>
                <path d="M34,92 Q44,102 54,94" fill="none" stroke="#FCE3CC" strokeWidth="6" strokeLinecap="round" />
                <path d="M86,92 Q76,102 66,94" fill="none" stroke="#FCE3CC" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
              </g>
            ) : gesture === "HEAD_ROLL" ? (
              // Head roll, hands on temples or comfortably on shoulders to support posture
              <g>
                {/* Left hand on shoulder */}
                <circle cx="34" cy="92" r="4.5" fill="#FCE3CC" />
                {/* Right hand on shoulder */}
                <circle cx="86" cy="92" r="4.5" fill="#FCE3CC" />
                <path d="M30,94 Q35,100 34,92" fill="none" stroke="#FCE3CC" strokeWidth="5.5" />
                <path d="M90,94 Q85,100 86,92" fill="none" stroke="#FCE3CC" strokeWidth="5.5" />
              </g>
            ) : (
              // ZEN_BREATHING: Meditative rising hands
              <g>
                {/* Left hand raising up on inhale, lowering on exhale */}
                <motion.circle 
                  animate={{ y: [96, 78, 96] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  cx="48" cy="0" r="5" fill="#FCE3CC" 
                  className="origin-bottom"
                />
                <motion.circle 
                  animate={{ y: [96, 78, 96] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  cx="72" cy="0" r="5" fill="#FCE3CC" 
                  className="origin-bottom"
                />
                
                {/* Floating energy bubble between hands */}
                <motion.circle
                  animate={{
                    scale: [0.6, 1.4, 0.6],
                    opacity: [0.1, 0.5, 0.1],
                  }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  cx="60" cy="86" r="10" fill={cls.accent}
                />
              </g>
            )}
          </svg>
        </motion.div>
      </div>

      {/* Synchronized dynamic guide title message box under character */}
      <div className="text-center w-full mt-1.5 pointer-events-none select-none z-10">
        <p className={`text-[10px] font-semibold uppercase tracking-wider ${theme === "TECH_BRUTALIST" ? "text-[#39FF14]" : "text-zinc-400"}`}>
          {isWaterBreak 
            ? "Drink a glass of water!" 
            : gesture === "WRIST_ROLL" 
            ? "Stretch & Roll Wrists" 
            : gesture === "CHEST_STRETCH" 
            ? "Open & Align Spine" 
            : gesture === "EYE_FOCUS" 
            ? "Look Left, Right, & Blink" 
            : gesture === "HEAD_ROLL" 
            ? "Roll Neck Comfortably" 
            : "Slow Meditative Breathing"}
        </p>
        <span className={`text-[9px] uppercase font-mono font-bold mt-0.5 tracking-widest ${cls.badge.split(" ")[0]} inline-block px-2.5 py-0.5 rounded-sm truncate max-w-full`}>
          {isWaterBreak ? "Hydration Interval Active" : taskTitle.length > 25 ? taskTitle.slice(0, 25) + "..." : taskTitle}
        </span>
      </div>
    </div>
  );
}
