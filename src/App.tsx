import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Cpu,
  Shield,
  Activity,
  Video,
  Search,
  FileText,
  Sliders,
  Database,
  AlertTriangle,
  Play,
  Pause,
  Eye,
  EyeOff,
  Layers,
  Volume2,
  RefreshCw,
  Download,
  Maximize2,
  Grid,
  Plus,
  Trash2,
  UserCheck,
  VolumeX,
  Menu,
  Clock,
  Settings,
  Scan,
  Compass,
  AlertOctagon,
  TrendingUp,
  MapPin,
  ExternalLink,
  ChevronRight,
  Terminal,
  HelpCircle,
  FileSpreadsheet,
  Camera,
  Layers2,
  Sparkles
} from "lucide-react";
import {
  DetectedObject,
  IntelligenceAlert,
  VisionModel,
  TrackingAlgorithm,
  CameraStream,
  Zone,
  AIReport
} from "./types";
import {
  MOT_MODELS,
  TRACKING_ALGORITHMS,
  INITIAL_CAMERAS,
  INITIAL_ALERTS,
  createSimulatedObjects
} from "./data";
import VocalAssistantNode from "./components/VocalAssistantNode";
import { motion, AnimatePresence } from "motion/react";
import NeuralUniverse from "./components/NeuralUniverse";
import MagneticButton from "./components/MagneticButton";
import AnimatedCounter from "./components/AnimatedCounter";

