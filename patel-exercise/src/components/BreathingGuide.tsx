import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { DesignPattern } from "../types";

interface BreathingGuideProps {
  theme: DesignPattern;
}

type BreathState = "INHALE" | "HOLD_IN" | "EXHALE" | "HOLD_OUT";

const STATE_MESSAGES = {
  INHALE: "Inhale Slowly",
  HOLD_IN: "Hold Breath",
  EXHALE: "Exhale Fully",
  HOLD_OUT: "Hold Air Out",
};

const THEME_STYLES = {
  EXECUTIVE_DARK: {
    outerBorder: "border-[#007bff]/20",
    outerBg: "bg-[#007bff]/5",
    innerRing: "border-[#007bff]/10",
    activeCircle: "bg-[#007bff]/20 border border-[#007bff]/40",
    centerText: "text-white",
    subText: "text-[#007bff] font-mono",
    glow: "shadow-[0_0_30px_rgba(0,123,255,0.15)]",
    dotActive: "bg-[#007bff]",
    dotInactive: "bg-white/10",
  },
  VINTAGE_SERENE: {
    outerBorder: "border-[#4F6352]/20",
    outerBg: "bg-[#4F6352]/4",
    innerRing: "border-[#4F6352]/10",
    activeCircle: "bg-[#4F6352]/15 border border-[#4F6352]/30",
    centerText: "text-[#2E3B2E]",
    subText: "text-[#4F6352] font-sans",
    glow: "shadow-[0_0_20px_rgba(79,99,82,0.06)]",
    dotActive: "bg-[#4F6352]",
    dotInactive: "bg-[#2E3B2E]/10",
  },
  TECH_BRUTALIST: {
    outerBorder: "border-2 border-[#39FF14]/30",
    outerBg: "bg-black/80",
    innerRing: "border border-[#39FF14]/15",
    activeCircle: "bg-[#39FF14]/20 border-2 border-[#39FF14]",
    centerText: "text-[#39FF14] font-mono font-bold",
    subText: "text-[#39FF14]/70 font-mono font-bold",
    glow: "shadow-[0_0_15px_rgba(57,255,20,0.3)]",
    dotActive: "bg-[#39FF14]",
    dotInactive: "bg-[#39FF14]/20",
  },
  SWISS_CHROME: {
    outerBorder: "border-2 border-black",
    outerBg: "bg-white",
    innerRing: "border border-zinc-200",
    activeCircle: "bg-zinc-100 border-2 border-black",
    centerText: "text-zinc-950 font-bold",
    subText: "text-zinc-500 font-mono text-[10px]",
    glow: "shadow-[4px_4px_0px_0px_rgba(0,0,0,0.15)]",
    dotActive: "bg-black",
    dotInactive: "bg-zinc-200",
  },
};

export function BreathingGuide({ theme }: BreathingGuideProps) {
  const [breathState, setBreathState] = useState<BreathState>("INHALE");
  const [secondsRemaining, setSecondsRemaining] = useState(4);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          // Transition to next state
          setBreathState((current) => {
            switch (current) {
              case "INHALE":
                return "HOLD_IN";
              case "HOLD_IN":
                return "EXHALE";
              case "EXHALE":
                return "HOLD_OUT";
              case "HOLD_OUT":
                return "INHALE";
              default:
                return "INHALE";
            }
          });
          return 4; // Reset to 4 seconds for box breathing
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const stl = THEME_STYLES[theme] || THEME_STYLES.EXECUTIVE_DARK;

  // Compute animations based on breath state
  let currentScale = 1.0;
  if (breathState === "INHALE") {
    // scale goes from 1.0 up to 1.5
    currentScale = 1.0 + (4 - secondsRemaining) * 0.125;
  } else if (breathState === "HOLD_IN") {
    currentScale = 1.5;
  } else if (breathState === "EXHALE") {
    // scale goes from 1.5 down to 1.0
    currentScale = 1.5 - (4 - secondsRemaining) * 0.125;
  } else if (breathState === "HOLD_OUT") {
    currentScale = 1.0;
  }

  const stateIndex = {
    INHALE: 0,
    HOLD_IN: 1,
    EXHALE: 2,
    HOLD_OUT: 3,
  }[breathState];

  return (
    <div className="flex flex-col items-center justify-center space-y-4 my-2 select-none relative z-10 w-full max-w-sm mx-auto">
      {/* Background container ring */}
      <div 
        className={`w-40 h-40 sm:w-44 sm:h-44 rounded-full flex items-center justify-center relative p-8 border ${stl.outerBorder} ${stl.outerBg} ${stl.glow} transition-colors duration-300`}
      >
        {/* Animated breathing circle */}
        <motion.div
          animate={{ scale: currentScale }}
          transition={{ duration: 1.0, ease: "easeInOut" }}
          className={`absolute rounded-full w-24 h-24 sm:w-28 sm:h-28 ${stl.activeCircle} transition-all duration-300 pointer-events-none`}
        />

        {/* Concentric helper ring */}
        <div className={`absolute rounded-full w-28 h-28 sm:w-32 sm:h-32 border ${stl.innerRing} pointer-events-none`} />

        {/* Text indicators */}
        <div className="relative text-center flex flex-col items-center justify-center z-20 pointer-events-none">
          <AnimatePresence mode="popLayout">
            <motion.p
              key={breathState}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className={`text-xs uppercase tracking-wider font-semibold ${stl.centerText} select-none`}
            >
              {STATE_MESSAGES[breathState]}
            </motion.p>
          </AnimatePresence>
          <p className={`text-[10px] mt-1 opacity-75 ${stl.subText}`}>
            {secondsRemaining}s
          </p>
        </div>
      </div>

      {/* Visual stage indicators */}
      <div className="flex items-center gap-1.5 pt-0.5">
        {(["INHALE", "HOLD_IN", "EXHALE", "HOLD_OUT"] as BreathState[]).map((stateKey, idx) => {
          const isActive = idx === stateIndex;
          return (
            <motion.div
              key={stateKey}
              animate={{ 
                scale: isActive ? 1.25 : 1,
              }}
              transition={{ duration: 0.25 }}
              className={`w-1.5 h-1.5 rounded-full ${isActive ? stl.dotActive : stl.dotInactive} transition-colors duration-300`}
              title={STATE_MESSAGES[stateKey]}
            />
          );
        })}
      </div>
    </div>
  );
}
