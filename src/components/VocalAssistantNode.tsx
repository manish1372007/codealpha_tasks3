import React, { useState, useEffect, useRef } from "react";
import { Mic, MicOff, Send, Cpu, Terminal, Sparkles, Volume2 } from "lucide-react";

interface VocalAssistantProps {
  activeModel: string;
  activeTracker: string;
  onExecuteCommand: (action: string, param: string, voiceAlertText: string) => void;
}

export default function VocalAssistantNode({
  activeModel,
  activeTracker,
  onExecuteCommand
}: VocalAssistantProps) {
  const [commandText, setCommandText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [assistantReply, setAssistantReply] = useState("Quantum Cognitive Core initialized. Vocal receiver on standby.");
  const [isPending, setIsPending] = useState(false);
  const [logsList, setLogsList] = useState<string[]>(["Core neural node connection: STABLE"]);
  
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition if supported
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = "en-US";
      
      rec.onstart = () => {
        setIsListening(true);
        addLog("Vocal receptor initialized. Capturing audio frequency...");
      };
      
      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setCommandText(transcript);
        addLog(`Decoded frequency: "${transcript}"`);
        submitVoiceQuery(transcript);
      };
      
      rec.onerror = (e: any) => {
        console.error("Speech recognition error", e);
        setIsListening(false);
        addLog(`Core receptor warning: ${e.error || "audio capture interrupted"}`);
      };
      
      rec.onend = () => {
        setIsListening(false);
      };
      
      recognitionRef.current = rec;
    }
  }, []);

  const addLog = (text: string) => {
    setLogsList(prev => [text, ...prev].slice(0, 4));
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Vocal API not natively supported in this iframe/browser. Please type your command inside the dashboard console.");
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandText.trim()) return;
    addLog(`Console vector: "${commandText}"`);
    submitVoiceQuery(commandText);
  };

  const submitVoiceQuery = async (queryStr: string) => {
    setIsPending(true);
    try {
      const response = await fetch("/api/gemini/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          command: queryStr,
          activeModel,
          activeTracker
        })
      });
      const data = await response.json();
      if (data.success) {
        setAssistantReply(data.responseText);
        onExecuteCommand(data.action, data.param, data.responseText);
        addLog(`Core response applied: [Action: ${data.action || "none"}]`);
        
        // Trigger speech synthesis
        if ('speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance(data.responseText);
          utterance.rate = 1.05;
          utterance.pitch = 0.95; // Cyber aesthetic voice pitch
          window.speechSynthesis.speak(utterance);
        }
      } else {
        setAssistantReply("Anomalous error executing voice command matrix. Overriding.");
      }
    } catch (err) {
      console.error(err);
      setAssistantReply("Connection to AI intelligence server offline. Initializing local parse sandbox.");
    } finally {
      setIsPending(false);
      setCommandText("");
    }
  };

  return (
    <div id="vocal-asst-component" className="cyber-panel px-4 py-3 rounded-lg overflow-hidden relative">
      {/* Visual cyber neon light indicator */}
      <div className="absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r from-cyber-cyan via-cyber-purple to-cyber-green opacity-70" />

      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <Terminal size={14} className="text-cyber-green animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-300 font-bold">
            Vocal Command Node
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <Sparkles size={12} className="text-cyber-purple" />
          <span className="font-mono text-[10px] text-neutral-400">Gemini-3.5-Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
        {/* Core Receiver Mic visualizer */}
        <div className="md:col-span-1 flex flex-col items-center justify-center border-r border-neutral-800 pr-2">
          <button
            onClick={toggleListening}
            id="vocal-mic-btn"
            className={`cursor-pointer w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 relative ${
              isListening
                ? "bg-red-500/20 border-2 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]"
                : "bg-cyber-cyan/10 border-2 border-cyber-cyan/30 hover:border-cyber-cyan hover:shadow-[0_0_10px_rgba(0,229,255,0.3)]"
            }`}
          >
            {isListening ? (
              <>
                <Mic size={24} className="text-red-400 animate-pulse" />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
              </>
            ) : (
              <MicOff size={24} className="text-cyber-cyan" />
            )}
          </button>
          <span className="font-mono text-[9px] mt-1 text-center text-neutral-400">
            {isListening ? "GRID RECORDING" : "CLICK VOICE"}
          </span>
        </div>

        {/* Console response text panel */}
        <div className="md:col-span-2 flex flex-col justify-between h-full py-1">
          <div className="bg-neutral-950/60 p-2 rounded border border-neutral-900 min-h-[64px] flex items-start space-x-2">
            <Volume2 size={13} className="text-cyber-cyan shrink-0 mt-1" />
            <p className="font-mono text-xs text-cyber-green leading-relaxed">
              {isPending ? (
                <span className="animate-pulse">Core query transit... Analyzing...</span>
              ) : (
                assistantReply
              )}
            </p>
          </div>
          
          <div className="flex space-x-1.5 mt-1 overflow-hidden h-[16px]">
            {logsList.length > 0 && (
              <span className="font-mono text-[9px] text-neutral-500 truncate">
                » {logsList[0]}
              </span>
            )}
          </div>
        </div>

        {/* Text commander fallback */}
        <form onSubmit={handleSubmit} className="md:col-span-1 flex space-x-1">
          <input
            type="text"
            placeholder="Command string..."
            value={commandText}
            onChange={(e) => setCommandText(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 text-xs text-white rounded px-2 py-1.5 focus:outline-none focus:border-cyber-purple font-mono"
          />
          <button
            type="submit"
            id="vocal-send-btn"
            disabled={isPending}
            className="cursor-pointer bg-cyber-purple/20 hover:bg-cyber-purple border border-cyber-purple/40 text-white p-1.5 rounded transition"
          >
            <Send size={14} />
          </button>
        </form>
      </div>

      {/* Recommended commands hint drawer */}
      <div className="mt-2 pt-2 border-t border-neutral-900 flex flex-wrap gap-1.5 justify-start text-[9px] font-mono text-neutral-500">
        <span className="text-neutral-400 mr-1">Voice Commands:</span>
        <button
          onClick={() => { setCommandText("change model to YOLOv11"); submitVoiceQuery("change model to YOLOv11"); }}
          className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 px-1.5 py-0.5 rounded text-neutral-300"
        >
          "change model to YOLOv11"
        </button>
        <button
          onClick={() => { setCommandText("switch tracker to ByteTrack"); submitVoiceQuery("switch tracker to ByteTrack"); }}
          className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 px-1.5 py-0.5 rounded text-neutral-300"
        >
          "switch tracker to ByteTrack"
        </button>
        <button
          onClick={() => { setCommandText("stop detection"); submitVoiceQuery("stop detection"); }}
          className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 px-1.5 py-0.5 rounded text-neutral-300"
        >
          "stop intelligence stream"
        </button>
      </div>
    </div>
  );
}
