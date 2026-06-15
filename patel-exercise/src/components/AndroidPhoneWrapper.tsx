import { useState, useEffect, ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Wifi, 
  Battery, 
  Signal, 
  ChevronLeft, 
  Home, 
  Sliders, 
  Smartphone, 
  Monitor, 
  Volume2, 
  VolumeX, 
  Check, 
  Info,
  Brain,
  Zap,
  RotateCw
} from "lucide-react";
import { DesignPattern } from "../types";

interface AndroidPhoneWrapperProps {
  children: ReactNode;
  theme: DesignPattern;
  onThemeToggle: (nextTheme: DesignPattern) => void;
  onHomeClick: () => void;
  onBackClick: () => void;
  sessionCount: number;
}

export function AndroidPhoneWrapper({
  children,
  theme,
  onThemeToggle,
  onHomeClick,
  onBackClick,
  sessionCount
}: AndroidPhoneWrapperProps) {
  // Option to toggle between desktop fullscreen and Android Device Sim frame
  const [usePhoneFrame, setUsePhoneFrame] = useState(() => {
    const saved = localStorage.getItem("useAndroidPhoneFrame");
    if (saved !== null) return saved === "true";
    // Default to true on desktop-sized viewports, and false on actual mobile
    return typeof window !== "undefined" && window.innerWidth >= 1024;
  });

  const [currentTime, setCurrentTime] = useState("");
  const [batteryLevel, setBatteryLevel] = useState(100);
  const [deviceVolume, setDeviceVolume] = useState(80);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showRecentsPanel, setShowRecentsPanel] = useState(false);

  // Update localStorage when frame preference changes
  useEffect(() => {
    localStorage.setItem("useAndroidPhoneFrame", String(usePhoneFrame));
  }, [usePhoneFrame]);

  // Sync to actual local system time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12; // 12-hour format
      setCurrentTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000); // update every 10 seconds
    return () => clearInterval(interval);
  }, []);

  // Simulate subtle battery dissipation in high recovery mode
  useEffect(() => {
    const interval = setInterval(() => {
      setBatteryLevel((prev) => {
        if (prev <= 15) return 100; // auto-charge simulation
        return prev - 1;
      });
    }, 45000); // slow realistic discharge
    return () => clearInterval(interval);
  }, []);

  // Dismiss volume indicator after delay
  useEffect(() => {
    if (showVolumeSlider) {
      const id = setTimeout(() => setShowVolumeSlider(false), 2500);
      return () => clearTimeout(id);
    }
  }, [showVolumeSlider, deviceVolume]);

  const handleVolumeUp = () => {
    setDeviceVolume((v) => Math.min(v + 10, 100));
    setShowVolumeSlider(true);
    // Trigger tiny test chime frequency
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // high note click
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.05 * (deviceVolume / 100), audioCtx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.2);
    } catch (e) {}
  };

  const handleVolumeDown = () => {
    setDeviceVolume((v) => Math.max(v - 10, 0));
    setShowVolumeSlider(true);
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.setValueAtTime(440, audioCtx.currentTime); // low note click
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.05 * (deviceVolume / 100), audioCtx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.2);
    } catch (e) {}
  };

  const handlePowerClick = () => {
    setIsLocked((prev) => !prev);
  };

  // Pre-compiled styles based on current selected theme for the wrapper
  const FRAME_THEME_STYLES = {
    EXECUTIVE_DARK: {
      phoneBorder: "border-[#333] bg-[#222]",
      statusBarBg: "bg-black/40",
      statusBarText: "text-white/90",
      navBarBg: "bg-black/90",
      navButtonText: "text-white/60 hover:text-white",
      sideButtons: "bg-[#292929]",
      notchBg: "bg-black",
      carrier: "EXECUTIVE 5G",
      accentDot: "bg-[#007bff]",
      badgeBg: "bg-[#007bff]/20 text-[#007bff]",
      shadow: "shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)]",
    },
    VINTAGE_SERENE: {
      phoneBorder: "border-[#C2C9BA] bg-[#D4DAD0]",
      statusBarBg: "bg-[#F4F5F0]/85 text-[#2E3B2E]/90",
      statusBarText: "text-[#2E3B2E]/90",
      navBarBg: "bg-[#F4F5F0] border-t border-[#4F6352]/15",
      navButtonText: "text-[#2E3B2E]/60 hover:text-[#4F6352]",
      sideButtons: "bg-[#C2C9BA]",
      notchBg: "bg-[#2E3B2E]",
      carrier: "SAGE SGNL",
      accentDot: "bg-[#4F6352]",
      badgeBg: "bg-[#4F6352]/10 text-[#4F6352]",
      shadow: "shadow-[0_25px_60px_-15px_rgba(79,99,82,0.12)]",
    },
    TECH_BRUTALIST: {
      phoneBorder: "border-[#39FF14]/40 bg-black",
      statusBarBg: "bg-black border-b border-[#39FF14]/25",
      statusBarText: "text-[#39FF14]",
      navBarBg: "bg-black border-t-2 border-[#39FF14]/25",
      navButtonText: "text-[#39FF14]/70 hover:text-[#39FF14]",
      sideButtons: "bg-[#39FF14]/30",
      notchBg: "bg-black border border-[#39FF14]/30",
      carrier: "BRUTAL NET_99",
      accentDot: "bg-[#39FF14]",
      badgeBg: "bg-[#39FF14]/15 text-[#39FF14]",
      shadow: "shadow-[0_0_40px_rgba(57,255,20,0.12)]",
    },
    SWISS_CHROME: {
      phoneBorder: "border-black bg-zinc-300",
      statusBarBg: "bg-white border-b-2 border-black",
      statusBarText: "text-zinc-950",
      navBarBg: "bg-white border-t-2 border-black",
      navButtonText: "text-zinc-700 hover:text-black",
      sideButtons: "bg-zinc-800",
      notchBg: "bg-black",
      carrier: "SWISS PROTOCOL",
      accentDot: "bg-black",
      badgeBg: "bg-black/10 text-black",
      shadow: "shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]",
    },
  };

  const currentFrameStyle = FRAME_THEME_STYLES[theme] || FRAME_THEME_STYLES.EXECUTIVE_DARK;

  return (
    <div className="w-full min-h-screen flex flex-col justify-between items-center relative overflow-hidden transition-all duration-300">
      
      {/* Top Controller Bar - Floating selector for Desktop full view vs Phone frame */}
      <div className="w-full bg-black/60 backdrop-blur-md border-b border-white/10 px-4 py-2 flex items-center justify-between z-50 text-xs text-white/80">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <span className={`w-2 h-2 rounded-full ${currentFrameStyle.accentDot} animate-pulse`} />
            <span className="font-mono tracking-widest uppercase font-bold text-[10px]">Android Device Simulator v10.2</span>
          </div>
          <span className="text-white/20 hidden md:inline">|</span>
          <span className="text-white/50 hidden md:inline font-mono">Carrier: {currentFrameStyle.carrier}</span>
        </div>

        {/* View Mode Switcher buttons */}
        <div className="flex items-center gap-1 bg-white/5 p-0.5 rounded-sm border border-white/5 font-mono text-[10px]">
          <button
            onClick={() => setUsePhoneFrame(true)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs transition-all uppercase cursor-pointer ${
              usePhoneFrame 
                ? "bg-white/10 text-white font-bold border-b border-white/20" 
                : "text-white/40 hover:text-white"
            }`}
          >
            <Smartphone className="w-3 h-3" />
            <span>Simulate Android</span>
          </button>
          <button
            onClick={() => setUsePhoneFrame(false)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs transition-all uppercase cursor-pointer ${
              !usePhoneFrame 
                ? "bg-white/10 text-white font-bold border-b border-white/20" 
                : "text-white/40 hover:text-white"
            }`}
          >
            <Monitor className="w-3 h-3" />
            <span>Web Desktop Full</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow w-full flex items-center justify-center p-0 lg:p-6 pb-2 relative z-20">
        
        {usePhoneFrame ? (
          /* Phone Frame wrapper */
          <div className="relative flex items-center justify-center py-4 select-none">
            
            {/* PHYSICAL SIDE BUTTONS - Clipped onto frame */}
            {/* Left side volume keys */}
            <div className="absolute left-[-4px] top-44 flex flex-col gap-3 py-2 z-10">
              <button
                onClick={handleVolumeUp}
                title="Solder Vol Up"
                className={`w-1 shadow-md h-12 rounded-l-md active:translate-x-[2px] transition-transform ${currentFrameStyle.sideButtons}`}
              />
              <button
                onClick={handleVolumeDown}
                title="Solder Vol Down"
                className={`w-1 shadow-md h-12 rounded-l-md active:translate-x-[2px] transition-transform ${currentFrameStyle.sideButtons}`}
              />
            </div>
            {/* Right side power key */}
            <div className="absolute right-[-4px] top-[14rem] z-10">
              <button
                onClick={handlePowerClick}
                title="Power Lock"
                className={`w-1 shadow-md h-14 rounded-r-md active:translate-x-[-2px] transition-transform ${currentFrameStyle.sideButtons}`}
              />
            </div>

            {/* INTEGRATED ANDROID HARDWARE BEZEL CASE */}
            <div 
              className={`w-[390px] h-[820px] rounded-[52px] border-[12px] ${currentFrameStyle.phoneBorder} flex flex-col relative overflow-hidden ${currentFrameStyle.shadow} transition-all duration-300`}
            >
              
              {/* CAMERA NOTCH / TOP SENSOR */}
              <div className="absolute top-2.5 left-1/2 transform -translate-x-1/2 z-40 flex items-center gap-1.5 px-3 py-1 h-6 rounded-full pointer-events-none">
                <div className={`w-[60px] h-3.5 rounded-full ${currentFrameStyle.notchBg} relative flex items-center justify-end px-1.5 shadow-inner`}>
                  {/* Subtle camera reflection dot */}
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-900/40 border border-indigo-500/20 mr-1" />
                  <div className="w-1 h-1 rounded-full bg-emerald-400 opacity-60" />
                </div>
              </div>

              {/* SIMULATED ANDROID SYSTEM STATUS BAR */}
              <div 
                className={`h-11 ${currentFrameStyle.statusBarBg} ${currentFrameStyle.statusBarText} flex justify-between items-end px-7 pb-2.5 z-35 relative text-[11px] font-mono font-medium tracking-tight select-none pointer-events-none transition-colors duration-300`}
              >
                {/* Left side: local live clock time, micro notification badge */}
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold">{currentTime}</span>
                  <div className="flex items-center gap-1 select-none">
                    <Brain className="w-3 h-3 text-inherit animate-pulse shrink-0" />
                    <Zap className="w-3 h-3 text-inherit shrink-0" />
                  </div>
                </div>

                {/* Right side status symbols: signal strength, wifi, battery % status */}
                <div className="flex items-center gap-2">
                  <span className="text-[9px] uppercase opacity-70 scale-95 tracking-tight font-extrabold">{currentFrameStyle.carrier}</span>
                  <Signal className="w-3.5 h-3.5 shrink-0 opacity-85" />
                  <Wifi className="w-3.5 h-3.5 shrink-0 opacity-85" />
                  <div className="flex items-center gap-0.5">
                    <span className="text-[10px] scale-90">{batteryLevel}%</span>
                    <Battery className="w-4 h-4 shrink-0 rotate-0 opacity-90" />
                  </div>
                </div>
              </div>

              {/* SIMULATED VOLUME HUD OVERLAY */}
              <AnimatePresence>
                {showVolumeSlider && (
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    className="absolute left-3 top-48 z-40 bg-zinc-950/90 border border-zinc-800 backdrop-blur-md p-3.5 rounded-2xl shadow-xl flex flex-col items-center gap-2 w-11"
                  >
                    <div className="text-[9px] font-mono text-zinc-400 uppercase font-bold text-center">VOL</div>
                    <div className="h-28 w-1.5 bg-zinc-800 rounded-full flex flex-col-reverse overflow-hidden">
                      <div 
                        className="bg-blue-500 rounded-full transition-all duration-100"
                        style={{ height: `${deviceVolume}%` }}
                      />
                    </div>
                    {deviceVolume === 0 ? (
                      <VolumeX className="w-4 h-4 text-zinc-500" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-blue-400" />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* SMARTPHONE DISPLAY CANVAS */}
              <div className="flex-grow w-full overflow-y-auto relative bg-[#121212] flex flex-col scrollbar-none rounded-b-[40px]">
                
                {isLocked ? (
                  /* Lock Screen Always-on Clock view representing Android Power key interaction */
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-black flex flex-col items-center justify-center p-6 text-center z-45 text-white/90"
                  >
                    <div className="space-y-2 mt-[-40px]">
                      <p className="text-sm font-mono tracking-[0.25em] text-white/50 uppercase font-bold">Always On Active</p>
                      <h2 className="text-5xl font-mono tracking-tighter font-extrabold">{currentTime.split(" ")[0]}</h2>
                      <p className="text-xs text-white/40 font-mono tracking-widest font-medium">RECOVERY COGNITIVE ENFORCED</p>
                    </div>

                    <div className="absolute bottom-16 space-y-4 flex flex-col items-center w-full px-6">
                      <div className="bg-white/5 border border-white/10 rounded-xl p-4 w-full">
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-400" />
                          <div className="text-left">
                            <p className="text-xs font-bold leading-none">Diagnostic System Secured</p>
                            <p className="text-[10px] text-white/50">{sessionCount} recoveries successfully logged</p>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={handlePowerClick}
                        className="text-[11px] font-mono tracking-[0.2em] uppercase bg-white/10 hover:bg-white text-black bg-white rounded-full px-6 py-2.5 font-bold cursor-pointer hover:scale-[1.02] transition-all"
                      >
                        Tap to Unlock Frame
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* Live application container running beautifully on Android simulation dimensions */
                  <div className="flex-grow w-full flex flex-col relative h-full">
                    {children}
                  </div>
                )}

                {/* RECENTS/INFO SYSTEM TRAY OVERLAY */}
                <AnimatePresence>
                  {showRecentsPanel && (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      className="absolute inset-0 bg-black/95 backdrop-blur-md p-6 flex flex-col justify-between text-white/90 z-40 rounded-b-[40px]"
                    >
                      <div className="space-y-6">
                        <div className="flex items-center justify-between border-b border-white/10 pb-4">
                          <div className="flex items-center gap-2">
                            <Sliders className="w-5 h-5 text-blue-400 animate-spin-slow" />
                            <h3 className="font-mono text-xs uppercase font-extrabold tracking-widest">Active Process Manager</h3>
                          </div>
                          <button 
                            onClick={() => setShowRecentsPanel(false)}
                            className="text-xs hover:text-white text-white/40 font-mono"
                          >
                            [CLOSE]
                          </button>
                        </div>

                        {/* App system status blocks */}
                        <div className="space-y-3">
                          <div className="bg-white/5 rounded-xl p-4 space-y-1">
                            <span className="text-[9px] text-[#007bff] uppercase font-bold tracking-widest font-mono">Process Thread 1</span>
                            <h4 className="text-xs font-mono font-bold uppercase text-white">Recovery Protocol Daemon</h4>
                            <p className="text-[10px] text-white/50 leading-relaxed font-sans">
                              Optimizing executive cognitive load boundaries at port 3000. Engine active in background.
                            </p>
                          </div>

                          <div className="bg-white/5 rounded-xl p-4 space-y-3">
                            <span className="text-[9px] text-emerald-400 uppercase font-bold tracking-widest font-mono">Diagnostics telemetry</span>
                            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-white/60">
                              <div>Device Audio: <span className="text-white font-bold">{deviceVolume}%</span></div>
                              <div>Streak count: <span className="text-emerald-400 font-bold">{sessionCount}</span></div>
                              <div>Web Engine: <span className="text-white font-bold">Active</span></div>
                              <div>Selected theme: <span className="text-blue-400 font-bold">{theme.replace("_", " ")}</span></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-[9px] font-mono text-center text-white/30 uppercase">SYSTEM DIAGNOSTIC CONGRUENCY INDEX: nominal</p>
                        <button
                          onClick={() => {
                            setShowRecentsPanel(false);
                            onHomeClick();
                          }}
                          className="w-full bg-white/15 hover:bg-white hover:text-black font-semibold text-xs font-mono tracking-wider py-3 rounded-xl transition-all uppercase"
                        >
                          Clear All Processes & Reset App
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* SIMULATED BOTTOM SYSTEM NAVIGATION BAR */}
              <div 
                className={`h-12 ${currentFrameStyle.navBarBg} flex justify-around items-center px-10 z-35 relative py-1 shrink-0 select-none pb-2`}
              >
                {/* Back button (Triangle) */}
                <button
                  onClick={onBackClick}
                  title="Android Nav Back"
                  className={`p-2 transition-all cursor-pointer ${currentFrameStyle.navButtonText}`}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Home button (Circle) */}
                <button
                  onClick={onHomeClick}
                  title="Android Nav Home"
                  className={`p-2 transition-all cursor-pointer ${currentFrameStyle.navButtonText} relative group`}
                >
                  <Home className="w-4 h-4" />
                </button>

                {/* Recents panel button (Square / Slider info toggle) */}
                <button
                  onClick={() => setShowRecentsPanel((prev) => !prev)}
                  title="Android Nav Recents"
                  className={`p-2 transition-all cursor-pointer ${currentFrameStyle.navButtonText}`}
                >
                  <Sliders className={`w-4 h-4 ${showRecentsPanel ? "rotate-90 text-blue-400" : ""}`} />
                </button>
              </div>

            </div>
          </div>
        ) : (
          /* Web Fullscreen mode (standard responsive layout) */
          <div className="w-full h-full flex flex-col relative">
            {children}
          </div>
        )}

      </div>
    </div>
  );
}