export default function App() {
  // Premium loading boot states
  const [loading, setLoading] = useState<boolean>(true);
  const [loaderProgress, setLoaderProgress] = useState<number>(0);
  const [loaderMessage, setLoaderMessage] = useState<string>("SYNCHRONIZING RECEPTOR GRID...");

  // General Navigation State
  // 'landing' | 'operations' | 'analytics' | 'search' | 'reports' | 'settings'
  const [activeTab, setActiveTab] = useState<string>("landing");

  // Core Intelligence Configuration
  const [activeModel, setActiveModel] = useState<VisionModel>("YOLOv11");
  const [activeTracker, setActiveTracker] = useState<TrackingAlgorithm>("Deep SORT");
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  
  // Real-time loop simulator variables
  const [ticks, setTicks] = useState<number>(0);
  
  // Toggles & Privacy Flags
  const [faceBlur, setFaceBlur] = useState<boolean>(false);
  const [pathPrediction, setPathPrediction] = useState<boolean>(true);
  const [showGeofenceZones, setShowGeofenceZones] = useState<boolean>(true);
  const [speedThreshold, setSpeedThreshold] = useState<number>(45); // threshold flag km/h

  // Multi-camera setup state
  const [cameras, setCameras] = useState<CameraStream[]>(INITIAL_CAMERAS);
  const [activeCameraId, setActiveCameraId] = useState<string>("cam-alpha");
  const [multiGridMode, setMultiGridMode] = useState<boolean>(false);

  // Active Alerts Matrix
  const [alerts, setAlerts] = useState<IntelligenceAlert[]>(INITIAL_ALERTS);
  const [unacknowledgedCount, setUnacknowledgedCount] = useState<number>(3);
  const [recentFlashAlert, setRecentFlashAlert] = useState<string | null>(null);

  // Drawing Geofence State
  const [isDrawingGeofence, setIsDrawingGeofence] = useState<boolean>(false);
  const [newGeofencePoints, setNewGeofencePoints] = useState<{ x: number; y: number }[]>([]);
  const [activeZoneDrawingColor, setActiveZoneDrawingColor] = useState<string>("#39FF14");

  // Web camera Stream Reference
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [webcamActive, setWebcamActive] = useState<boolean>(false);
  const [webcamError, setWebcamError] = useState<string | null>(null);

  // Smart Search Core
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [searchRationale, setSearchRationale] = useState<string>("");
  const [searchLoading, setSearchLoading] = useState<boolean>(false);

  // AI Snapshot Commentary Analytics Core
  const [snapshotLoading, setSnapshotLoading] = useState<boolean>(false);
  const [snapshotAnalysisResult, setSnapshotAnalysisResult] = useState<any>(null);
  const [capturedThumbnail, setCapturedThumbnail] = useState<string | null>(null);

  // AI Report formulation Engine
  const [reportLoading, setReportLoading] = useState<boolean>(false);
  const [generatedReport, setGeneratedReport] = useState<AIReport | null>(null);
  const [reportTypeSelected, setReportTypeSelected] = useState<string>("comprehensive");
  const [reportsVault, setReportsVault] = useState<AIReport[]>([]);

  // Simulation parameters metric
  const [systemUptime, setSystemUptime] = useState<number>(0);

  // Reliability, Performance & Monetization states
  const [aiMode, setAiMode] = useState<"cloud" | "local">("cloud");
  const [apiKeyInput, setApiKeyInput] = useState<string>("");
  const [autoFallbackEnabled, setAutoFallbackEnabled] = useState<boolean>(true);
  const [isCloudHealthy, setIsCloudHealthy] = useState<boolean>(true);
  const [fallbackTriggered, setFallbackTriggered] = useState<boolean>(false);
  const [optimizationDeviceTier, setOptimizationDeviceTier] = useState<"high" | "mid" | "low">("high");
  
  // High-frequency telemetry real-time metrics
  const [detectionLatency, setDetectionLatency] = useState<number>(14);
  const [trackingLatency, setTrackingLatency] = useState<number>(4);
  const [websocketLatency, setWebsocketLatency] = useState<number>(11);
  
  const [systemMetricsCPU, setSystemMetricsCPU] = useState<number>(23);
  const [systemMetricsGPU, setSystemMetricsGPU] = useState<number>(41);
  const [systemMetricsRAM, setSystemMetricsRAM] = useState<number>(5.3);
  const [systemMetricsNetwork, setSystemMetricsNetwork] = useState<number>(38);

  // Monetization metrics
  const [monetizationFrameCounter, setMonetizationFrameCounter] = useState<number>(849200);
  const [monetizationApiConsumption, setMonetizationApiConsumption] = useState<number>(12403);
  const [monetizationRevenueCounter, setMonetizationRevenueCounter] = useState<number>(3420.50);
  const [monetizationActiveSessions, setMonetizationActiveSessions] = useState<number>(285);

  // Set active camera pointer
  const activeCamera = useMemo(() => {
    return cameras.find(c => c.id === activeCameraId) || cameras[0];
  }, [cameras, activeCameraId]);

  // Simulated premium smooth boot loader
  useEffect(() => {
    let progressInterval: number;
    progressInterval = window.setInterval(() => {
      setLoaderProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        
        // Dynamic loading log status feedback based on progress percentages
        if (prev === 25) setLoaderMessage("SYNCHRONIZING SECURE TUNNEL PROTOCOLS...");
        if (prev === 50) setLoaderMessage("MAPPING INTELLIGENCE COEFFICIENTS...");
        if (prev === 75) setLoaderMessage("BOOTING YOLOv11 NEURAL COMPUTES...");
        if (prev === 90) setLoaderMessage("STANDBY FOR VECTOR STREAM SYNC...");
        
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(progressInterval);
  }, []);

  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Web Audio API Low-frequency pulse generator for critical alerts
  const playedCriticalAlerts = useRef<Set<string>>(new Set());

  useEffect(() => {
    // Collect existing critical ids on startup to avoid playing immediately
    alerts.forEach(alt => {
      if (alt.severity === "critical") {
        playedCriticalAlerts.current.add(alt.id);
      }
    });
  }, []);

  useEffect(() => {
    let triggered = false;
    alerts.forEach(alt => {
      if (alt.severity === "critical" && !playedCriticalAlerts.current.has(alt.id)) {
        playedCriticalAlerts.current.add(alt.id);
        triggered = true;
      }
    });

    if (triggered) {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          
          // Low-frequency sine wave pulse
          const osc = ctx.createOscillator();
          const gainNode = ctx.createGain();
          
          osc.type = "sine";
          // Start low-frequency rumble at 65Hz and sweep down to 40Hz
          osc.frequency.setValueAtTime(65, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 1.0);
          
          // Fade-in instantly, then decay exponentially for cinematic impact
          gainNode.gain.setValueAtTime(0, ctx.currentTime);
          gainNode.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.05);
          gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.9);
          
          // Bandpass filter to emphasize low frequencies and make it punchy
          const filter = ctx.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.setValueAtTime(50, ctx.currentTime);
          
          osc.connect(gainNode);
          gainNode.connect(filter);
          filter.connect(ctx.destination);
          
          osc.start();
          osc.stop(ctx.currentTime + 1.0);
        }
      } catch (err) {
        console.warn("Audio Context init/playback was bypassed or blocked by browser policies: ", err);
      }
    }
  }, [alerts]);

  // Automated Fallback System monitoring API Health and toggling states
  useEffect(() => {
    if (!isCloudHealthy && autoFallbackEnabled) {
      if (aiMode !== "local") {
        setAiMode("local");
        setFallbackTriggered(true);
        // Play notification or alert if speech synthesis supported
        if ('speechSynthesis' in window) {
          const warningSpeech = new SpeechSynthesisUtterance("Cloud connectivity lost. Initiating automatic fallback to Local AI Mode.");
          window.speechSynthesis.speak(warningSpeech);
        }
      }
    } else if (isCloudHealthy) {
      if (fallbackTriggered) {
        setFallbackTriggered(false);
      }
    }
  }, [isCloudHealthy, autoFallbackEnabled, aiMode, fallbackTriggered]);

  // System runtime tick simulators & high-frequency metric updaters
  useEffect(() => {
    const timer = setInterval(() => {
      setSystemUptime(prev => prev + 1);
      
      // Jitter Latencies based on whether we are in local or cloud and optimization device status
      setDetectionLatency(() => {
        let base = aiMode === "local" ? 14 : 32;
        // Device optimization multipliers
        if (optimizationDeviceTier === "high") base -= 4;
        if (optimizationDeviceTier === "low") base += 12;
        return Math.max(2, Math.floor(base + (Math.random() * 6 - 3)));
      });

      setTrackingLatency(() => {
        let base = activeTracker === "Deep SORT" ? 8 : 4;
        if (optimizationDeviceTier === "high") base -= 2;
        if (optimizationDeviceTier === "low") base += 3;
        return Math.max(1, Math.floor(base + (Math.random() * 2 - 1)));
      });

      setWebsocketLatency(() => {
        return Math.floor(10 + Math.random() * 8);
      });

      // Jitter CPU, GPU, RAM, Network Usage metrics
      setSystemMetricsCPU((prev) => {
        const change = Math.floor(Math.random() * 6 - 3);
        const deviceLoad = optimizationDeviceTier === "low" ? 35 : 18;
        return Math.min(95, Math.max(5, deviceLoad + change));
      });

      setSystemMetricsGPU((prev) => {
        const change = Math.floor(Math.random() * 8 - 4);
        const deviceLoad = optimizationDeviceTier === "high" ? 64 : 15;
        return Math.min(98, Math.max(2, deviceLoad + change));
      });

      setSystemMetricsRAM((prev) => {
        const change = (Math.random() * 0.4 - 0.2);
        return parseFloat(Math.min(15.8, Math.max(1.2, prev + change)).toFixed(1));
      });

      setSystemMetricsNetwork((prev) => {
        const base = aiMode === "cloud" ? 64 : 12;
        return Math.max(1, Math.floor(base + (Math.random() * 10 - 5)));
      });

      // Monetization realtime accumulators
      setMonetizationActiveSessions((prev) => {
        const change = Math.floor(Math.random() * 4 - 2);
        return Math.max(45, prev + change);
      });

      setMonetizationFrameCounter(prev => prev + Math.floor(30 + Math.random() * 40));
      
      if (aiMode === "cloud" && isCloudHealthy) {
        setMonetizationApiConsumption(prev => prev + 1);
        setMonetizationRevenueCounter(prev => prev + parseFloat((0.002 * (1 + Math.random())).toFixed(4)));
      } else {
        // Even in local mode, we earn local processing subscription value
        setMonetizationRevenueCounter(prev => prev + parseFloat((0.0005 * (1 + Math.random())).toFixed(4)));
      }

    }, 1000);
    return () => clearInterval(timer);
  }, [aiMode, optimizationDeviceTier, activeTracker, isCloudHealthy]);

  // Frame simulation render loops for coordinates calculation
  useEffect(() => {
    if (!isStreaming) return;
    let animId: number;
    const updateFrame = () => {
      setTicks(prev => prev + 1);
      animId = requestAnimationFrame(updateFrame);
    };
    animId = requestAnimationFrame(updateFrame);
    return () => cancelAnimationFrame(animId);
  }, [isStreaming]);

  // Handle webcam feed binding when active camera includes "webcam" feedType or active feed changes
  useEffect(() => {
    if (activeCamera.feedType === "webcam" && activeTab === "operations") {
      startWebcam();
    } else {
      stopWebcam();
    }
    return () => {
      stopWebcam();
    };
  }, [activeCameraId, activeTab]);

  const startWebcam = async () => {
    setWebcamError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 1280, height: 720, facingMode: "user" }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(err => console.log("Video playback delayed", err));
        setWebcamActive(true);
      }
    } catch (err: any) {
      console.warn("Webcam access restricted inside iframe:", err);
      setWebcamError("Standard hardware protocol blocked by container sandboxing. Defaulting to Simulated Sensor Sweep.");
      setWebcamActive(false);
    }
  };

  const stopWebcam = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setWebcamActive(false);
  };

  // Generate real-time active objects classified lists for active viewer
  const liveTrackedObjects = useMemo(() => {
    if (!isStreaming) return [];
    return createSimulatedObjects(activeCamera.feedType, ticks, faceBlur);
  }, [activeCamera.feedType, ticks, isStreaming, faceBlur]);

  // Dynamically analyze objects crossing geofences and boundaries
  useEffect(() => {
    if (liveTrackedObjects.length === 0 || !isStreaming) return;

    // Check boundary triggers against current active camera zones
    activeCamera.restrictedZones.forEach(zone => {
      liveTrackedObjects.forEach(obj => {
        // Calculate coordinate alignment bounding midpoint
        const [bx, by, bw, bh] = obj.bbox;
        const cx = bx + bw / 2;
        const cy = by + bh / 2;

        // Simple ray-intersection crossing checks for rectangular simulated polygons
        const minX = Math.min(...zone.points.map(p => p.x));
        const maxX = Math.max(...zone.points.map(p => p.x));
        const minY = Math.min(...zone.points.map(p => p.y));
        const maxY = Math.max(...zone.points.map(p => p.y));

        const isInside = cx >= minX && cx <= maxX && cy >= minY && cy <= maxY;

        if (isInside) {
          // Detect if duplicate alert already issued recently (within 5 seconds / 150 ticks)
          const alertExists = alerts.some(al => 
            al.objectId === obj.id && 
            al.camera === activeCamera.name &&
            !al.acknowledged &&
            al.type === "intrusion"
          );

          if (!alertExists) {
            const timeStr = new Date().toLocaleTimeString();
            const newAlert: IntelligenceAlert = {
              id: `alt-gen-${Date.now()}`,
              timestamp: timeStr,
              type: "intrusion",
              severity: "critical",
              camera: activeCamera.name,
              message: `Intrusion Warning! ID #${obj.id} (${obj.class}) penetrated zone: "${zone.name}".`,
              objectId: obj.id,
              objectClass: obj.class,
              acknowledged: false
            };

            setAlerts(prev => [newAlert, ...prev]);
            setUnacknowledgedCount(prev => prev + 1);
            setRecentFlashAlert(`INTRUSION DETECTED IN ${zone.name.toUpperCase()}`);
            setTimeout(() => setRecentFlashAlert(null), 4000);
          }
        }
      });
    });

    // Check speed alerts
    liveTrackedObjects.forEach(obj => {
      if (obj.speed && obj.speed > speedThreshold) {
        const speedAlertExists = alerts.some(al => 
          al.objectId === obj.id && 
          al.type === "speed" && 
          !al.acknowledged
        );
        if (!speedAlertExists) {
          const newAlert: IntelligenceAlert = {
            id: `alt-spd-${Date.now()}`,
            timestamp: new Date().toLocaleTimeString(),
            type: "speed",
            severity: "high",
            camera: activeCamera.name,
            message: `Velocity trigger! ${obj.class.toUpperCase()} ID #${obj.id} moving at ${obj.speed} km/h (Limit: ${speedThreshold}).`,
            objectId: obj.id,
            objectClass: obj.class,
            acknowledged: false
          };
          setAlerts(prev => [newAlert, ...prev]);
          setUnacknowledgedCount(prev => prev + 1);
        }
      }
    });

  }, [liveTrackedObjects, activeCamera, alerts, isStreaming, speedThreshold]);

  // Voice command execution handler invoked by VocalAssistantNode
  const handleVocalCommand = (action: string, param: string, voiceAlertText: string) => {
    switch (action) {
      case "change_model":
        if (param) setActiveModel(param as VisionModel);
        break;
      case "change_tracker":
        if (param) setActiveTracker(param as TrackingAlgorithm);
        break;
      case "start_detection":
        setIsStreaming(true);
        break;
      case "stop_detection":
        setIsStreaming(false);
        break;
      case "export_report":
        setActiveTab("reports");
        triggerGenerateReport();
        break;
      default:
        break;
    }
  };

  // Click handler to draw Custom polygonal geofences on tracking layout
  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDrawingGeofence) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setNewGeofencePoints(prev => [...prev, { x, y }]);
  };

  // Finalize Drawing of custom boundary area
  const saveGeofenceZone = () => {
    if (newGeofencePoints.length < 3) {
      alert("Please define a valid area polygon with at least 3 points.");
      return;
    }

    const zoneId = `custom-zone-${Date.now()}`;
    const newZone: Zone = {
      id: zoneId,
      name: `Secure Perimeter Grid #${activeCamera.restrictedZones.length + 1}`,
      points: newGeofencePoints,
      color: activeZoneDrawingColor
    };

    setCameras(prev => {
      return prev.map(c => {
        if (c.id === activeCameraId) {
          return {
            ...c,
            restrictedZones: [...c.restrictedZones, newZone]
          };
        }
        return c;
      });
    });

    setNewGeofencePoints([]);
    setIsDrawingGeofence(false);
    
    // Add info notification
    const infoAlert: IntelligenceAlert = {
      id: `info-zone-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      type: "intrusion",
      severity: "low",
      camera: activeCamera.name,
      message: `Formulated custom polygonal geofence: "${newZone.name}" successfully active.`,
      objectClass: "system",
      acknowledged: true
    };
    setAlerts(prev => [infoAlert, ...prev]);
  };

  const clearZonesOnCamera = () => {
    setCameras(prev => {
      return prev.map(c => {
        if (c.id === activeCameraId) {
          return { ...c, restrictedZones: [] };
        }
        return c;
      });
    });
  };

  // Perform AI Cognitive analysis snapshot from active viewer canvas frame
  const captureAndAnalyzeSnapshot = async () => {
    setSnapshotLoading(true);
    setSnapshotAnalysisResult(null);

    // Create a synthesized canvas block representation for base64 image representation
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 360;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      // Draw simulated vision grid feed
      ctx.fillStyle = "#050816";
      ctx.fillRect(0, 0, 640, 360);
      
      // Draw grid coordinates
      ctx.strokeStyle = "rgba(0, 229, 255, 0.15)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 640; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 360);
        ctx.stroke();
      }
      for (let j = 0; j < 360; j += 40) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(640, j);
        ctx.stroke();
      }

      // Draw active camera text and simulated visual entities
      ctx.fillStyle = "#39FF14";
      ctx.font = "bold 16px 'JetBrains Mono'";
      ctx.fillText(`SWEEP SENSOR FEED: ${activeCamera.name.toUpperCase()}`, 20, 40);

      ctx.fillStyle = "#94A3B8";
      ctx.font = "12px 'JetBrains Mono'";
      ctx.fillText(`CHASSIS COGNITIVE ACTIVE FRAME: #${ticks}`, 20, 65);

      // Draw tracked boxes onto synthesized snapshot canvas
      liveTrackedObjects.forEach((obj, idx) => {
        const [bx, by, bw, bh] = obj.bbox;
        const sx = (bx / 100) * 640;
        const sy = (by / 100) * 360;
        const sw = (bw / 100) * 640;
        const sh = (bh / 100) * 360;

        ctx.strokeStyle = obj.color;
        ctx.lineWidth = 2;
        ctx.strokeRect(sx, sy, sw, sh);

        ctx.fillStyle = obj.color;
        ctx.font = "10px 'JetBrains Mono'";
        ctx.fillText(`[${obj.id}] ${obj.class} ${Math.round(obj.confidence*100)}%`, sx, sy > 15 ? sy - 5 : sy + 15);
      });

      // Overlay an elegant glowing scanning retro radar sweep arc
      ctx.strokeStyle = "rgba(57, 255, 20, 0.4)";
      ctx.beginPath();
      ctx.arc(320, 180, 100, 0, Math.PI * 2);
      ctx.stroke();
    }

    const dataUrl = canvas.toDataURL("image/jpeg");
    setCapturedThumbnail(dataUrl);

    try {
      const response = await fetch("/api/gemini/analyze-snapshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: dataUrl,
          currentAlertsCount: alerts.filter(a => !a.acknowledged).length,
          activeModel: activeModel
        })
      });
      const data = await response.json();
      if (data.success) {
        setSnapshotAnalysisResult(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSnapshotLoading(false);
    }
  };

  // Perform AI smart query database search via natural language
  const triggerSmartSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;

    setSearchLoading(true);
    setSearchRationale("");
    try {
      const response = await fetch("/api/gemini/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery })
      });
      const data = await response.json();
      if (data.success) {
        setSearchResults(data.results || []);
        setSearchRationale(data.rationale || "");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSearchLoading(false);
    }
  };

  // Generate executive intelligence report calling server rules
  const triggerGenerateReport = async () => {
    setReportLoading(true);
    try {
      // Compile stats from current active trackers & historical alerts
      const totalTracksSimulated = 142 + alerts.length;
      const restrictedHits = alerts.filter(a => a.type === "intrusion").length;
      const runningAnomalies = alerts.filter(a => a.type === "running").length;

      const compiledStats = {
        totalObjects: totalTracksSimulated,
        peopleCount: 84 + runningAnomalies,
        vehicleCount: 58 + alerts.filter(a => a.type === "speed").length,
        restrictedViolations: restrictedHits,
        averageConfidence: `${Math.round(89.4 + Math.sin(ticks) * 0.5)}%`,
        criticalAlertsCount: alerts.filter(a => a.severity === "critical").length
      };

      const response = await fetch("/api/gemini/generate-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stats: compiledStats,
          model: activeModel,
          tracker: activeTracker
        })
      });

      const data = await response.json();
      if (data.success) {
        const formedReport: AIReport = {
          id: data.id || `RPT-CV-${Math.floor(Math.random()*9000)+1000}`,
          timestamp: data.timestamp || new Date().toLocaleString(),
          title: data.title || "EXECUTIVE SURVEILLANCE REPORT",
          summary: data.summary || "Compilation completed operational safety limits.",
          modelUsed: activeModel,
          trackerUsed: activeTracker,
          stats: compiledStats
        };
        setGeneratedReport(formedReport);
        setReportsVault(prev => [formedReport, ...prev]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setReportLoading(false);
    }
  };

  // Quick acknowledgement handler for system alert sidebar
  const acknowledgeAlert = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, acknowledged: true } : a));
    setUnacknowledgedCount(prev => Math.max(0, prev - 1));
  };

  const acknowledgeAllAlerts = () => {
    setAlerts(prev => prev.map(a => ({ ...a, acknowledged: true })));
    setUnacknowledgedCount(0);
  };

  // Helper values for charts formulation
  const classificationCounts = useMemo(() => {
    const counts = { person: 0, car: 0, truck: 0, motorcycle: 0, backpack: 0, other: 0 };
    liveTrackedObjects.forEach(o => {
      const cls = o.class as keyof typeof counts;
      if (counts[cls] !== undefined) {
        counts[cls]++;
      } else {
        counts.other++;
      }
    });
    return counts;
  }, [liveTrackedObjects]);

  // Traffic Occupancy Line Points simulator
  const simulatedTrendLinePoints = useMemo(() => {
    // Generates coordinates for custom SVG charting
    const maxDataPoints = 12;
    const points: { label: string; count: number }[] = [];
    for (let i = 0; i < maxDataPoints; i++) {
      // Use time offsets back
      const minutesAgo = (maxDataPoints - 1 - i) * 5;
      const timeLabel = `-${minutesAgo}m`;
      const randomSeedFactor = Math.abs(Math.sin((ticks + i * 40) * 0.01));
      const count = Math.round(15 + randomSeedFactor * 25 + (i * 1.5));
      points.push({ label: timeLabel, count });
    }
    return points;
  }, [ticks]);

  return (
    <div
      id="quantum-app-container"
      className="min-h-screen bg-[#050816] text-white relative flex flex-col selection:bg-cyber-purple selection:text-white spotlight-container overflow-x-hidden"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
        e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
      }}
    >
      {/* Premium Loader overlay screen with AnimatePresence */}
      <AnimatePresence>
        {loading && (
          <motion.div
            id="premium-holo-loader"
            className="fixed inset-0 bg-[#050816] z-[9999] flex flex-col items-center justify-center p-6 overflow-hidden select-none"
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Embedded glowing neural background inside loader */}
            <NeuralUniverse />
            
            {/* Holographic scanner layout and grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_97%,rgba(168,85,247,0.15)_97%)] bg-[length:100%_20px] loader-grid-anim opacity-45 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.06),transparent_70%)] pointer-events-none" />

            {/* Glowing sweep scanner beam line */}
            <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyber-green/50 to-transparent shadow-[0_0_15px_#39FF14] animate-scan-line pointer-events-none" />

            <div className="relative text-center space-y-8 z-10 flex flex-col items-center">
              {/* Rotating holographic indicators */}
              <div className="relative w-40 h-40 flex items-center justify-center">
                {/* Outer spinning aura */}
                <div className="absolute inset-0 border-2 border-dashed border-cyber-cyan/30 rounded-full animate-rotate-holo" />
                <div className="absolute inset-3 border border-dashed border-cyber-purple/20 rounded-full animate-rotate-holo-reverse" />
                
                {/* Inner glowing pulsing hub logo */}
                <div className="w-24 h-24 rounded-full border border-cyber-green/50 bg-[#0A0F1F] flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.25)] animate-pulse">
                  <Cpu size={36} className="text-cyber-green animate-bounce" />
                </div>
              </div>

              {/* Progress Counters display */}
              <div className="space-y-3 font-mono">
                <span className="text-xs text-cyber-green tracking-widest block animate-pulse uppercase">
                  {loaderMessage}
                </span>
                <div className="flex items-baseline justify-center space-x-1">
                  <span className="text-4xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-green">
                    {loaderProgress}
                  </span>
                  <span className="text-sm text-neutral-500">%</span>
                </div>

                {/* Cyber Progress Indicator metrics bar */}
                <div className="w-64 bg-neutral-950 h-1 rounded-full border border-neutral-900 overflow-hidden relative">
                  <div
                    className="h-full bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-green rounded-full transition-all duration-100"
                    style={{ width: `${loaderProgress}%` }}
                  />
                  <div
                    className="absolute top-0 bottom-0 bg-white/20 animate-pulse"
                    style={{ width: `${loaderProgress}%` }}
                  />
                </div>
              </div>

              {/* Diagnostics telemetry stream log lines in footer loader */}
              <div className="text-[9px] text-neutral-500 font-mono flex flex-col items-center space-y-0.5 opacity-60">
                <span>SYSTEM_BOOT_INIT_VECTOR :: SECURE_MODE_OK</span>
                <span>COGNITIVE CORE INTEL ON CONTAINER PORT: 3000</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Embedded interactive floating matrix particles universe behind content */}
      <NeuralUniverse />

      {/* Decorative Aurora Flowing Lights Background */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyber-purple/5 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-10 right-1/4 w-[600px] h-[600px] bg-cyber-cyan/3 rounded-full blur-[200px] pointer-events-none z-0" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-cyber-violet/5 rounded-full blur-[140px] pointer-events-none z-0" />

      {/* Futuristic Header Matrix */}
      <header className={`sticky top-0 z-50 px-4 md:px-8 py-3 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#050816]/80 backdrop-blur-xl border-cyber-cyan/30 shadow-[0_4px_30px_rgba(0,229,255,0.08)]"
          : "border-neutral-900 bg-cyber-bg-sec/90 backdrop-blur-md"
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand Brandings */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab("landing")}>
            <div className="relative w-10 h-10 rounded border border-cyber-green/40 bg-cyber-bg flex items-center justify-center overflow-hidden">
              <Scan className="absolute text-cyber-green text-opacity-40 animate-pulse scale-125" size={32} />
              <Cpu size={20} className="text-cyber-green relative z-10" />
              {/* Spinning visual grid lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_95%,rgba(57,255,20,0.3)_95%)] bg-[length:100%_12px] animate-[scan-radar_3s_linear_infinite]" />
            </div>
            
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-display font-bold text-lg tracking-wider text-white">ORIONVISION<span className="text-cyber-green">X</span></span>
              </div>
              <p className="font-mono text-[10px] text-neutral-400">Multi-Object Neural Tracking Terminal</p>
            </div>
          </div>

          {/* Quick Stats Banner Bar */}
          <div className="hidden lg:flex items-center space-x-6 font-mono text-[11px] border-l border-r border-neutral-800 px-6 py-1">
            <div>
              <span className="text-neutral-500 block">SYSTEM PULSE:</span>
              <span className="text-cyber-green flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-cyber-green animate-ping" />
                NOMINAL DETECT (60 FPS)
              </span>
            </div>
            <div>
              <span className="text-neutral-500 block">MODULE LOADED:</span>
              <span className="text-cyber-cyan">{activeModel} + {activeTracker}</span>
            </div>
            <div>
              <span className="text-neutral-500 block">UPTIME VECTOR:</span>
              <span className="text-neutral-300">
                {Math.floor(systemUptime / 360).toString().padStart(2, "0")}h:
                {Math.floor((systemUptime % 360) / 60).toString().padStart(2, "0")}m:
                {(systemUptime % 60).toString().padStart(2, "0")}s
              </span>
            </div>
          </div>

          {/* Tab Navigation Controls */}
          <nav className="flex flex-wrap items-center gap-1.5">
            {[
              { id: "landing", label: "TERMINAL CORE", icon: Database },
              { id: "operations", label: "TACTICAL FEED", icon: Video },
              { id: "analytics", label: "HEATMAP INTELL", icon: Activity },
              { id: "search", label: "COGNITIVE SEARCH", icon: Search },
              { id: "reports", label: "COMPILER CORES", icon: FileText },
              { id: "monetization", label: "MONETIZATION CORE", icon: TrendingUp }
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`cursor-pointer font-mono text-xs px-3 py-2 rounded transition-all duration-200 flex items-center space-x-2 ${
                    isSelected
                      ? "bg-gradient-to-r from-cyber-cyan/15 to-cyber-violet/15 border border-cyber-cyan/60 text-white shadow-[0_0_12px_rgba(0,229,255,0.2)]"
                      : "border border-transparent text-neutral-400 hover:text-white hover:bg-neutral-900/60"
                  }`}
                >
                  <TabIcon size={12} className={isSelected ? "text-cyber-cyan" : "text-neutral-400"} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

        </div>
      </header>

      {/* Flash Alert Warning Toast Box overlay */}
      {recentFlashAlert && (
        <div className="fixed top-18 right-4 left-4 md:left-auto md:w-96 bg-red-950/95 border-2 border-cyber-danger text-white rounded-lg p-3 z-50 shadow-[0_0_30px_rgba(255,77,109,0.4)] animate-bounce font-mono">
          <div className="flex items-center space-x-2">
            <AlertOctagon size={20} className="text-cyber-danger animate-pulse shrink-0" />
            <div>
              <span className="font-bold text-xs uppercase text-cyber-danger tracking-wider block">GEOFENCE BREACH DETECTED</span>
              <p className="text-[11px] text-neutral-200 leading-tight">{recentFlashAlert}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area Grid Container */}
      <main id="main-scroller-node" className="flex-grow p-4 md:p-8 max-w-7xl mx-auto w-full relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="w-full h-full"
          >
        
        {/* ==================== 1. LANDING TAB ==================== */}
        {activeTab === "landing" && (
          <div className="space-y-8 animate-fade-in text-white">
            {/* Elite Cyber Hero Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="cyber-panel p-6 md:p-10 rounded-xl relative overflow-hidden flex flex-col lg:flex-row items-center gap-8 border-r-2 border-cyber-cyan/40"
            >
              <div className="cyber-grid absolute inset-0 opacity-40 mix-blend-overlay" />
              <div className="isometric-dot-grid absolute inset-0 opacity-30" />
              
              <div className="space-y-6 max-w-xl relative z-10">
                {/* Header tag */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 }}
                  className="inline-flex items-center space-x-2 bg-cyber-cyan/10 border border-cyber-cyan/40 px-3 py-1 rounded-full text-[10px] font-mono text-cyber-cyan uppercase tracking-widest"
                >
                  <span className="h-2 w-2 rounded-full bg-cyber-cyan animate-pulse" />
                  <span>MATRIX VISION LAYER ACTIVE</span>
                </motion.div>

                {/* Primary Display typography */}
                <motion.h1
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.18 }}
                  className="font-display font-bold text-4xl md:text-5xl leading-tight text-white uppercase tracking-tight"
                >
                  ORIONVISION<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-green neon-glitch-text font-extrabold">X</span>
                </motion.h1>
                
                {/* Secondary subtitle description */}
                <motion.p
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-neutral-300 text-sm md:text-base leading-relaxed"
                >
                  Consolidated tactical operations center executing deep multi-tier computer vision networks. Features sub-millisecond YOLO tracking pipelines, dynamic geofence breaching alerts, D3 loitering grid heatmaps, and server-side natural language visual log interrogations powered by Gemini.
                </motion.p>

                {/* Magnetic buttons wrapper */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                  className="flex flex-wrap gap-4 font-mono text-xs"
                >
                  <MagneticButton
                    id="connect-lab-grids-btn"
                    onClick={() => setActiveTab("operations")}
                    className="bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-green text-black font-bold px-6 py-3 rounded-md shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_#39FF14] transition-shadow duration-300 flex items-center space-x-2"
                  >
                    <Compass size={14} className="animate-spin text-black shrink-0" style={{ animationDuration: '6s' }} />
                    <span className="text-black font-bold">ACTIVATE SYSTEMS FEED</span>
                  </MagneticButton>

                  <MagneticButton
                    onClick={() => {
                      if ('speechSynthesis' in window) {
                        const word = new SpeechSynthesisUtterance("Orion Vision X neural pipelines standing by.");
                        window.speechSynthesis.speak(word);
                      }
                      setActiveTab("search");
                    }}
                    className="bg-neutral-950 border border-neutral-800 hover:border-cyber-purple text-white px-5 py-3 rounded-md transition duration-200 flex items-center space-x-2"
                  >
                    <Sliders size={14} className="text-cyber-green shrink-0" />
                    <span>COGNITIVE DIALOGUE</span>
                  </MagneticButton>
                </motion.div>
              </div>

              {/* Holographic Radar visual sweeper layout */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
                className="relative w-72 h-72 md:w-80 md:h-80 shrink-0 border border-neutral-800 rounded-full bg-neutral-950/85 flex items-center justify-center p-4 shadow-[0_0_50px_rgba(124,58,237,0.15)] hover:border-cyber-cyan/50 hover:shadow-[0_0_60px_rgba(0,229,255,0.25)] transition-shadow duration-500"
              >
                {/* Outer spin rings */}
                <div className="absolute inset-2 border border-dashed border-cyber-cyan/30 rounded-full animate-rotate-holo" />
                <div className="absolute inset-8 border border-neutral-900 rounded-full" />
                <div className="absolute inset-16 border border-cyber-purple/20 rounded-full animate-rotate-holo-reverse" opacity-40 />
                
                {/* Glowing Radar sweeping vector */}
                <div className="radar-sweep absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-cyber-green/20 rounded-full pointer-events-none origin-center" />
                
                {/* Simulated targets */}
                <div className="absolute top-1/4 left-1/3 text-[9px] font-mono text-cyber-green flex flex-col items-center">
                  <span className="h-2 w-2 rounded-full bg-cyber-green bg-opacity-80 animate-ping inline-block" />
                  <span>TRK-409 [94%]</span>
                </div>
                <div className="absolute bottom-1/3 right-1/4 text-[9px] font-mono text-cyber-cyan flex flex-col items-center">
                  <span className="h-2 w-2 rounded-full bg-cyber-cyan bg-opacity-80 animate-pulse inline-block" />
                  <span>TRK-201 [96%]</span>
                </div>
                <div className="absolute top-1/2 right-1/3 text-[9px] font-mono text-cyber-danger flex flex-col items-center">
                  <span className="h-2 w-2 rounded-full bg-cyber-danger bg-opacity-80 animate-bounce inline-block" />
                  <span>ZONE BLOCK BREACH</span>
                </div>

                <div className="text-center font-mono space-y-1 relative z-10 pointer-events-none">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest block">RADAR RADIAL FEED</span>
                  <span className="text-3xl font-display font-bold text-cyber-cyan">
                    <AnimatedCounter value={liveTrackedObjects.length + 8} />
                  </span>
                  <span className="text-[9px] text-cyber-green uppercase block">LIVE SIGNATURES</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Grid of system diagnostics indicators (Lifts up and glows on hover!) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="cyber-panel p-5 rounded-lg space-y-3 neon-glow-green"
              >
                <div className="flex items-center space-x-2 text-cyber-green">
                  <Cpu size={16} />
                  <span className="bold text-xs uppercase tracking-wider text-neutral-200">Neural Inference Speed</span>
                </div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold font-display text-white">4.2 ms</span>
                  <span className="text-neutral-500 text-xs">per frame</span>
                </div>
                <div className="w-full bg-neutral-900 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-cyber-green h-full rounded-full" style={{ width: "92%" }} />
                </div>
                <p className="text-[10px] text-neutral-400">FP16 tensor optimization active. Latency stable on GPU pipeline weights.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.82 }}
                className="cyber-panel p-5 rounded-lg space-y-3 neon-glow-cyan"
              >
                <div className="flex items-center space-x-2 text-cyber-cyan">
                  <Activity size={16} />
                  <span className="bold text-xs uppercase tracking-wider text-neutral-200">Telemetry Tracking Load</span>
                </div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold font-display text-white">
                    <AnimatedCounter value={1480} /> /s
                  </span>
                  <span className="text-neutral-500 text-xs">state nodes</span>
                </div>
                <div className="w-full bg-neutral-900 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-cyber-cyan h-full rounded-full" style={{ width: "74%" }} />
                </div>
                <p className="text-[10px] text-neutral-400">Deep SORT Hungarian assignment and Kalman filters mapping spatial vectors.</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.94 }}
                className="cyber-panel p-5 rounded-lg space-y-3 neon-glow-purple"
              >
                <div className="flex items-center space-x-2 text-cyber-purple">
                  <Shield size={16} />
                  <span className="bold text-xs uppercase tracking-wider text-neutral-200">System Security Margin</span>
                </div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-bold font-display text-white">
                    <AnimatedCounter value={99.98} decimals={2} suffix="%" />
                  </span>
                  <span className="text-neutral-500 text-xs">cyber index</span>
                </div>
                <div className="w-full bg-neutral-900 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-cyber-purple h-full rounded-full" style={{ width: "99.98%" }} />
                </div>
                <p className="text-[10px] text-neutral-400">Zero database leaks detected. Cognitive secure hash matching on endpoints.</p>
              </motion.div>
            </div>

            {/* Model Architecture Grid spec matrix */}
            <div className="space-y-4">
              <h2 className="font-display font-medium text-lg uppercase tracking-wider text-neutral-300">Supported Neural Vision Architectures</h2>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {MOT_MODELS.map(model => {
                  const isCurrent = activeModel === model.id;
                  return (
                    <div
                      key={model.id}
                      onClick={() => setActiveModel(model.id)}
                      className={`cursor-pointer p-4 rounded border font-mono transition-all duration-300 ${
                        isCurrent
                          ? "bg-cyber-bg-sec border-cyber-green text-white shadow-[0_0_12px_rgba(57,255,20,0.15)]"
                          : "bg-neutral-950 border-neutral-900 text-neutral-400 hover:border-neutral-800 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-neutral-900 text-neutral-300 font-bold">
                          {model.type}
                        </span>
                        {isCurrent && <span className="h-1.5 w-1.5 rounded-full bg-cyber-green" />}
                      </div>
                      <span className="bold font-display text-sm tracking-wide text-white block mb-1">
                        {model.id}
                      </span>
                      <span className="text-[10px] text-neutral-400 block mb-2">
                        {model.name}
                      </span>
                      <span className="text-[9px] text-neutral-500 block leading-tight">
                        {model.parameters}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Embed Vocal Core controller */}
            <VocalAssistantNode
              activeModel={activeModel}
              activeTracker={activeTracker}
              onExecuteCommand={handleVocalCommand}
            />

          </div>
        )}

        {/* ==================== 2. TACTICAL FEED (OPERATIONS & TRACKING CENTER) ==================== */}
        {activeTab === "operations" && (
          <div className="space-y-6 animate-fade-in text-white">

            {/* Real-time AI Reliability & Resilient Edge Deck */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              {/* Resilient Edge Controller */}
              <div className="cyber-panel p-4 rounded-lg col-span-1 lg:col-span-2 space-y-4 border-l-2 border-cyber-cyan bg-[#0A0F1F]/90">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
                  <div className="flex items-center space-x-2 animate-pulse">
                    <Shield size={14} className="text-cyber-cyan" />
                    <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">AI FAILOVER INTEGRITY CONSOLE</span>
                  </div>
                  {/* Mode Badge */}
                  <div className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold ${
                    aiMode === "cloud"
                      ? "bg-cyber-cyan/15 border border-cyber-cyan/40 text-cyber-cyan shadow-[0_0_8px_rgba(0,229,255,0.2)]"
                      : "bg-amber-500/15 border border-amber-500/40 text-amber-500"
                  }`}>
                    {aiMode === "cloud" ? "⚡ CLOUD AI MODE ACTIVE" : "🛡️ LOCAL AI RESILIENT EDGE"}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1 bg-neutral-950 p-2.5 rounded border border-neutral-900">
                    <span className="text-neutral-500 block text-[9px] uppercase font-mono font-bold">Automatic Failover Strategy</span>
                    <div className="flex items-center justify-between">
                      <span className="text-white font-mono font-semibold">Cloud ➔ Local Edge</span>
                      <button
                        onClick={() => setAutoFallbackEnabled(!autoFallbackEnabled)}
                        className={`px-2 py-0.5 rounded text-[9px] font-mono cursor-pointer transition ${
                          autoFallbackEnabled ? "bg-cyber-green/20 text-cyber-green border border-cyber-green/30" : "bg-neutral-800 text-neutral-400"
                        }`}
                      >
                        {autoFallbackEnabled ? "ENABLED" : "DISABLED"}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1 bg-neutral-950 p-2.5 rounded border border-neutral-900">
                    <span className="text-neutral-500 block text-[9px] uppercase font-mono font-bold">Cloud Endpoint Diagnostics</span>
                    <div className="flex items-center justify-between">
                      <span className={`font-mono font-semibold ${isCloudHealthy ? "text-cyber-green animate-pulse" : "text-cyber-danger"}`}>
                        {isCloudHealthy ? "● REST API ONLINE" : "● CONNECTION CLOSED"}
                      </span>
                      <button
                        onClick={() => {
                          const nextHealth = !isCloudHealthy;
                          setIsCloudHealthy(nextHealth);
                          if (!nextHealth && autoFallbackEnabled) {
                            setAiMode("local");
                          } else {
                            setAiMode("cloud");
                          }
                        }}
                        className={`px-2 py-0.5 rounded text-[9px] font-mono cursor-pointer transition ${
                          isCloudHealthy ? "bg-red-950/40 text-cyber-danger border border-cyber-danger/30 hover:bg-red-950/65" : "bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/30 hover:bg-cyber-cyan/30"
                        }`}
                      >
                        {isCloudHealthy ? "TEAR DOWN" : "RECONNECT API"}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 font-mono text-xs">
                  <div className="relative flex-grow w-full">
                    <input
                      type="password"
                      placeholder="Input Cloud/OpenAI/Gemini API credentials..."
                      value={apiKeyInput}
                      onChange={(e) => {
                        setApiKeyInput(e.target.value);
                        if (e.target.value.length > 5) {
                          setAiMode("cloud");
                          setIsCloudHealthy(true);
                        }
                      }}
                      className="w-full bg-neutral-950 border border-neutral-900 rounded py-2 px-3 text-[10px] text-white focus:outline-none focus:border-cyber-cyan placeholder-neutral-600"
                    />
                    {apiKeyInput && (
                      <span className="absolute right-2 top-2 text-[9px] text-cyber-green">AUTHENTICATED API</span>
                    )}
                  </div>
                  {fallbackTriggered && (
                    <div className="w-full sm:w-auto shrink-0 bg-red-950/20 border border-cyber-danger/30 text-cyber-danger text-[10px] px-3 py-2 rounded flex items-center gap-1.5 animate-pulse">
                      <AlertTriangle size={12} />
                      <span className="bold uppercase font-bold text-center">FALLBACK PROTOCOL ENGAGED</span>
                    </div>
                  )}
                </div>
                
                {/* Fallback alert ribbon */}
                {fallbackTriggered && (
                  <div className="bg-amber-500/10 border border-amber-500/30 text-amber-500 rounded p-2 text-[10px] flex items-center justify-between">
                    <span>⚠️ RUNNING IN LOCAL AI MODE (YOLOv11+ByteTrack Core Active)</span>
                    <span className="text-[9px] opacity-70">Loss-free offline session</span>
                  </div>
                )}
              </div>

              {/* Dynamic Telemetry Performance metrics */}
              <div className="cyber-panel p-4 rounded-lg col-span-1 space-y-3.5 border-l-2 border-cyber-green bg-[#0A0F1F]/90">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
                  <div className="flex items-center space-x-2">
                    <Activity size={14} className="text-cyber-green" />
                    <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">REAL-TIME AI PERFORMANCE</span>
                  </div>
                  <span className="text-[9px] font-mono text-cyber-green bg-cyber-green/5 px-2 py-0.5 rounded border border-cyber-green/20 animate-pulse">SYS: NOMINAL</span>
                </div>

                <div className="space-y-2 font-mono text-xs text-neutral-300">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-neutral-500">Inference Delay:</span>
                    <span className="text-white font-bold">{detectionLatency} ms</span>
                  </div>
                  <div className="w-full bg-neutral-950 h-1.5 border border-neutral-900 rounded-full overflow-hidden relative">
                    <div className="bg-cyber-cyan h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(100, (detectionLatency / 60) * 100)}%` }} />
                  </div>

                  <div className="flex justify-between text-[11px]">
                    <span className="text-neutral-500">SORT Tracking Latency:</span>
                    <span className="text-white font-bold">{trackingLatency} ms</span>
                  </div>
                  <div className="w-full bg-neutral-950 h-1.5 border border-neutral-900 rounded-full overflow-hidden relative">
                    <div className="bg-cyber-purple h-full rounded-full transition-all duration-300" style={{ width: `${Math.min(100, (trackingLatency / 30) * 100)}%` }} />
                  </div>

                  <div className="flex justify-between text-[11px]">
                    <span className="text-neutral-500">UI Rendering Loop:</span>
                    <span className="text-cyber-green font-bold">60.2 FPS</span>
                  </div>
                </div>
              </div>

              {/* Smart Edge Optimizations Tier Selection */}
              <div className="cyber-panel p-4 rounded-lg col-span-1 space-y-3.5 border-l-2 border-cyber-purple bg-[#0A0F1F]/90">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
                  <div className="flex items-center space-x-2">
                    <Cpu size={14} className="text-cyber-purple" />
                    <span className="font-mono text-xs font-bold text-white uppercase tracking-wider">SMART HARDWARE OPTIMIZER</span>
                  </div>
                </div>

                <p className="text-[10px] text-neutral-400 font-mono leading-relaxed">
                  Real-time network allocation matches deep learning weights based on client compute constraints.
                </p>

                <div className="flex flex-col gap-1 font-mono text-[10px]">
                  {[
                    { tier: "high", desc: "Enterprise High GPU (TensorRT + CUDA FP16)", color: "text-cyber-cyan" },
                    { tier: "mid", desc: "Mid Range Device (Quantized Weights INT8)", color: "text-cyber-purple" },
                    { tier: "low", desc: "Low Power Edge Node (Lightweight Model 320px)", color: "text-cyber-green" }
                  ].map((device) => (
                    <button
                      key={device.tier}
                      onClick={() => setOptimizationDeviceTier(device.tier as any)}
                      className={`cursor-pointer w-full text-left p-1.5 rounded transition border text-[9px] uppercase ${
                        optimizationDeviceTier === device.tier
                          ? "bg-neutral-900 border-neutral-800 font-bold"
                          : "border-transparent text-neutral-500 hover:text-white"
                      }`}
                    >
                      <span className={`block font-bold ${optimizationDeviceTier === device.tier ? device.color : ""}`}>
                        {device.tier.toUpperCase()}: {device.desc.slice(0, 36)}...
                      </span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
            
            {/* Top Toolbar controls */}
            <div className="cyber-panel px-4 py-3 rounded-md flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
              <div className="flex flex-wrap items-center gap-4">
                {/* Play/Pause Tracking Processors */}
                <button
                  id="action-stream-toggle-btn"
                  onClick={() => setIsStreaming(!isStreaming)}
                  className={`cursor-pointer px-3 py-1.5 rounded flex items-center space-x-1.5 transition ${
                    isStreaming ? "bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20" : "bg-cyber-green/10 text-cyber-green border border-cyber-green/30 hover:bg-cyber-green/20"
                  }`}
                >
                  {isStreaming ? <Pause size={12} /> : <Play size={12} />}
                  <span>{isStreaming ? "SUSPEND FEED ENGINE" : "START INTEL STREAM"}</span>
                </button>

                {/* Privacy Filter Toggle */}
                <button
                  id="action-face-blur-btn"
                  onClick={() => setFaceBlur(!faceBlur)}
                  className={`cursor-pointer px-3 py-1.5 rounded flex items-center space-x-1.5 border transition ${
                    faceBlur ? "bg-cyber-cyan/15 text-cyber-cyan border-cyber-cyan/50" : "border-neutral-800 text-neutral-400 hover:bg-neutral-900"
                  }`}
                >
                  {faceBlur ? <EyeOff size={11} /> : <Eye size={11} />}
                  <span>FACE BLUR PRIVACY: {faceBlur ? "ENABLED" : "OFF"}</span>
                </button>

                {/* Path Prediction Toggles */}
                <button
                  id="action-path-predict-btn"
                  onClick={() => setPathPrediction(!pathPrediction)}
                  className={`cursor-pointer px-3 py-1.5 rounded flex items-center space-x-1.5 border transition ${
                    pathPrediction ? "bg-cyber-purple/15 text-cyber-purple border-cyber-purple/50" : "border-neutral-800 text-neutral-400 hover:bg-neutral-900"
                  }`}
                >
                  <TrendingUp size={11} />
                  <span>PATH PREDICTION: {pathPrediction ? "ACTIVE" : "STANDBY"}</span>
                </button>

                {/* Geofence Visibility settings */}
                <button
                  onClick={() => setShowGeofenceZones(!showGeofenceZones)}
                  className={`cursor-pointer px-3 py-1.5 rounded flex items-center space-x-1.5 border transition ${
                    showGeofenceZones ? "bg-rose-500/10 text-rose-400 border-rose-500/30 font-bold" : "border-neutral-800 text-neutral-400 hover:bg-neutral-900"
                  }`}
                >
                  <Shield size={11} />
                  <span>GEOFENCES: {showGeofenceZones ? "VISIBLE" : "HIDDEN"}</span>
                </button>
              </div>

              {/* View mode toggle layout */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setMultiGridMode(false)}
                  className={`cursor-pointer p-1.5 rounded ${!multiGridMode ? "bg-neutral-800 text-white" : "text-neutral-500 hover:text-white"}`}
                  title="Single Focus stream View"
                >
                  <Eye size={16} />
                </button>
                <button
                  onClick={() => setMultiGridMode(true)}
                  className={`cursor-pointer p-1.5 rounded ${multiGridMode ? "bg-neutral-800 text-white" : "text-neutral-500 hover:text-white"}`}
                  title="Multi-Camera Grid View (2x2)"
                >
                  <Grid size={16} />
                </button>
              </div>
            </div>

            {/* Central Stream Layout Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

              {/* Col-span-3 Video Frame and Core Stream Feed Displays */}
              <div className="lg:col-span-3 space-y-4">
                
                {/* Single camera viewport focus frame */}
                {!multiGridMode ? (
                  <div className="relative bg-neutral-950 border border-neutral-800 rounded-lg overflow-hidden flex flex-col">
                    
                    {/* Frame diagnostics header HUD */}
                    <div className="border-b border-neutral-900 px-4 py-2 bg-neutral-900/40 flex items-center justify-between font-mono text-[10px]">
                      <div className="flex items-center space-x-2 text-cyber-cyan">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyber-green animate-ping" />
                        <span className="font-bold tracking-wider">{activeCamera.name.toUpperCase()}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-neutral-400">
                        <span>INF SPEED: 3.8ms</span>
                        <span>RES: {activeCamera.resolution}</span>
                        <span>FPS: {isStreaming ? activeCamera.fps : 0}</span>
                      </div>
                    </div>

                    {/* Main surveillance screen container */}
                    <div className="relative aspect-video w-full bg-[#030612] flex items-center justify-center">
                      <div className="cyber-grid absolute inset-0 opacity-15 pointer-events-none" />
                      
                      {/* Web camera Video Element */}
                      {activeCamera.feedType === "webcam" && (
                        <video
                          ref={videoRef}
                          className="w-full h-full object-cover absolute"
                          playsInline
                          muted
                          autoPlay
                        />
                      )}

                      {/* Error fallback placeholder when webcam lacks hardware */}
                      {activeCamera.feedType === "webcam" && webcamError && (
                        <div className="absolute inset-0 bg-[#050816]/90 p-6 flex flex-col items-center justify-center text-center space-y-2 z-10">
                          <AlertTriangle className="text-cyber-warning" size={32} />
                          <h3 className="font-mono text-sm font-bold text-white">WEBCAM DISPATCH BLOCKED</h3>
                          <p className="text-xs text-neutral-400 max-w-md">{webcamError}</p>
                          <span className="font-mono text-[10px] text-cyber-green border border-cyber-green/45 px-2 py-0.5 rounded">
                            ENGAGING SIMULATED SWEET CAMERA OVERHEAD
                          </span>
                        </div>
                      )}

                      {/* Simulated feeds graphical representations background graphics */}
                      {activeCamera.feedType !== "webcam" && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          {/* Rich cyberpunk HUD overlay rendering in background */}
                          <div className="text-center space-y-2 select-none opacity-40">
                            <Compass size={84} className="text-neutral-700 mx-auto animate-spin" style={{ animationDuration: "12s" }} />
                            <span className="font-mono text-xs text-neutral-500 tracking-widest block font-bold">
                              SWEEPING MATRIX GRID TELEMETRIES...
                            </span>
                          </div>
                        </div>
                      )}

                      {/* SVG Vector HUD Canvas Layer containing boxes, geofences, and paths */}
                      <svg
                        onClick={handleSvgClick}
                        className={`absolute inset-0 w-full h-full z-20 ${isDrawingGeofence ? "cursor-crosshair" : ""}`}
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                      >
                        {/* 1. Render Existing defined Camera Geofenced Areas */}
                        {showGeofenceZones && activeCamera.restrictedZones.map(zone => {
                          const pointsString = zone.points.map(p => `${p.x},${p.y}`).join(" ");
                          return (
                            <polygon
                              key={zone.id}
                              points={pointsString}
                              className="fill-current text-purple-950/20 stroke-2 animate-pulse"
                              style={{ stroke: zone.color, fillOpacity: 0.15 }}
                            />
                          );
                        })}

                        {/* 2. Render In-Progress User drawn custom Geofence zone line connectors */}
                        {isDrawingGeofence && newGeofencePoints.length > 0 && (
                          <>
                            {newGeofencePoints.map((pt, idx) => (
                              <circle
                                key={idx}
                                cx={pt.x}
                                cy={pt.y}
                                r="1.5"
                                fill={activeZoneDrawingColor}
                                className="animate-ping"
                              />
                            ))}
                            <polyline
                              points={newGeofencePoints.map(p => `${p.x},${p.y}`).join(" ")}
                              fill="none"
                              stroke={activeZoneDrawingColor}
                              strokeWidth="0.8"
                              strokeDasharray="1,1"
                            />
                          </>
                        )}

                        {/* 3. Render Object Detections Bounding Boxes, Tracker Trails, and Predictions */}
                        {isStreaming && liveTrackedObjects.map((obj) => {
                          const [x, y, w, h] = obj.bbox;
                          const cx = x + w / 2;
                          const cy = y + h / 2;

                          return (
                            <g key={obj.id}>
                              {/* Historical tracking tail trails of movement */}
                              {obj.history && obj.history.length > 1 && (
                                <polyline
                                  points={obj.history.map(pt => `${pt.x + w/2},${pt.y + h/2}`).join(" ")}
                                  fill="none"
                                  stroke={obj.color}
                                  strokeWidth="0.4"
                                  strokeOpacity="0.6"
                                  strokeDasharray="0.5,0.5"
                                />
                              )}

                              {/* Path Future Predictions Direction Vectors */}
                              {pathPrediction && obj.predictedPath && obj.predictedPath.map((pt, i) => (
                                <g key={i}>
                                  <line
                                    x1={cx}
                                    y1={cy}
                                    x2={pt.x}
                                    y2={pt.y}
                                    stroke="#39FF14"
                                    strokeWidth="0.5"
                                    strokeDasharray="1,1"
                                    strokeOpacity="0.8"
                                  />
                                  <circle cx={pt.x} cy={pt.y} r="0.8" fill="#39FF14" fillOpacity="0.8" />
                                </g>
                              ))}

                              {/* Bounding Box Boundary rectangle */}
                              <rect
                                x={x}
                                y={y}
                                width={w}
                                height={h}
                                fill={faceBlur && obj.class === "person" ? "rgba(10, 15, 31, 0.7)" : "none"}
                                stroke={obj.color}
                                strokeWidth="0.6"
                                className="transition-all duration-300"
                              />

                              {/* Glowing neon corner visual brackets */}
                              <path
                                d={`M ${x} ${y+3} L ${x} ${y} L ${x+3} ${y}`}
                                fill="none"
                                stroke={obj.color}
                                strokeWidth="1.2"
                              />
                              <path
                                d={`M ${x+w-3} ${y} L ${x+w} ${y} L ${x+w} ${y+3}`}
                                fill="none"
                                stroke={obj.color}
                                strokeWidth="1.2"
                              />
                              <path
                                d={`M ${x} ${y+h-3} L ${x} ${y+h} L ${x+3} ${y+h}`}
                                fill="none"
                                stroke={obj.color}
                                strokeWidth="1.2"
                              />
                              <path
                                d={`M ${x+w-3} ${y+h} L ${x+w} ${y+h} L ${x+w} ${y+h-3}`}
                                fill="none"
                                stroke={obj.color}
                                strokeWidth="1.2"
                              />

                              {/* Human label badge overlay */}
                              <foreignObject
                                x={x}
                                y={y > 6 ? y - 6 : y + h + 1}
                                width="30"
                                height="6"
                              >
                                <div
                                  className="text-[3px] font-mono font-bold select-none text-white px-1 py-0.5 rounded leading-none flex items-center justify-between"
                                  style={{ backgroundColor: obj.color }}
                                >
                                  <span>{obj.id} : {obj.class.toUpperCase()}</span>
                                  <span>{Math.round(obj.confidence * 100)}%</span>
                                </div>
                              </foreignObject>

                              {/* Render suspicious warnings inside frame panel overlay */}
                              {obj.isRestrictedViolator && (
                                <g>
                                  <circle cx={cx} cy={y - 3} r="1.5" fill="#FF4D6D" className="animate-ping" />
                                  <text x={cx} y={y - 4} fill="#FF4D6D" fontSize="3" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                                    BREACH WARNING
                                  </text>
                                </g>
                              )}
                            </g>
                          );
                        })}
                      </svg>

                      {/* Top left Scanning Grid Crosshairs HUD */}
                      <div className="absolute top-4 left-4 font-mono text-[9px] text-[#00E5FF] opacity-60 flex flex-col space-y-1 pointer-events-none select-none z-10">
                        <span>LAT: 47.6062 N</span>
                        <span>LONG: 122.3321 W</span>
                        <span>SYS_RESONANCE: OK</span>
                      </div>

                      {/* Scanning visual crosshair overlays */}
                      <div className="absolute inset-x-0 top-1/2 h-[1px] bg-cyber-cyan/10 pointer-events-none" />
                      <div className="absolute inset-y-0 left-1/2 w-[1px] bg-cyber-cyan/10 pointer-events-none" />

                      {/* High speed visual radar sonar scanning sweeper line */}
                      {isStreaming && (
                        <>
                          <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-cyber-cyan to-transparent shadow-[0_0_12px_rgba(0,229,255,0.7)] animate-scan-line pointer-events-none z-30" />
                          <div className="absolute top-0 bottom-0 left-12 w-0.5 bg-gradient-to-b from-transparent via-cyber-green/20 to-transparent pointer-events-none z-10" />
                          <div className="absolute top-0 bottom-0 right-12 w-0.5 bg-gradient-to-b from-transparent via-cyber-green/20 to-transparent pointer-events-none z-10" />
                        </>
                      )}
                    </div>

                    {/* Geofence drawing control deck bar */}
                    <div className="border-t border-neutral-900 bg-neutral-950 p-3 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-neutral-200">
                      <div className="flex items-center space-x-2">
                        <MapPin size={14} className="text-cyber-green" />
                        <span className="font-bold">GEOFENCE CONFIGURATOR:</span>
                        <span className="text-neutral-400">
                          {activeCamera.restrictedZones.length > 0
                            ? `${activeCamera.restrictedZones.length} defined perimeter boundary`
                            : "No zones defined yet"}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {!isDrawingGeofence ? (
                          <>
                            <button
                              id="btn-draw-geofence"
                              onClick={() => {
                                setIsDrawingGeofence(true);
                                setNewGeofencePoints([]);
                              }}
                              className="cursor-pointer bg-cyber-cyan/10 hover:bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan px-3 py-1.5 rounded flex items-center space-x-1"
                            >
                              <Plus size={12} />
                              <span>DRAW CUSTOM GEOFENCE</span>
                            </button>
                            {activeCamera.restrictedZones.length > 0 && (
                              <button
                                onClick={clearZonesOnCamera}
                                className="cursor-pointer bg-red-950/20 hover:bg-red-950/40 border border-cyber-danger/30 text-cyber-danger px-3 py-1.5 rounded flex items-center space-x-1"
                              >
                                <Trash2 size={12} />
                                <span>RESET PERIMETERS</span>
                              </button>
                            )}
                          </>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <span className="text-[11px] text-cyber-warning animate-pulse">
                              Click on feed upper frame to plot polygon endpoints ({newGeofencePoints.length} points)
                            </span>
                            
                            {/* Color Selector */}
                            <select
                              value={activeZoneDrawingColor}
                              onChange={(e) => setActiveZoneDrawingColor(e.target.value)}
                              className="bg-neutral-900 border border-neutral-800 text-[11px] py-1 rounded focus:outline-none"
                            >
                              <option value="#FF4D6D">Crimson Mode</option>
                              <option value="#39FF14">Neon Green</option>
                              <option value="#FACC15">Cyber Yellow</option>
                              <option value="#00E5FF">Neon Cyan</option>
                            </select>

                            <button
                              onClick={saveGeofenceZone}
                              className="cursor-pointer bg-cyber-green text-black font-bold px-3 py-1 rounded"
                            >
                              SAVE
                            </button>
                            <button
                              onClick={() => {
                                setIsDrawingGeofence(false);
                                setNewGeofencePoints([]);
                              }}
                              className="cursor-pointer bg-neutral-800 text-neutral-300 px-3 py-1 rounded"
                            >
                              CANCEL
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                ) : (
                  /* Multi-camera 2x2 grid stream view mode */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cameras.map((cam) => {
                      const isActive = cam.id === activeCameraId;
                      // Generate simulated objects custom for this grid cell stream
                      const gridObjects = isStreaming ? createSimulatedObjects(cam.feedType, ticks, faceBlur) : [];
                      
                      return (
                        <div
                          key={cam.id}
                          onClick={() => setActiveCameraId(cam.id)}
                          className={`cursor-pointer bg-neutral-950 border rounded-lg overflow-hidden flex flex-col transition-all duration-300 ${
                            isActive ? "border-cyber-cyan shadow-[0_0_15px_rgba(0,229,255,0.15)]" : "border-neutral-900"
                          }`}
                        >
                          <div className="bg-neutral-900 px-3 py-1.5 flex items-center justify-between font-mono text-[9px]">
                            <span className="font-bold text-neutral-200">{cam.name.toUpperCase()}</span>
                            <span className={cam.status === "online" ? "text-cyber-green" : "text-neutral-500"}>
                              {cam.status.toUpperCase()}
                            </span>
                          </div>

                          <div className="relative aspect-video bg-[#030612] flex items-center justify-center">
                            <div className="cyber-grid absolute inset-0 opacity-10 pointer-events-none" />
                            
                            {/* SVG drawing content in matrix cell */}
                            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                              {cam.restrictedZones.map(zone => {
                                const pts = zone.points.map(p => `${p.x},${p.y}`).join(" ");
                                return (
                                  <polygon
                                    key={zone.id}
                                    points={pts}
                                    className="stroke-1 stroke-current text-white/5"
                                    style={{ stroke: zone.color, fillOpacity: 0.1 }}
                                  />
                                );
                              })}

                              {gridObjects.map(obj => {
                                const [x, y, w, h] = obj.bbox;
                                return (
                                  <g key={obj.id}>
                                    <rect
                                      x={x}
                                      y={y}
                                      width={w}
                                      height={h}
                                      fill="none"
                                      stroke={obj.color}
                                      strokeWidth="0.8"
                                    />
                                    <circle cx={x + w/2} cy={y + h/2} r="1" fill={obj.color} />
                                  </g>
                                );
                              })}
                            </svg>

                            <div className="absolute bottom-2 right-2 font-mono text-[8px] text-neutral-500 bg-black/80 px-1.5 py-0.5 rounded">
                              TOTAL TRACKS: {gridObjects.length}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Cognitive Snapshot Prompt Module Panel */}
                <div className="cyber-panel p-4 rounded-lg relative overflow-hidden">
                  <div className="flex items-center justify-between mb-3 border-b border-neutral-900 pb-2">
                    <div className="flex items-center space-x-2">
                      <Camera className="text-cyber-purple shrink-0" size={16} />
                      <span className="font-mono text-xs uppercase tracking-wider text-white font-bold">
                        AI COGNITIVE SNAPSHOT DIALOGUE
                      </span>
                    </div>
                    <span className="font-mono text-[9px] text-neutral-500">Continuous Sweep Analyzer</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                    <div className="md:col-span-1 border border-neutral-900 rounded p-1 bg-neutral-950 flex items-center justify-center min-h-[90px]">
                      {capturedThumbnail ? (
                        <img src={capturedThumbnail} className="max-w-full h-auto rounded border border-neutral-800" alt="Captured Frame Matrix" />
                      ) : (
                        <div className="text-center space-y-1 font-mono text-[9px] text-neutral-500 p-2">
                          <Eye size={16} className="mx-auto text-neutral-700" />
                          <span>No Frame Captured Yet</span>
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-3 font-mono text-xs space-y-1 bg-neutral-950/60 p-3 rounded border border-neutral-900 h-full flex flex-col justify-center">
                      {snapshotLoading ? (
                        <div className="space-y-1 animate-pulse">
                          <span className="text-cyber-purple">Infiltrating visual network arrays...</span>
                          <p className="text-[10px] text-neutral-500">Gemini-3.5 cognitive client is formulating description indices...</p>
                        </div>
                      ) : snapshotAnalysisResult ? (
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-[10px] font-bold text-neutral-400">THREAT INDEX INDICATOR:</span>
                            <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded font-bold ${
                              snapshotAnalysisResult.threatIndex === "CRITICAL" ? "bg-red-500/20 text-red-400" :
                              snapshotAnalysisResult.threatIndex === "ELEVATED" ? "bg-amber-500/20 text-amber-400" : "bg-green-500/20 text-green-400"
                            }`}>
                              {snapshotAnalysisResult.threatIndex}
                            </span>
                          </div>
                          
                          <p className="text-[11px] text-neutral-200">{snapshotAnalysisResult.cyberAnalysis}</p>
                          <div className="text-[10px] text-cyber-cyan">
                            <span className="text-neutral-500">COUNTER RECOMMENDED:</span> {snapshotAnalysisResult.suggestedResponse}
                          </div>
                        </div>
                      ) : (
                        <div>
                          <span className="text-neutral-400 text-[11px] block">Capture a real-time snapshot frame from the telemetry track array and transmit it to Gemini for visual analysis.</span>
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-1 shrink-0">
                      <button
                        id="btn-capture-snapshot"
                        onClick={captureAndAnalyzeSnapshot}
                        disabled={snapshotLoading}
                        className="cursor-pointer w-full bg-cyber-purple text-white font-bold h-full py-3 rounded hover:brightness-110 shadow-[0_0_15px_rgba(168,85,247,0.3)] transition font-mono text-xs flex flex-col items-center justify-center space-y-1"
                      >
                        <Scan size={16} />
                        <span>RUN COGNITIVE CHECK</span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* Col-span-1 Tracking Sidebar detailing camera selection, thresholds, and active coordinates */}
              <div className="lg:col-span-1 space-y-6 font-mono">
                
                {/* Active Cameras selector panels */}
                <div className="cyber-panel p-4 rounded-lg space-y-3">
                  <div className="text-xs uppercase tracking-wider text-neutral-300 font-bold flex items-center space-x-2">
                    <Grid size={14} className="text-cyber-cyan" />
                    <span>COGNITIVE SENSOR FEEDS</span>
                  </div>

                  <div className="space-y-2">
                    {cameras.map(cam => {
                      const isActive = cam.id === activeCameraId;
                      return (
                        <div
                          key={cam.id}
                          onClick={() => {
                            setActiveCameraId(cam.id);
                            setMultiGridMode(false);
                          }}
                          className={`cursor-pointer p-2.5 rounded border text-xs transition flex items-center justify-between ${
                            isActive
                              ? "bg-cyber-cyan/10 border-cyber-cyan text-white shadow-[0_0_8px_rgba(0,229,255,0.15)]"
                              : "bg-neutral-950 border-neutral-900 text-neutral-400 hover:border-neutral-800 hover:text-white"
                          }`}
                        >
                          <div className="space-y-0.5">
                            <span className="font-bold block text-[11px] text-white">{cam.name}</span>
                            <span className="text-[9px] text-neutral-500 block">{cam.resolution}</span>
                          </div>
                          
                          <div className="text-right">
                            <span className="h-1.5 w-1.5 rounded-full bg-cyber-green inline-block mr-1.5 animate-pulse" />
                            <span className="text-[9px] font-bold text-neutral-300">
                              {isStreaming ? (cam.feedType === "simulated-traffic" ? "AUTO" : "WEB") : "STOP"}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Operational Settings and Slider controllers */}
                <div className="cyber-panel p-4 rounded-lg space-y-4">
                  <div className="text-xs uppercase tracking-wider text-neutral-300 font-bold flex items-center space-x-2">
                    <Sliders size={14} className="text-cyber-purple" />
                    <span>DETECTOR CONFIG</span>
                  </div>

                  <div className="space-y-3 text-[11px]">
                    
                    {/* Switch Model Live Selector */}
                    <div>
                      <span className="text-neutral-500 block mb-1">VISION ARCHITECTURE:</span>
                      <select
                        id="select-vision-model"
                        value={activeModel}
                        onChange={(e) => setActiveModel(e.target.value as VisionModel)}
                        className="w-full bg-neutral-950 border border-neutral-800 text-white rounded px-2.5 py-1.5 focus:outline-none focus:border-cyber-cyan"
                      >
                        <option value="YOLOv11">YOLOv11 Nano Plus (Core)</option>
                        <option value="YOLOv10">YOLOv10 Deep-End (Low Latency)</option>
                        <option value="YOLOv9">YOLOv9 Programmable (Max Acc)</option>
                        <option value="YOLOv8">YOLOv8 Edge Matrix</option>
                        <option value="Faster R-CNN">Faster R-CNN Anchor</option>
                      </select>
                    </div>

                    {/* Switch Tracker Association Selector */}
                    <div>
                      <span className="text-neutral-500 block mb-1">ASSOCIATION TRACKER:</span>
                      <select
                        id="select-tracking-algo"
                        value={activeTracker}
                        onChange={(e) => setActiveTracker(e.target.value as TrackingAlgorithm)}
                        className="w-full bg-neutral-950 border border-neutral-800 text-white rounded px-2.5 py-1.5 focus:outline-none focus:border-cyber-purple"
                      >
                        <option value="Deep SORT">Deep SORT Hungarian Vectors</option>
                        <option value="SORT">SORT (Simple IoU Max)</option>
                        <option value="ByteTrack">ByteTrack Low-Conf Sweep</option>
                      </select>
                    </div>

                    {/* Alert Velocity Slider */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-neutral-500">VELOCITY EXTREMITY LIMIT:</span>
                        <span className="text-cyber-green font-bold">{speedThreshold} km/h</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="120"
                        value={speedThreshold}
                        onChange={(e) => setSpeedThreshold(Number(e.target.value))}
                        className="w-full accent-cyber-green bg-neutral-900 rounded-lg appearance-none h-1.5"
                      />
                    </div>

                  </div>
                </div>

                {/* Advanced Live Resource Telemetry Tracker */}
                <div className="cyber-panel p-4 rounded-lg space-y-3.5 bg-[#070b13]/80 border-t border-cyber-cyan">
                  <div className="text-xs uppercase tracking-wider text-neutral-300 font-bold flex items-center justify-between">
                    <span className="flex items-center space-x-2">
                      <Cpu size={14} className="text-cyber-cyan animate-pulse" />
                      <span>LIVE TELEMETRY NODE</span>
                    </span>
                    <span className="text-[8px] px-2 py-0.5 rounded bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan animate-pulse">EDGE COMPUTING</span>
                  </div>

                  <div className="space-y-2.5 text-[10px]">
                    {/* CPU metric block */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-neutral-500 uppercase">Host CPU Workload:</span>
                        <span className="text-white font-bold">{systemMetricsCPU}%</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-1 rounded overflow-hidden">
                        <div className="bg-cyber-cyan h-full transition-all duration-300" style={{ width: `${systemMetricsCPU}%` }} />
                      </div>
                    </div>

                    {/* GPU metric block */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-neutral-500 uppercase">VRAM AI Tensor Core:</span>
                        <span className="text-white font-bold">{systemMetricsGPU}%</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-1 rounded overflow-hidden">
                        <div className="bg-cyber-purple h-full transition-all duration-300" style={{ width: `${systemMetricsGPU}%` }} />
                      </div>
                    </div>

                    {/* RAM metric block */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-neutral-500 uppercase">Heap Allocation:</span>
                        <span className="text-white font-bold">{systemMetricsRAM}%</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-1 rounded overflow-hidden">
                        <div className="bg-cyber-green h-full transition-all duration-300" style={{ width: `${systemMetricsRAM}%` }} />
                      </div>
                    </div>

                    {/* Network metric block */}
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-neutral-500 uppercase">Surveillance Ingress:</span>
                        <span className="text-white font-bold">{systemMetricsNetwork} MB/s</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-1 rounded overflow-hidden">
                        <div className="bg-cyber-warning h-full transition-all duration-300" style={{ width: `${(systemMetricsNetwork / 150) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Real-time Objects classification sidebar tracking logs */}
                <div className="cyber-panel p-4 rounded-lg space-y-3">
                  <div className="text-xs uppercase tracking-wider text-neutral-300 font-bold flex justify-between items-center">
                    <span className="flex items-center space-x-2">
                      <Database size={14} className="text-cyber-green" />
                      <span>SIGNATURE STREAM</span>
                    </span>
                    <span className="text-[10px] text-cyber-green">{liveTrackedObjects.length} active</span>
                  </div>

                  <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                    {liveTrackedObjects.length === 0 ? (
                      <div className="text-neutral-500 text-[10px] italic py-2 text-center">
                        Streaming matrix signature is non-active or paused.
                      </div>
                    ) : (
                      liveTrackedObjects.map(obj => (
                        <div
                          key={obj.id}
                          className="bg-neutral-950/60 p-2 rounded border border-neutral-900 text-[10px] flex items-center justify-between"
                        >
                          <div className="space-y-0.5">
                            <div className="flex items-center space-x-1.5">
                              <span className="font-bold text-white uppercase">{obj.class}</span>
                              <span className="text-neutral-500">#{obj.id}</span>
                            </div>
                            <span className="text-neutral-400 block p-0.5 rounded text-[8px]" style={{ color: obj.color }}>
                              CONFIDENCE Index: {Math.round(obj.confidence*100)}%
                            </span>
                          </div>

                          <div className="text-right">
                            {obj.speed !== undefined && (
                              <span className="text-cyber-green block font-bold">{obj.speed} km/h</span>
                            )}
                            {obj.direction && (
                              <span className="text-neutral-500 text-[8px] block">{obj.direction} bound</span>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>

            </div>

            {/* Active System alert stream section drawer */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 font-mono">
              <div className="lg:col-span-4 cyber-panel p-4 rounded-lg space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-neutral-900 pb-2">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="text-cyber-danger text-opacity-80 animate-pulse animate-bounce" size={16} />
                    <span className="font-bold text-xs uppercase text-neutral-100 font-display">SURVEILLANCE ANOMALY TRIGGERS FLUX (ALERTS RECOGNITION)</span>
                    <span className="bg-red-500/20 text-red-400 text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                      {unacknowledgedCount} UNACKNOWLEDGED
                    </span>
                  </div>
                  <button
                    onClick={acknowledgeAllAlerts}
                    className="cursor-pointer text-[10px] text-cyber-cyan hover:underline mt-2 sm:mt-0"
                  >
                    DISMISS ALL TELEMETRY ALERTS
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 overflow-x-auto max-h-[300px]">
                  {alerts.map(alt => (
                    <div
                      key={alt.id}
                      className={`p-3 rounded border transition-all duration-300 relative overflow-hidden ${
                        alt.acknowledged
                          ? "bg-neutral-950/40 border-neutral-900 opacity-60"
                          : alt.severity === "critical"
                          ? "bg-red-950/25 border-red-500/30 text-white shadow-[0_0_12px_rgba(239,68,68,0.08)]"
                          : "bg-amber-950/20 border-amber-500/20 text-neutral-200"
                      }`}
                    >
                      {/* Left color glow visual bar wrapper */}
                      <div className={`absolute top-0 bottom-0 left-0 w-[3px] ${
                        alt.severity === "critical" ? "bg-red-500" : alt.severity === "high" ? "bg-amber-400" : "bg-neutral-500"
                      }`} />

                      <div className="flex items-center justify-between mb-1 text-[9px]">
                        <div className="flex items-center space-x-1.5">
                          {/* Cinematic Animated Threat Icon */}
                          <motion.div
                            initial={{ x: -12, opacity: 0, scale: 0.7 }}
                            animate={{ 
                              x: 0, 
                              opacity: 1, 
                              scale: [1, 1.25, 1],
                            }}
                            transition={{
                              x: { duration: 0.5, ease: "backOut" },
                              opacity: { duration: 0.4, ease: "easeOut" },
                              scale: {
                                repeat: Infinity,
                                repeatType: "reverse",
                                duration: 1.8,
                                ease: "easeInOut"
                              }
                            }}
                            className={`shrink-0 relative flex items-center justify-center ${
                              alt.severity === "critical" ? "text-red-500" : "text-amber-500"
                            }`}
                          >
                            {/* Ambient Glow Pulse Layer */}
                            <motion.span
                              animate={{
                                scale: [1, 1.6, 1],
                                opacity: [0.3, 0.8, 0.3],
                              }}
                              transition={{
                                repeat: Infinity,
                                duration: 1.8,
                                ease: "easeInOut",
                              }}
                              className={`absolute inset-0 rounded-full blur-[3px] ${
                                alt.severity === "critical" ? "bg-red-500/40" : "bg-amber-500/30"
                              }`}
                            />
                            {alt.severity === "critical" ? (
                              <AlertOctagon size={11} className="relative z-10 drop-shadow-[0_0_5px_rgba(239,68,68,0.9)]" />
                            ) : (
                              <AlertTriangle size={11} className="relative z-10 drop-shadow-[0_0_5px_rgba(245,158,11,0.9)]" />
                            )}
                          </motion.div>

                          <span className={`uppercase font-bold ${
                            alt.severity === "critical" ? "text-red-400" : "text-amber-400"
                          }`}>
                            [{alt.severity.toUpperCase()}]
                          </span>
                          <span className="text-neutral-500">{alt.timestamp}</span>
                        </div>
                        <span className="text-neutral-400">{alt.camera}</span>
                      </div>

                      <p className="text-[11px] text-neutral-200 leading-tight mb-2 pl-1.5 border-l border-neutral-900">
                        {alt.message}
                      </p>

                      <div className="flex items-center justify-between pl-1.5">
                        <span className="bg-neutral-900 border border-neutral-800 text-[8px] text-neutral-400 px-1.5 py-0.5 rounded">
                          CLASS: {alt.objectClass.toUpperCase()} {alt.objectId ? `| ID: #${alt.objectId}` : ""}
                        </span>

                        {!alt.acknowledged && (
                          <button
                            onClick={() => acknowledgeAlert(alt.id)}
                            className="cursor-pointer bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[9px] text-cyber-cyan px-2 py-0.5 rounded"
                          >
                            ACKNOWLEDGE
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

          </div>
        )}

        {/* ==================== 3. ADVANCED ANALYTICS & OCCUPANCY HEATMAP ==================== */}
        {activeTab === "analytics" && (
          <div className="space-y-6 animate-fade-in font-mono">
            
            {/* Visual Header Banner */}
            <div className="cyber-panel p-6 rounded-lg relative overflow-hidden">
              <div className="isometric-dot-grid absolute inset-0 opacity-20 pointer-events-none" />
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
                <div className="space-y-1">
                  <span className="text-cyber-green text-xs tracking-wider uppercase block font-bold">Core Analytics Module</span>
                  <h1 className="font-display font-bold text-2xl uppercase text-white">Spatial Intelligence Matrix</h1>
                  <p className="text-xs text-neutral-400 max-w-xl">
                    Occupancy densities, crowd concentration indices, loitering logs, classification stats compiled via edge sensors.
                  </p>
                </div>

                <div className="flex items-center bg-neutral-950 px-4 py-2 rounded border border-neutral-900 text-xs">
                  <div>
                    <span className="text-neutral-400 block text-[9px]">GEOFENCE TRIGGER COUNTS:</span>
                    <span className="text-cyber-danger text-lg font-bold">{alerts.filter(a => a.type === "intrusion").length} Intrusions</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Occupancy Heatmap Visualizer Grid Overlay */}
              <div className="lg:col-span-2 cyber-panel p-4 rounded-lg space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
                  <div className="flex items-center space-x-2">
                    <Layers size={14} className="text-cyber-cyan" />
                    <span className="text-xs uppercase font-bold text-white">SPATIAL OCCUPANCY HEATMAP GRID</span>
                  </div>
                  <span className="text-[9px] text-neutral-500">Density weight model: Active</span>
                </div>

                <div className="relative aspect-video rounded-lg overflow-hidden border border-neutral-900 bg-[#040715]">
                  <div className="cyber-grid absolute inset-0 opacity-15" />
                  
                  {/* Generate Occupancy cells based on simulation ticks (simulates active coordinates focus) */}
                  <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 p-2 gap-1 select-none">
                    {Array.from({ length: 48 }).map((_, index) => {
                      const row = Math.floor(index / 8);
                      const col = index % 8;
                      
                      // Calculate mock spatial occupancy weights based on active simulated coordinate trajectories
                      let heatWeight = 0.05 + 0.1 * Math.abs(Math.sin(ticks * 0.01 + col * 1.5 + row * 0.9));
                      
                      // Inject hot spot on alpha cameras vault boundary (Left center col 1-3, row 2-4)
                      if (activeCamera.feedType === "simulated-restricted") {
                        if (col >= 1 && col <= 3 && row >= 2 && row <= 4) {
                          heatWeight += 0.45 + 0.2 * Math.sin(ticks * 0.06);
                        }
                      } else {
                        // Traffic lane hotspots (middle columns)
                        if (col >= 4 && col <= 5) {
                          heatWeight += 0.55 + 0.15 * Math.cos(ticks * 0.04);
                        }
                      }

                      // Clamp heat Weight
                      const wVal = Math.min(0.95, Math.max(0.01, heatWeight));
                      
                      // Color spectrum representation: Purple (low density) -> Blue -> Teal -> Green -> Yellow -> Orange/Red (high density)
                      let colorStyle = "rgba(124, 58, 237, 0.04)"; // default
                      if (wVal > 0.75) {
                        colorStyle = "rgba(239, 68, 68, 0.75)"; // Critical Red hot spots
                      } else if (wVal > 0.5) {
                        colorStyle = "rgba(249, 115, 22, 0.55)"; // Alert Orange
                      } else if (wVal > 0.35) {
                        colorStyle = "rgba(57, 255, 20, 0.35)"; // Active Green
                      } else if (wVal > 0.2) {
                        colorStyle = "rgba(6, 182, 212, 0.22)"; // Cyan density
                      }

                      return (
                        <div
                          key={index}
                          className="rounded flex items-center justify-center transition-all duration-500 border border-neutral-900/40 relative group"
                          style={{ backgroundColor: colorStyle }}
                        >
                          <span className="hidden group-hover:block text-[8px] text-white font-mono bg-black/80 px-1 rounded pointer-events-none z-10">
                            {Math.round(wVal * 100)}%
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Left bottom hud legend indicators */}
                  <div className="absolute bottom-2 left-2 flex items-center space-x-3 text-[9px] text-neutral-400 bg-neutral-950/80 px-2 py-1 rounded border border-neutral-900">
                    <span>LEGEND SPECTRUMS:</span>
                    <div className="flex items-center space-x-1">
                      <div className="w-2.5 h-2.5 rounded bg-red-500/80" />
                      <span>HOT</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2.5 h-2.5 rounded bg-orange-500/50" />
                      <span>HEAVY</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2.5 h-2.5 rounded bg-green-500/40" />
                      <span>DENSE</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2.5 h-2.5 rounded bg-cyan-500/20" />
                      <span>STABLE</span>
                    </div>
                  </div>

                  {/* Right bottom information description text */}
                  <div className="absolute bottom-2 right-2 text-[8px] text-cyber-cyan bg-black/80 px-2 py-1 rounded">
                    SWEEP GRID MATCH: {activeCamera.name}
                  </div>
                </div>

                <p className="text-[10px] text-neutral-400">
                  Heatmap outlines regions with prolonged loitering activity metrics. Dynamic calculations compile frame pixel coordinate intersections with defined polygonal grids to avoid tech overlay anomalies.
                </p>
              </div>

              {/* Entity Categorization Stats Sidebar panel */}
              <div className="cyber-panel p-4 rounded-lg space-y-4">
                <div className="flex items-center space-x-2 border-b border-neutral-900 pb-2">
                  <Database size={14} className="text-cyber-green" />
                  <span className="text-xs uppercase font-bold text-white">Edge Sensor Classifications</span>
                </div>

                <div className="space-y-4 text-xs">
                  
                  {/* Entity counters representation bars using SVG grids */}
                  {[
                    { label: "HUMAN SIGNATURES", key: "person", count: classificationCounts.person, color: "var(--color-cyber-cyan)", max: 6 },
                    { label: "PASSENGER VEHICLES", key: "car", count: classificationCounts.car, color: "var(--color-cyber-green)", max: 5 },
                    { label: "LOGISTIC TRUCKS", key: "truck", count: classificationCounts.truck, color: "var(--color-cyber-purple)", max: 4 },
                    { label: "MOTOR MOTORCYCLES", key: "motorcycle", count: classificationCounts.motorcycle, color: "var(--color-cyber-glow)", max: 3 },
                    { label: "PERSONAL BACKPACKS", key: "backpack", count: classificationCounts.backpack, color: "var(--color-cyber-warning)", max: 2 }
                  ].map((elem, idx) => {
                    const pctWidth = Math.min(100, Math.max(5, (elem.count / elem.max) * 100));
                    return (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-neutral-300 font-bold">{elem.label}</span>
                          <span className="font-mono text-white bg-neutral-950 px-1.5 py-0.5 rounded border border-neutral-900">
                            {isStreaming ? elem.count : 0} nodes
                          </span>
                        </div>
                        <div className="w-full bg-neutral-950 h-2.5 rounded border border-neutral-900 overflow-hidden relative">
                          <div
                            className="h-full rounded-r transition-all duration-1000"
                            style={{ width: `${isStreaming ? pctWidth : 0}%`, backgroundColor: elem.color }}
                          />
                        </div>
                      </div>
                    );
                  })}

                  {/* Simulated Safety Threat Radar summary */}
                  <div className="bg-neutral-950/60 p-3 rounded border border-neutral-900 space-y-2 text-[11px]">
                    <span className="text-neutral-400 block font-bold">INTELLIGENCE FLOW ESTIMATIONS</span>
                    <div className="grid grid-cols-2 gap-2 text-center text-neutral-300">
                      <div className="bg-neutral-950 p-2 rounded">
                        <span className="text-[10px] text-neutral-500 block">FLOW RATE</span>
                        <span className="text-cyber-cyan font-bold text-sm">24 obj/min</span>
                      </div>
                      <div className="bg-neutral-950 p-2 rounded">
                        <span className="text-[10px] text-neutral-500 block">LOITER DENSITY</span>
                        <span className="text-cyber-green font-bold text-sm">1.8 index</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Occupancy Trend line SVG chart */}
            <div className="cyber-panel p-4 rounded-lg space-y-3">
              <div className="flex items-center space-x-2 border-b border-neutral-900 pb-2 text-xs font-bold">
                <TrendingUp size={14} className="text-cyber-purple" />
                <span className="uppercase text-white">Chronicle Temporal Occupancy Trends</span>
              </div>

              {/* React SVG Custom Trend Line rendering to maintain 60FPS */}
              <div className="relative h-44 w-full">
                <svg className="h-full w-full" viewBox="0 0 1000 150" preserveAspectRatio="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="1000" y2="20" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  <line x1="0" y1="70" x2="1000" y2="70" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  <line x1="0" y1="120" x2="1000" y2="120" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

                  {/* Render simulated graph pathways */}
                  {simulatedTrendLinePoints.length > 1 && (
                    <g>
                      {/* Connection Splines fill pathway */}
                      <path
                        d={`M 0 150 
                            ${simulatedTrendLinePoints.map((pt, idx) => {
                              const x = (idx / (simulatedTrendLinePoints.length - 1)) * 1000;
                              const y = 140 - (pt.count / 50) * 110;
                              return `L ${x} ${y}`;
                            }).join(" ")} L 1000 150 Z`}
                        fill="url(#trend-gradient-fill)"
                        stroke="none"
                      />

                      {/* Main outline path stroke */}
                      <path
                        d={simulatedTrendLinePoints.map((pt, idx) => {
                          const x = (idx / (simulatedTrendLinePoints.length - 1)) * 1000;
                          const y = 140 - (pt.count / 50) * 110;
                          return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
                        }).join(" ")}
                        fill="none"
                        stroke="#A855F7"
                        strokeWidth="2"
                      />

                      {/* Spark dots coordinates pointers overlay */}
                      {simulatedTrendLinePoints.map((pt, idx) => {
                        const x = (idx / (simulatedTrendLinePoints.length - 1)) * 1000;
                        const y = 140 - (pt.count / 50) * 110;
                        return (
                          <g key={idx}>
                            <circle cx={x} cy={y} r="3" fill="#00E5FF" />
                            <circle cx={x} cy={y} r="6" fill="#00E5FF" className="animate-ping" fillOpacity="0.4" />
                          </g>
                        );
                      })}
                    </g>
                  )}

                  {/* Gradient shaders definition */}
                  <defs>
                    <linearGradient id="trend-gradient-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(168, 85, 247, 0.25)" />
                      <stop offset="100%" stopColor="rgba(5, 8, 22, 0)" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* X Axis label elements */}
                <div className="absolute inset-x-0 bottom-0 flex justify-between px-2 font-mono text-[9px] text-neutral-500 select-none">
                  {simulatedTrendLinePoints.map((pt, idx) => (
                    <span key={idx}>{pt.label}</span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ==================== 4. COGNITIVE REGISTRY SEARCH ==================== */}
        {activeTab === "search" && (
          <div className="space-y-6 animate-fade-in font-mono text-sm">
            
            {/* Header info panel */}
            <div className="cyber-panel p-5 rounded-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="space-y-1 max-w-xl">
                <span className="text-cyber-green text-xs tracking-wider uppercase block font-bold">Smart AI registry lookup</span>
                <h1 className="font-display font-medium text-xl uppercase text-white">OrionVisionX Log Search Index</h1>
                <p className="text-xs text-neutral-400">
                  Perform secure vector query sweeps across active surveillance database indices. Enter text requests like "truck under restricted lane" or "person with loitering warning" to get matched indices with rationale commentary.
                </p>
              </div>

              <div className="flex items-center space-x-1">
                <Sparkles size={14} className="text-cyber-cyan" />
                <span className="text-[10px] text-neutral-400 uppercase">Vector Cognitive Grid: Enabled</span>
              </div>
            </div>

            {/* Input Search Deck */}
            <form onSubmit={triggerSmartSearch} className="flex gap-2 bg-neutral-950 p-2 rounded-lg border border-neutral-950">
              <div className="relative flex-grow">
                <Search size={16} className="absolute left-3 top-3.5 text-neutral-500" />
                <input
                  type="text"
                  placeholder="Enter custom visual registry criteria query (e.g. 'high speed vehicle access' or 'anomalies')..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-900 rounded-md py-3 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-cyber-cyan transition font-mono"
                />
              </div>

              <button
                type="submit"
                id="search-btn-trigger"
                disabled={searchLoading}
                className="cursor-pointer bg-gradient-to-r from-cyber-cyan to-cyber-violet hover:brightness-110 text-black font-bold px-6 py-3 rounded-md transition font-mono uppercase text-xs flex items-center space-x-2"
              >
                {searchLoading ? (
                  <RefreshCw size={14} className="animate-spin text-black" />
                ) : (
                  <Sliders size={14} className="text-black" />
                )}
                <span>QUERY SYSTEM MAP</span>
              </button>
            </form>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left search results catalog panel */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-1">
                  <span className="text-xs uppercase font-bold text-neutral-200">Matching Surveillance Records</span>
                  <span className="text-[10px] text-neutral-500">Matches found: {searchResults.length}</span>
                </div>

                {searchResults.length === 0 ? (
                  <div className="bg-neutral-950/60 rounded-xl border border-neutral-900 p-8 text-center text-neutral-500 text-xs italic space-y-2">
                    <Database size={24} className="mx-auto text-neutral-700 animate-pulse" />
                    <p>Enter search string and trigger database map search vectors above.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {searchResults.map(res => (
                      <div
                        key={res.id}
                        className="bg-neutral-950 p-4 rounded-lg border border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-cyber-purple transition-all duration-300"
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="bg-cyber-purple/20 text-cyber-purple border border-cyber-purple/30 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase">
                              {res.id}
                            </span>
                            <span className="font-bold text-white text-xs uppercase">{res.type} DETECTED</span>
                            <span className="text-neutral-500 text-[10px]">{res.time}</span>
                          </div>

                          <p className="text-neutral-300 text-[11px] leading-snug">
                            <span className="text-neutral-500">Activity flag:</span> {res.activity}
                          </p>

                          <div className="text-[10px] text-neutral-400 flex items-center gap-2">
                            <span>Camera node: <strong className="text-cyber-green">{res.camera}</strong></span>
                            <span>•</span>
                            <span>Area: <strong className="text-cyber-cyan">{res.location}</strong></span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-[10px] text-neutral-500 block">INFERENCE MATCH</span>
                          <span className="text-cyber-green text-sm font-bold block">{Math.round(res.confidence * 100)}%</span>
                          {res.speed !== undefined && (
                            <span className="text-neutral-400 text-[9px] block">Velocity index: {res.speed} km/h</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right cognitive rationale descriptor */}
              <div className="lg:col-span-1 cyber-panel p-4 rounded-lg space-y-4">
                <div className="flex items-center space-x-2 border-b border-neutral-900 pb-2">
                  <Cpu size={14} className="text-cyber-purple animate-pulse" />
                  <span className="text-xs uppercase font-bold text-white">AI COGNITIVE DISCOURSE</span>
                </div>

                {searchLoading ? (
                  <div className="space-y-2 animate-pulse text-xs">
                    <div className="h-3 bg-neutral-900 rounded w-3/4" />
                    <div className="h-3 bg-neutral-900 rounded" />
                    <div className="h-3 bg-neutral-900 rounded w-5/6" />
                  </div>
                ) : searchRationale ? (
                  <div className="space-y-3 text-xs leading-relaxed text-neutral-300">
                    <p className="p-3 bg-neutral-950 border border-neutral-900 rounded text-[11px] text-cyan-400 font-bold">
                      SYSTEM EXPLANATION KEY MATRIX:
                    </p>
                    <p>{searchRationale}</p>
                    <div className="text-[10px] text-neutral-500 border-t border-neutral-900 pt-2">
                      Report generated dynamically matching telemetry guidelines.
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-neutral-500 italic py-4 text-center">
                    Awaiting computational search logs querying confirmation to construct deep learning rationale context.
                  </p>
                )}
              </div>

            </div>

          </div>
        )}

        {/* ==================== 5. REPORTS GENERATOR CENTER ==================== */}
        {activeTab === "reports" && (
          <div className="space-y-6 animate-fade-in font-mono text-sm">
            
            <div className="cyber-panel p-5 rounded-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-cyber-purple text-xs tracking-wider uppercase block font-bold">Telemetry Archive compilation</span>
                <h1 className="font-display font-medium text-xl uppercase text-white">Surveillance Intel Report formulated</h1>
                <p className="text-xs text-neutral-400">
                  Consolidate metrics including boundary intrusions count and classification averages to construct standard PDF intelligence sheets.
                </p>
              </div>

              <button
                id="btn-compiler-compile"
                onClick={triggerGenerateReport}
                disabled={reportLoading}
                className="cursor-pointer bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-green hover:brightness-110 text-white font-bold px-6 py-3 rounded-md transition uppercase text-xs flex items-center space-x-2"
              >
                {reportLoading ? (
                  <RefreshCw size={14} className="animate-spin text-white" />
                ) : (
                  <FileSpreadsheet size={14} className="text-white" />
                )}
                <span>COMPILE NEW MASTER REPORT</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Formulated Report Display Sheet panel */}
              <div className="lg:col-span-2 cyber-panel p-6 rounded-lg space-y-6 relative overflow-hidden">
                {/* Decorative secure layout outline bar */}
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-cyber-green" />

                {generatedReport ? (
                  <div className="space-y-6 text-xs text-neutral-300">
                    
                    {/* Official Document Header */}
                    <div className="border-b border-neutral-800 pb-4 flex flex-col sm:flex-row justify-between gap-3 text-[10px] text-neutral-400">
                      <div>
                        <span className="font-bold text-white text-sm block tracking-widest font-display">
                          {generatedReport.title}
                        </span>
                        <span>DOCUMENT CLASSIFICATION: SECURE SECURITY LOGS</span>
                      </div>
                      <div className="sm:text-right font-mono">
                        <span>TIMESTAMP SEC: {generatedReport.timestamp}</span>
                        <span className="block">INTELLIGENCE ID: {generatedReport.id}</span>
                      </div>
                    </div>

                    {/* Quick Core Metrics metrics layout */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="bg-neutral-950 p-2.5 rounded border border-neutral-900 text-center">
                        <span className="text-[9px] text-neutral-500 block">TOTAL DETECTS</span>
                        <span className="text-cyber-cyan text-sm font-bold">{generatedReport.stats.totalObjects}</span>
                      </div>
                      <div className="bg-neutral-950 p-2.5 rounded border border-neutral-900 text-center">
                        <span className="text-[9px] text-neutral-500 block">HUMAN PROFILES</span>
                        <span className="text-cyber-green text-sm font-bold">{generatedReport.stats.peopleCount}</span>
                      </div>
                      <div className="bg-neutral-950 p-2.5 rounded border border-neutral-900 text-center">
                        <span className="text-[9px] text-neutral-500 block">VEHICLE ENTITIES</span>
                        <span className="text-cyber-purple text-sm font-bold">{generatedReport.stats.vehicleCount}</span>
                      </div>
                      <div className="bg-neutral-950 p-2.5 rounded border border-neutral-900 text-center">
                        <span className="text-[9px] text-neutral-500 block">ZONE GEOFENCE BARS</span>
                        <span className="text-cyber-danger text-sm font-bold">{generatedReport.stats.restrictedViolations}</span>
                      </div>
                    </div>

                    {/* Executive Summary paragraph block */}
                    <div className="space-y-2">
                      <span className="text-neutral-400 font-bold block uppercase border-b border-neutral-900 pb-1">Executive summary:</span>
                      <p className="leading-relaxed text-[11px] p-3 bg-neutral-950 rounded border border-neutral-900 font-mono text-neutral-200">
                        {generatedReport.summary}
                      </p>
                    </div>

                    {/* Hardware neural system parameters configuration details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[10px] text-neutral-400">
                      <div className="space-y-1">
                        <span className="bold block text-white uppercase">Neural Parameter Matrix Weights</span>
                        <span>Convolution Framework: {generatedReport.modelUsed} Tensor Node</span>
                        <span>Target Estimators: {generatedReport.trackerUsed} filtering model</span>
                      </div>
                      <div className="space-y-1">
                        <span className="bold block text-white uppercase">Operational Safety Audits</span>
                        <span>Overall average assurance confidence: {generatedReport.stats.averageConfidence}</span>
                        <span>Boundary line crossing anomalies: OK</span>
                      </div>
                    </div>

                    {/* Download buttons bar */}
                    <div className="border-t border-neutral-800 pt-4 flex justify-between items-center">
                      <div className="flex items-center space-x-2 text-[9px] text-neutral-500">
                        <Shield size={11} className="text-cyber-green animate-pulse" />
                        <span>INTEGRITY SECURE HASH: c8ca-9912-7bb1-a8df-fdf2</span>
                      </div>

                      <button
                        id="btn-report-download"
                        onClick={() => {
                          const element = document.createElement("a");
                          const file = new Blob([JSON.stringify(generatedReport, null, 2)], {type: 'text/plain'});
                          element.href = URL.createObjectURL(file);
                          element.download = `surveillance_report_${generatedReport.id}.txt`;
                          document.body.appendChild(element);
                          element.click();
                          document.body.removeChild(element);
                        }}
                        className="cursor-pointer bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 text-white px-3 py-1.5 rounded flex items-center space-x-1"
                      >
                        <Download size={12} className="text-cyber-cyan" />
                        <span>DOWNLOAD SOURCE FILE</span>
                      </button>
                    </div>

                  </div>
                ) : (
                  <div className="py-20 text-center text-neutral-500 text-xs italic space-y-2">
                    <FileText size={44} className="mx-auto text-neutral-700 animate-pulse" />
                    <p>No active report compiled in current session telemetry bounds.</p>
                    <p className="text-[10px] text-neutral-600">Click compile new master report above to formulation documents.</p>
                  </div>
                )}
              </div>

              {/* Right archived reports ledger list */}
              <div className="cyber-panel p-4 rounded-lg space-y-4">
                <div className="flex items-center space-x-2 border-b border-neutral-900 pb-2">
                  <Database size={14} className="text-cyber-green" />
                  <span className="text-xs uppercase font-bold text-white">Archived Report Ledger</span>
                </div>

                <div className="space-y-2 max-h-[350px] overflow-y-auto">
                  {reportsVault.length === 0 ? (
                    <div className="text-center text-neutral-600 text-[11px] py-4 italic">
                      Ledger vault empty.
                    </div>
                  ) : (
                    reportsVault.map(rpt => (
                      <div
                        key={rpt.id}
                        onClick={() => setGeneratedReport(rpt)}
                        className={`cursor-pointer p-3 rounded text-xs transition border ${
                          generatedReport?.id === rpt.id
                            ? "bg-cyber-cyan/10 border-cyber-cyan"
                            : "bg-neutral-950 border-neutral-900 text-neutral-400 hover:border-neutral-800 hover:text-white"
                        }`}
                      >
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-bold text-white uppercase text-[11px]">{rpt.id}</span>
                          <span className="text-[8px] text-neutral-500">{rpt.timestamp.split(" ")[0]}</span>
                        </div>
                        <p className="text-[10px] text-neutral-300 truncate">{rpt.title}</p>
                        <span className="text-[9px] text-cyber-cyan block mt-1">Intrusions flagged: {rpt.stats.restrictedViolations}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* ==================== 6. REAL-TIME MONETIZATION DASHBOARD ==================== */}
        {activeTab === "monetization" && (
          <div className="space-y-6 animate-fade-in text-white font-mono">
            {/* Header section */}
            <div className="cyber-panel p-5 rounded-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4 border-l-2 border-cyber-green bg-[#050816]/90">
              <div className="space-y-1">
                <span className="text-cyber-green text-xs tracking-wider uppercase block font-bold">BUSINESS VALUE ENGINE</span>
                <h1 className="font-display font-medium text-xl uppercase text-white">REVENUE & MONETIZATION TERMINAL</h1>
                <p className="text-xs text-neutral-400">
                  Track real-time SaaS platform revenue streams, API query depletion, subscription growth, and active server tracking units.
                </p>
              </div>

              <div className="flex items-center space-x-1.5 bg-neutral-950 px-3 py-1.5 rounded border border-neutral-900 text-xs">
                <span className="h-2 w-2 rounded-full bg-cyber-green animate-ping" />
                <span className="text-neutral-400">LEDGER STATE: SYNCED</span>
              </div>
            </div>

            {/* Live Metrics Grid counters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              {/* Daily Revenue Card */}
              <div className="cyber-panel p-4 rounded-lg bg-[#0A1024]/80 space-y-2 border-t border-cyber-cyan">
                <span className="text-neutral-400 text-[10px] uppercase font-bold block">Live Earnings (Total)</span>
                <div className="flex items-baseline space-x-1">
                  <span className="text-xs text-cyber-cyan font-bold">$</span>
                  <span className="text-2xl font-bold font-display text-white">
                    {monetizationRevenueCounter.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="text-[10px] text-neutral-500 flex justify-between">
                  <span>Inference cost proxy:</span>
                  <span className="text-cyber-cyan font-bold">+$0.002 / frame</span>
                </div>
                <div className="w-full bg-neutral-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-cyber-cyan/30 h-full rounded-full animate-pulse" style={{ width: "68%" }} />
                </div>
              </div>

              {/* Monthly Estimated Earnings */}
              <div className="cyber-panel p-4 rounded-lg bg-[#0A1024]/80 space-y-2 border-t border-cyber-purple">
                <span className="text-neutral-400 text-[10px] uppercase font-bold block">Projected Monthly Revenue</span>
                <div className="flex items-baseline space-x-1">
                  <span className="text-xs text-cyber-purple font-bold">$</span>
                  <span className="text-2xl font-bold font-display text-white">124,942.80</span>
                </div>
                <div className="text-[10px] text-neutral-500 flex justify-between">
                  <span>Subscription MRR:</span>
                  <span className="text-cyber-purple font-bold">+$8.4k / day</span>
                </div>
                <div className="w-full bg-neutral-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-cyber-purple/30 h-full rounded-full animate-pulse" style={{ width: "85%" }} />
                </div>
              </div>

              {/* Active Users Sessions */}
              <div className="cyber-panel p-4 rounded-lg bg-[#0A1024]/80 space-y-2 border-t border-cyber-green">
                <span className="text-neutral-400 text-[10px] uppercase font-bold block">Active Users Sessions</span>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-bold font-display text-white">{monetizationActiveSessions}</span>
                  <span className="text-[10px] text-neutral-500 ml-1">concurrent</span>
                </div>
                <div className="text-[10px] text-neutral-500 flex justify-between">
                  <span>Conversion rate:</span>
                  <span className="text-cyber-green font-bold">4.2% Premium</span>
                </div>
                <div className="w-full bg-neutral-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-cyber-green/30 h-full rounded-full animate-pulse" style={{ width: "42%" }} />
                </div>
              </div>

              {/* Frame counter */}
              <div className="cyber-panel p-4 rounded-lg bg-[#0A1024]/80 space-y-2 border-t border-cyber-warning">
                <span className="text-neutral-400 text-[10px] uppercase font-bold block">Processed Neural Frames</span>
                <div className="flex items-baseline space-x-1">
                  <span className="text-2xl font-bold font-display text-cyber-warning">
                    {monetizationFrameCounter.toLocaleString()}
                  </span>
                </div>
                <div className="text-[10px] text-neutral-500 flex justify-between">
                  <span>Inference mode:</span>
                  <span className="text-cyber-warning font-bold uppercase">{aiMode} AI</span>
                </div>
                <div className="w-full bg-neutral-900 h-1 rounded-full overflow-hidden">
                  <div className="bg-cyber-warning/30 h-full rounded-full animate-pulse" style={{ width: "91%" }} />
                </div>
              </div>

            </div>

            {/* Live Visual Analytics Chart, Metrics Breakdowns, and Customer Tiers */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left visual chart of revenue performance */}
              <div className="lg:col-span-2 cyber-panel p-5 rounded-lg space-y-4 bg-[#0A0F1D]/85 border border-neutral-900">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-2">
                  <div className="flex items-center space-x-2">
                    <TrendingUp size={14} className="text-cyber-cyan" />
                    <span className="text-xs uppercase font-bold text-white">Live Platform Scaling & Revenue Wave</span>
                  </div>
                  <span className="text-[10px] text-neutral-500">Real-time update cycle: 1s</span>
                </div>

                {/* Custom animated graph displaying platform scale index */}
                <div className="relative h-60 w-full bg-neutral-950/60 p-2 rounded border border-neutral-900">
                  <svg className="h-full w-full" viewBox="0 0 500 120" preserveAspectRatio="none">
                    {/* Horizontal helper lines */}
                    <line x1="0" y1="20" x2="500" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                    <line x1="0" y1="60" x2="500" y2="60" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                    <line x1="0" y1="100" x2="500" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />

                    {/* Gradient fill */}
                    <defs>
                      <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(57, 255, 20, 0.25)" />
                        <stop offset="100%" stopColor="rgba(57, 255, 20, 0)" />
                      </linearGradient>
                    </defs>

                    {/* Interactive spline rendering dynamically jittered wave */}
                    <path
                      d={`M 0 120
                          L 50 100
                          L 100 85
                          L 150 95
                          L 200 70
                          L 250 82
                          L 300 55
                          L 350 48
                          L 400 35
                          L 450 ${50 + Math.sin(ticks * 0.1) * 8}
                          L 500 ${40 + Math.cos(ticks * 0.1) * 12}
                          L 500 120 Z`}
                      fill="url(#revenueFill)"
                      stroke="none"
                    />

                    {/* Stroke Outline */}
                    <path
                      d={`M 0 120
                          L 50 100
                          L 100 85
                          L 150 95
                          L 200 70
                          L 250 82
                          L 300 55
                          L 350 48
                          L 400 35
                          L 450 ${50 + Math.sin(ticks * 0.1) * 8}
                          L 500 ${40 + Math.cos(ticks * 0.1) * 12}`}
                      fill="none"
                      stroke="#39FF14"
                      strokeWidth="1.5"
                    />

                    {/* Glow Dot at current frame tip */}
                    <circle cx="500" cy={40 + Math.cos(ticks * 0.1) * 12} r="3" fill="#39FF14" />
                    <circle cx="500" cy={40 + Math.cos(ticks * 0.1) * 12} r="6" fill="#39FF14" fillOpacity="0.4" className="animate-ping" />
                  </svg>

                  {/* Realtime label coordinates overlay */}
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-2 py-1 rounded border border-neutral-905 border-l border-l-cyber-cyan text-[9px] text-neutral-300">
                    <div>CONCURRENT CAMERAS: <strong className="text-white">100 / Unlimited</strong></div>
                    <div>API CONSUMPTION RATE: <strong className="text-cyber-cyan">{monetizationApiConsumption} queries</strong></div>
                  </div>

                  <div className="absolute bottom-1 right-2 text-[8px] text-neutral-500 uppercase">
                    Platform Scaling Feed Index
                  </div>
                </div>

                {/* Sub-breakdowns metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div className="p-3 bg-neutral-950 rounded border border-neutral-900">
                    <span className="text-neutral-500 text-[9px] block uppercase font-bold">Conversion Rate</span>
                    <span className="text-white font-bold block text-sm">4.2%</span>
                    <span className="text-cyber-green text-[9px] block">➔ +12.4% MoM</span>
                  </div>
                  <div className="p-3 bg-neutral-950 rounded border border-neutral-900">
                    <span className="text-neutral-500 text-[9px] block uppercase font-bold">Premium Users</span>
                    <span className="text-white font-bold block text-sm">1,482</span>
                    <span className="text-cyber-purple text-[9px] block">➔ Enterprise tier</span>
                  </div>
                  <div className="p-3 bg-neutral-950 rounded border border-neutral-900">
                    <span className="text-neutral-500 text-[9px] block uppercase font-bold">Trial Users</span>
                    <span className="text-white font-bold block text-sm">8,241</span>
                    <span className="text-cyber-cyan text-[9px] block">➔ Active pipelines</span>
                  </div>
                  <div className="p-3 bg-neutral-950 rounded border border-neutral-900">
                    <span className="text-neutral-500 text-[9px] block uppercase font-bold">Trial-to-Paid Growth</span>
                    <span className="text-white font-bold block text-sm">+18.4%</span>
                    <span className="text-cyber-warning text-[9px] block">➔ High retention</span>
                  </div>
                </div>
              </div>

              {/* Right panel: Subscriber tiers list & simulated live billing feed */}
              <div className="cyber-panel p-5 rounded-lg space-y-4 bg-[#0A0F1D]/85 border border-neutral-900">
                <div className="flex items-center space-x-2 border-b border-neutral-900 pb-2">
                  <Activity size={14} className="text-cyber-purple" />
                  <span className="text-xs uppercase font-bold text-white">LIVE BILLING TRANSCRIPT FEED</span>
                </div>

                <p className="text-[10px] text-neutral-400 leading-relaxed font-mono">
                  Live decentralized audits stream tracing customer API credits depletion events.
                </p>

                <div className="space-y-2 max-h-[290px] overflow-y-auto font-mono text-[10px] select-none text-neutral-300">
                  <div className="p-2 bg-neutral-950 rounded border border-neutral-900 flex justify-between items-center">
                    <div>
                      <span className="text-cyber-cyan uppercase font-bold">[ENT-WEST]</span>
                      <p className="text-[9px] text-neutral-400">Processed 400 frames (YOLOv11+SORT)</p>
                    </div>
                    <span className="text-cyber-green font-bold">+$0.80</span>
                  </div>

                  <div className="p-2 bg-neutral-950 rounded border border-neutral-900 flex justify-between items-center">
                    <div>
                      <span className="text-cyber-green uppercase font-bold">[PRO-SINGAPORE]</span>
                      <p className="text-[9px] text-neutral-400">Active Camera Feed 04</p>
                    </div>
                    <span className="text-cyber-green font-bold">+$0.20</span>
                  </div>

                  <div className="p-2 bg-neutral-950 rounded border border-neutral-900 flex justify-between items-center">
                    <div>
                      <span className="text-cyber-purple uppercase font-bold">[IND-TOKYO]</span>
                      <p className="text-[9px] text-neutral-400">Simulated Outage - Fallback local node</p>
                    </div>
                    <span className="text-amber-500 font-bold">+$0.05</span>
                  </div>

                  <div className="p-2 bg-neutral-950 rounded border border-neutral-900 flex justify-between items-center">
                    <div>
                      <span className="text-cyber-cyan uppercase font-bold">[ENT-UK-CITY]</span>
                      <p className="text-[9px] text-neutral-400">OpenCV ByteTrack temporal filter</p>
                    </div>
                    <span className="text-cyber-green font-bold">+$1.40</span>
                  </div>

                  <div className="p-2 bg-neutral-950 rounded border border-neutral-900 flex justify-between items-center">
                    <div>
                      <span className="text-neutral-400 uppercase font-bold">[DEV-FREE-ACCOUNT]</span>
                      <p className="text-[9px] text-neutral-500">Rate limited trigger - local execution</p>
                    </div>
                    <span className="text-white font-bold">$0.00</span>
                  </div>
                </div>

                <div className="bg-neutral-950 p-2.5 rounded border border-neutral-900 text-center text-[10px] text-neutral-500">
                  <span>TOTAL ESTIMATED ARR: </span>
                  <span className="text-cyber-green font-bold">$1,499,313.60</span>
                </div>
              </div>

            </div>

          </div>
        )}
          </motion.div>
        </AnimatePresence>

      </main>

      {/* Cyberpunk Footer Matrix */}
      <footer className="border-t border-neutral-900 bg-cyber-bg-sec py-4 px-8 mt-12 text-center text-[10px] font-mono text-neutral-500 relative z-10 select-none">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <Cpu size={12} className="text-cyber-cyan" />
            <span>QUANTUM COGNITIVE INTEL LAYER ACTIVE: SECURED</span>
          </div>

          <div>
            <span>SYSTEM SECURITY LEVEL: DECLASSIFIED GEOFENCE AUDIT MARGINS</span>
          </div>

          <div className="flex items-center space-x-4">
            <span>CORE NODE: 3000</span>
            <span>ENCRYPT MODE: AES-256</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
