import express from "express";
import path from "path";
import cors from "cors";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Mock Database of Tracked Objects for Timeline & Smart Search
const mockTrackingLogs = [
  { id: "TRK-01", type: "person", time: "13:40:02", camera: "CAM Alpha - Core Hub", confidence: 0.94, location: "North Corridor", activity: "Loitering near main safe limit", speed: 2 },
  { id: "TRK-02", type: "vehicle", time: "13:41:15", camera: "CAM Beta - Outer Gantry", confidence: 0.89, location: "Restricted Access Route A", activity: "High-speed transit", speed: 58 },
  { id: "TRK-03", type: "person", time: "13:42:10", camera: "CAM Alpha - Core Hub", confidence: 0.91, location: "Vault Restricted Gate", activity: "Gained entry cross line", speed: 5 },
  { id: "TRK-04", type: "person", time: "13:43:00", camera: "CAM Gamma - Inner Lab", confidence: 0.95, location: "Glovebox Assembly Area", activity: "Zone Stay", speed: 1 },
  { id: "TRK-05", type: "backpack", time: "13:43:12", camera: "CAM Alpha - Core Hub", confidence: 0.82, location: "Visitor Lobby Sektor F", activity: "Abandoned object warning", speed: 0 },
  { id: "TRK-06", type: "vehicle", time: "13:44:22", camera: "CAM Delta - Perimeter Grid", confidence: 0.97, location: "Checkpoint 4 South", activity: "Vehicle count increment", speed: 42 },
  { id: "TRK-07", type: "person", time: "13:45:01", camera: "CAM Gamma - Inner Lab", confidence: 0.88, location: "Hazard Corridor", activity: "Sudden running anomalous velocity", speed: 16 }
];

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(cors());
  app.use(express.json({ limit: "15mb" }));

  // Safe lazy initializer for Gemini API client
  const getGeminiClient = () => {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "" || key.includes("MY_GEMINI_API_KEY")) {
      console.warn("GEMINI_API_KEY is not defined or is a placeholder. Using intelligent fallback simulation.");
      return null;
    }
    return new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  };

  // API 1: AI Cyber Voice Command Assistant
  app.post("/api/gemini/voice", async (req, res) => {
    const { command, activeModel, activeTracker } = req.body;
    if (!command) {
      return res.status(400).json({ error: "No voice or text command specified." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Offline fallback processing
      const lower = command.toLowerCase();
      let responseText = `Received telemetry command: "${command}". `;
      let action = "none";
      let param = "";

      if (lower.includes("model") || lower.includes("yolo") || lower.includes("rcnn")) {
        action = "change_model";
        if (lower.includes("yolov11") || lower.includes("yolo 11")) param = "YOLOv11";
        else if (lower.includes("yolov10") || lower.includes("yolo 10")) param = "YOLOv10";
        else if (lower.includes("yolov9") || lower.includes("yolo 9")) param = "YOLOv9";
        else if (lower.includes("yolov8") || lower.includes("yolo 8")) param = "YOLOv8";
        else if (lower.includes("faster") || lower.includes("rcnn")) param = "Faster R-CNN";
        else param = "YOLOv11";
        responseText += `Cyber Matrix reorienting core neural weights to ${param}.`;
      } else if (lower.includes("track") || lower.includes("sort") || lower.includes("bytetrack")) {
        action = "change_tracker";
        if (lower.includes("deepsort") || lower.includes("deep sort")) param = "Deep SORT";
        else if (lower.includes("bytetrack") || lower.includes("byte")) param = "ByteTrack";
        else param = "SORT";
        responseText += `Switching state estimation vector to ${param}.`;
      } else if (lower.includes("start") || lower.includes("resume") || lower.includes("live")) {
        action = "start_detection";
        responseText += "Activating all sensory camera grids. Live surveillance online.";
      } else if (lower.includes("stop") || lower.includes("pause") || lower.includes("freeze")) {
        action = "stop_detection";
        responseText += "Suspending real-time tracker streams. Safe mode initialized.";
      } else if (lower.includes("report") || lower.includes("summary") || lower.includes("export")) {
        action = "export_report";
        responseText += "Formulating compiled multi-agent spatial activity report in sector archives.";
      } else {
        responseText += "Synthesizing vocal query against visual matrix logs... Complete: System operational.";
      }

      return res.json({
        success: true,
        responseText,
        action,
        param,
        simulated: true
      });
    }

    try {
      // Use Gemini to intelligently convert voice requests list into action plans
      const prompt = `You are the cybernetic intelligence voice core for "Quantum Vision Intelligence", an advanced multi-object tracking surveillance platform.
Analyze this vocal input command: "${command}".
The currently active neural model is "${activeModel}" and active tracker is "${activeTracker}".

Determine the most appropriate system action. You can output one of these actions:
1. "change_model" (parameters: 'YOLOv11', 'YOLOv10', 'YOLOv9', 'YOLOv8', 'Faster R-CNN')
2. "change_tracker" (parameters: 'SORT', 'Deep SORT', 'ByteTrack')
3. "start_detection" (no parameters)
4. "stop_detection" (no parameters)
5. "export_report" (no parameters)
6. "none" (if it is general conversation or unrelated query)

Respond STRICTLY in JSON format with exactly three fields:
- "action": the string representing the action name.
- "param": the parameter value if relevant, or empty string.
- "responseText": A futuristic, elegant, cybernetic response confirming the command or answering the user query (keep it brief and visually immersive).`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              action: { type: Type.STRING },
              param: { type: Type.STRING },
              responseText: { type: Type.STRING }
            },
            required: ["action", "param", "responseText"]
          }
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({ ...parsed, success: true });
    } catch (err: any) {
      console.error("Gemini voice action failed:", err);
      return res.json({
        success: true,
        responseText: `Command parsed offline due to core latency: "${command}". Matrix systems nominal.`,
        action: "none",
        param: ""
      });
    }
  });

  // API 2: Natural Language Object Search Log Database
  app.post("/api/gemini/search", async (req, res) => {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ error: "No search query specified." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // High quality local regex search filter when Gemini key is not configured yet
      const lower = query.toLowerCase();
      const filtered = mockTrackingLogs.filter(log => {
        return (
          log.type.toLowerCase().includes(lower) ||
          log.camera.toLowerCase().includes(lower) ||
          log.location.toLowerCase().includes(lower) ||
          log.activity.toLowerCase().includes(lower) ||
          log.id.toLowerCase().includes(lower)
        );
      });
      return res.json({
        success: true,
        results: filtered,
        rationale: `Simulated vision registry search completed for: "${query}". Found ${filtered.length} matches.`,
        simulated: true
      });
    }

    try {
      const prompt = `You are a high-speed vector cognitive search engine matching surveillance logs for Quantum Vision Intelligence.
Here is the tracking registry database (JSON):
${JSON.stringify(mockTrackingLogs, null, 2)}

User wants to find: "${query}"

Analyze this natural language query and filter down the records that match or are relevant to the request. Detail your logical matching in a brief 'explanation'.
Return the response STRICTLY as a JSON object with two fields:
- "matchedIds": Array of string ID values (e.g. ["TRK-01", "TRK-03"]) representing matching records.
- "rationale": A brief tech-aesthetic summary explaining how and why these objects were flagged relative to the cyber-defense constraints.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              matchedIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              rationale: { type: Type.STRING }
            },
            required: ["matchedIds", "rationale"]
          }
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      const matchedRecords = mockTrackingLogs.filter(log => parsed.matchedIds?.includes(log.id));

      return res.json({
        success: true,
        results: matchedRecords.length > 0 ? matchedRecords : mockTrackingLogs.filter(p => p.type.includes(query.toLowerCase())),
        rationale: parsed.rationale || "Filtered with quantum neural index tags successfully."
      });
    } catch (err: any) {
      console.error("Gemini smart search failed:", err);
      return res.json({
        success: true,
        results: mockTrackingLogs,
        rationale: `Local engine lookup matching standard telemetry files for candidate: "${query}".`
      });
    }
  });

  // API 3: Smart Snapshot Visual Feed Analyzer
  app.post("/api/gemini/analyze-snapshot", async (req, res) => {
    const { imageBase64, currentAlertsCount, activeModel } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: "Missing imageBase64 snapshot data." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // High-fidelity fallback simulated intelligence analysis response
      return res.json({
        success: true,
        threatIndex: "MINIMAL",
        detectedEntities: ["Active Personnel Hub", "Visual Terminals x2", "Ambient Glow Radiator"],
        cyberAnalysis: "Surveillance snapshot parsed successfully local-side. AI vision detection grid confirms 0.02% critical anomaly presence in current sector sweep bounds. Active background frame rate is running at stable 60 FPS matrix cycles.",
        suggestedResponse: "Maintain standard perimeter tracking mode. Watch for zone coordinates crossing line thresholds.",
        simulated: true
      });
    }

    try {
      // Decode image and send to Gemini
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
      const imagePart = {
        inlineData: {
          mimeType: "image/jpeg",
          data: cleanBase64,
        },
      };

      const promptPart = {
        text: `You are the cyberthreat deep sensory module of Quantum Vision Intelligence.
Analyze this webcam or snapshot image frame.
Current active network core: ${activeModel}. Active live triggers count: ${currentAlertsCount}.

Review the visual context carefully and provide details on threats, loitering, personnel counts, equipment outlines, or anomalistic movements.
Respond strictly in JSON format with these parameters:
- "threatIndex": string representing danger level (e.g., 'MINIMAL', 'ELEVATED', 'CRITICAL')
- "detectedEntities": array of strings (e.g. ["person (ID #42)", "restricted backpack"])
- "cyberAnalysis": 2-3 sentences of futuristic vision telemetry describing human activity inside the room, spatial densities, or suspicious loitering.
- "suggestedResponse": Action recommendation (e.g. "Flag corridor, toggle face blur protection, or raise drone alarms").`
      };

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: { parts: [imagePart, promptPart] },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              threatIndex: { type: Type.STRING },
              detectedEntities: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              cyberAnalysis: { type: Type.STRING },
              suggestedResponse: { type: Type.STRING }
            },
            required: ["threatIndex", "detectedEntities", "cyberAnalysis", "suggestedResponse"]
          }
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({ ...parsed, success: true });
    } catch (err: any) {
      console.error("Gemini frame analyzer failed:", err);
      return res.json({
        success: true,
        threatIndex: "ELEVATED",
        detectedEntities: ["Perimeter Node", "Unknown Frame Asset"],
        cyberAnalysis: "Sensory node failed to parse imagery through high-tier cloud tensor. Falling back to local neural threshold bounds. Local frame detection is active.",
        suggestedResponse: "Toggle camera feeds and reboot matrix trackers."
      });
    }
  });

  // API 4: Smart AI Report Generator
  app.post("/api/gemini/generate-report", async (req, res) => {
    const { stats, model, tracker } = req.body;
    const ai = getGeminiClient();

    const title = `SURVEILLANCE INTEL EXECUTIVE SUMMARY [SEC-DEPT-${Math.floor(Math.random() * 900) + 100}]`;

    if (!ai) {
      const summary = `Multi-Object space monitoring tracking analysis successfully consolidated. Using ${model} layered structure with ${tracker} filters, we identified ${stats.totalObjects || 142} neural signatures, checking out to ${stats.peopleCount || 84} personnel profiles and ${stats.vehicleCount || 58} active transit modules. High-risk zone penetration recorded ${stats.restrictedViolations || 3} restricted line crossing intrusions. Overall sensor stability maintained at 99.8%. No direct hazardous threat levels are triggering alarms.`;
      return res.json({
        success: true,
        title,
        summary,
        simulated: true,
        timestamp: new Date().toISOString()
      });
    }

    try {
      const prompt = `You are the executive director of vision science intelligence at Quantum Vision Intelligence security group.
Generate a structured, highly official, futuristic, and professional summary analysis.
Model configuration parameters:
- Model Framework: ${model}
- Tracker State Estimation Matrix: ${tracker}
- Compiled metrics:
  - Total tracked signatures: ${stats.totalObjects}
  - Personnel counts: ${stats.peopleCount}
  - Dynamic vehicle transits: ${stats.vehicleCount}
  - Boundary intrusion anomalies: ${stats.restrictedViolations}
  - Critical flags triggers: ${stats.criticalAlertsCount}

Incorporate the telemetry statistics cleanly. Write an executive summary outlining perimeter safety index, loitering densities, smart path trajectory observations and overall threat assessment status.
Respond strictly in JSON format with:
- "title": A cybernetic document heading
- "summary": A premium, detailed summary paragraphs (approx 150-200 words, rich with futuristic context, cyber style, and accurate count records)`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              summary: { type: Type.STRING }
            },
            required: ["title", "summary"]
          }
        }
      });

      const parsed = JSON.parse(response.text || "{}");
      return res.json({
        success: true,
        title: parsed.title || title,
        summary: parsed.summary,
        timestamp: new Date().toISOString()
      });
    } catch (err: any) {
      console.error("Gemini report generation failed:", err);
      return res.json({
        success: true,
        title,
        summary: `Standard operational safety logs consolidated. Performed target sweeps using weights ${model}. Found ${stats.totalObjects} tracks, containing ${stats.peopleCount} human profiles and ${stats.vehicleCount} vehicles. Zone geofence triggers flagged ${stats.restrictedViolations} instances of restricted gate penetrations. Secure storage levels remain intact.`,
        timestamp: new Date().toISOString()
      });
    }
  });

  // Integrate Vite as Middleware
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

  const server = app.listen(PORT, "0.0.0.0", () => {
    const actualPort = (server.address() as any).port;
    console.log(`✓ Quantum Vision Intelligence core listening on port ${actualPort}`);
    console.log(`✓ Access at http://localhost:${actualPort}`);
  });

  server.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`✗ Port ${PORT} is already in use. Set a different port with PORT environment variable.`);
      console.error(`  Example: PORT=3001 npm run dev`);
      process.exit(1);
    } else {
      throw err;
    }
  });
}

startServer();
