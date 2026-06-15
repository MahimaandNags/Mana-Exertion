import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

// Initialize Gemini SDK with named parameters as required by guidelines
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Endpoint to generate customized mental and physical recovery plans
app.post("/api/recover", async (req, res) => {
  const { subject } = req.body;
  if (!subject || typeof subject !== "string" || subject.trim() === "") {
    return res.status(400).json({ error: "Focus subject is required." });
  }

  try {
    if (!process.env.GEMINI_API_KEY) {
      console.log("No GEMINI_API_KEY environment variable found. Instantly routing to local high-grade recovery planner.");
      throw new Error("No API key available. Offline fallback activated immediately.");
    }

    const modelsToTry = [
      "gemini-2.5-flash",
      "gemini-3.5-flash",
      "gemini-flash-latest",
      "gemini-3.1-flash-lite"
    ];

    let response = null;
    let lastError = null;

    for (const modelName of modelsToTry) {
      try {
        console.log(`Attempting generation with model: ${modelName}`);
        response = await ai.models.generateContent({
          model: modelName,
          contents: `Generate a 15-minute brain-fog recovery reset program customized for a stressed student who just spent hours studying or working intensely on: "${subject}". 
          You must design 3 custom-fit recovery tasks in JSON format:
          1. Physical Body task (first 5 minutes): physical relief specifically targeting strain from studying "${subject}" (e.g., library hunch, eye fatigue from screens, arm tension, posture fix). Use clear keywords like "wrist", "hands", "finger", "posture", "spinal", "chest", "shoulder", "back", "eye", "focus", "stare", "head", "neck", "jaw" so our animation system can visually render the motions correctly.
          2. Cognitive/Mind task (next 5 minutes): a customized mental recovery exercise tailored to quiet the logical pathways or cognitive systems highly taxed by "${subject}". Describe the steps simply in calm, easy-to-understand English.
          3. Next-Session Prep task (final 5 minutes): tactical desk cleanup, task triage, or micro-planning of the next immediate single step when they resume studying, ensuring high cognitive momentum and low start friction.

          Keep instructions highly practical, actionable, and written in a crisp, elegant 'executive tool' tone (focused on high performance, clarity, and return on investment of cognitive energy). Avoid any generic fitness-app or workout jargon. All instructions must be in easy-to-understand English.`,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                bodyTask: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING, description: "Short, punchy title for physical recovery (e.g. 'Decompress Excel Hunch')" },
                    instruction: { type: Type.STRING, description: "Direct, concise step-by-step guidance in clear English." }
                  },
                  required: ["title", "instruction"]
                },
                mindTask: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING, description: "Short, punchy title for cognitive reset (e.g. 'System Reset')" },
                    instruction: { type: Type.STRING, description: "Actionable cognitive or breathing reset instruction in clear English." }
                  },
                  required: ["title", "instruction"]
                },
                prepTask: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING, description: "Short, punchy title for next-session preparation (e.g. 'Strategic Micro-Triage')" },
                    instruction: { type: Type.STRING, description: "Immediate strategic workspace preparation or planning action in clear English." }
                  },
                  required: ["title", "instruction"]
                }
              },
              required: ["bodyTask", "mindTask", "prepTask"]
            }
          }
        });

        if (response && response.text) {
          console.log(`Successfully generated using model: ${modelName}`);
          break;
        }
      } catch (err: any) {
        const errMsg = err.message || JSON.stringify(err);
        console.warn(`Model ${modelName} failed. Error:`, errMsg);
        lastError = err;
        
        // If the error indicates a 403 structure, access denial, permission block, or invalid credential,
        // abort immediately to avoid wasting time with other candidate models.
        if (errMsg.includes("403") || errMsg.includes("PERMISSION_DENIED") || errMsg.includes("denied access") || errMsg.includes("API_KEY_INVALID")) {
          console.warn("Detected permanent API access constraint (403 denied). Transitioning to safety-net local planner immediately.");
          break;
        }
      }
    }

    if (!response || !response.text) {
      throw lastError || new Error("All fallback candidate models failed to generate response.");
    }

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (err: any) {
    console.warn("Gemini API access encounter - triggering high-grade local fallback generator:", err.message || err);
    
    // Construct premium localized fallback tasks tailored to study context
    const subjLower = (subject || "").toLowerCase();
    
    // Baseline Defaults (General Study Profile)
    let bodyTitle = "Decompress Spinal Library Hunch";
    let bodyInstruction = "Stand up and interlace your fingers behind your lower back. Pull your shoulders downward and gently tilt your chin up towards the ceiling. Breathe deep for 10 slow cycles to reverse screen posture strain.";
    
    let mindTitle = "Bitemporal Cognitive Flush";
    let mindInstruction = "Close your eyes completely. Rest your palms gently over your orbits to block out all stray light. Shift your focus entirely onto the physical sensation of the air entering your nostrils. Count 20 consecutive breath waves.";
    
    let prepTitle = "Strategic Re-entry Micro-Triage";
    let prepInstruction = "Clear all physical workspace junk from your direct field of vision. Open exactly one single document or sheet representing your next immediate milestone. Keep your digital workspace locked to a single active target.";

    // Keywords optimization for customized personas ("different exercise for each person")
    if (subjLower.includes("code") || subjLower.includes("develop") || subjLower.includes("python") || subjLower.includes("cpp") || subjLower.includes("java") || subjLower.includes("rust") || subjLower.includes("web") || subjLower.includes("programming") || subjLower.includes("sql")) {
      // 1. CODERS & SOFTWARE DEVELOPERS
      bodyTitle = "Extensor Wrist Roll & Finger Release";
      bodyInstruction = "Extend both arms straight out in front of you. Flex your wrists upward pointing your fingers to the sky, and gently pull them back with your opposite hand. Roll your wrists clockwise five times to release typing tension from your fingertips.";
      
      mindTitle = "Binary Compiler Sleep Cycle";
      mindInstruction = "Close your eyes. Imagine your mental screen clearing all code logs. Breathe in for four seconds, hold for four seconds, and exhale for four seconds. Perform this five times to release the complex compiler states in your brain.";
      
      prepTitle = "Terminal Panel Flush";
      prepInstruction = "Close all background terminals, auxiliary chat channels, and browser pages that are not required. Leave only your main editor file active. Set one clear comment marking where your cursor sits.";
    } else if (subjLower.includes("design") || subjLower.includes("art") || subjLower.includes("figma") || subjLower.includes("illustrat") || subjLower.includes("creative") || subjLower.includes("video") || subjLower.includes("photo")) {
      // 2. CREATIVES, DESIGNERS & ARTISTS
      bodyTitle = "Sub-occipital Neck Roll & Eye Unstrain";
      bodyInstruction = "Gently drop your chin to your chest. Slowly roll your head in a full circular motion to the left, then to the right. Blink your eyes rapidly ten times and look away from the monitor at a distant physical object.";
      
      mindTitle = "Un-saturated Color Rest";
      mindInstruction = "Rest your palms gently over your orbits to block out all screen colors and pixels. Inhale deeply, feeling your chest expand. Release your jaw and imagine a blank grey paper canvas to rest your visual cortex.";
      
      prepTitle = "Lock Layers & File Tidy";
      prepInstruction = "Group and lock your active vector frames. Close secondary workspace asset panels. Place a single sticky note on your physical desk of the next exact asset or vector curve you will draw next.";
    } else if (subjLower.includes("law") || subjLower.includes("read") || subjLower.includes("writing") || subjLower.includes("consult") || subjLower.includes("paper") || subjLower.includes("text") || subjLower.includes("history")) {
      // 3. LAWYERS, WRITERS, TEXT-HEAVY ANALYSTS
      bodyTitle = "Theracic Side-Bend & Spine Alignment";
      bodyInstruction = "Sit up completely straight. Raise your left hand over your head and bend your torso to the right sides. Hold for five deep breaths, then swap to the opposite hand and stretch your back posture.";
      
      mindTitle = "Alternate Nostril Breathing resetting Verbal Cortex";
      mindInstruction = "Close your eyes. Softly close your right nostril with your thumb and inhale through your left nostril. Switch and exhale through your right. This alternative rhythm silences internal monologue chatter.";
      
      prepTitle = "Minimize Documents to Single Frame";
      prepInstruction = "Collapse all secondary research windows. Keep only your draft text display visible. Write down the first three words of your next heading on a paper slip to instantly bypass starting writer block.";
    } else if (subjLower.includes("marketing") || subjLower.includes("case") || subjLower.includes("oatly") || subjLower.includes("brand") || subjLower.includes("placement") || subjLower.includes("mgmt")) {
      // 4. MBA, MARKETING & BUSINESS STRATEGISTS
      bodyTitle = "Doorway Chest Opener & Slouch Correction";
      bodyInstruction = "Stand up and walk to a door frame. Rest your forearms on the sides of the doorframe and take a small step forward to pull your shoulders backward. Feel your chest expand as you reverse desk-slouching posture.";
      
      mindTitle = "Attention Slicing Box Reset";
      mindInstruction = "Dethrone all active client/brand thoughts. Perform box-breathing: inhale for 4 seconds, hold for 4 seconds, exhale for 4 seconds, hold empty for 4 seconds. Repeat for 6 cycles. Deeply relax your face margins.";
      
      prepTitle = "Strategic Slide Frame Highlight";
      prepInstruction = "Power down your notifications feed. Minimize all slides except the master slide you are building. Place a physical card over your mouse indicating the next priority marketing message to formulate.";
    } else if (subjLower.includes("math") || subjLower.includes("lscm") || subjLower.includes("excel") || subjLower.includes("val") || subjLower.includes("finance") || subjLower.includes("calc") || subjLower.includes("analytics") || subjLower.includes("budget")) {
      // 5. FINANCIAL ANALYSTS & MATHEMATICIANS
      bodyTitle = "Ocular Focus Reset & Shoulder Blade Squeeze";
      bodyInstruction = "Look completely away from your spreadsheets. Stare at your farthest wall or outside a window for 20 seconds. Next, squeeze your shoulder blades back as if trapping a coin, opening your ribcage.";
      
      mindTitle = "Non-computational Brain Flush";
      mindInstruction = "Sit back fully in your seat. Intentionally refuse to calculate, count, or measure anything. Simply follow the passive feeling of air filling your lungs, treating thoughts as irrelevant white noise.";
      
      prepTitle = "Excel Grid Tidy & Main Cell Focus";
      prepInstruction = "Close and save helper spreadsheets or calculators. Clear scrap papers from your path. Highlight the exact cell or equation you need to input when you return to lower your friction to absolute zero.";
    }

    const fallbackPlan = {
      bodyTask: {
        title: bodyTitle,
        instruction: bodyInstruction
      },
      mindTask: {
        title: mindTitle,
        instruction: mindInstruction
      },
      prepTask: {
        title: prepTitle,
        instruction: prepInstruction
      },
      isFallback: true
    };

    res.json(fallbackPlan);
  }
});

const PORT = 3000;

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
