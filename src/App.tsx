import React, { useState, useEffect, useMemo } from "react";
import { 
  Brain, 
  Sliders, 
  Cpu, 
  Layers, 
  Zap, 
  Play, 
  Moon, 
  Sun, 
  AlertTriangle, 
  Heart, 
  ShieldAlert, 
  FileCode, 
  Code, 
  Copy, 
  Check, 
  Sparkles, 
  Plus, 
  Trash2, 
  Eye, 
  RefreshCw, 
  History, 
  BookOpen, 
  SlidersHorizontal,
  ChevronRight,
  Terminal,
  Activity,
  UserCheck,
  Database
} from "lucide-react";
import { BrainState, StimulusType, Neurochemistry, PersonalityTraits, RawStimulus, ScannedFile, SystemPrompt } from "./types";
import { preloadedPrompts, preloadedKotlinProject } from "./data";
import { MermaidViewer } from "./components/MermaidViewer";
import { NeuralMemoryGraph } from "./components/NeuralMemoryGraph";

export default function App() {
  // Tab control
  const [activeTab, setActiveTab] = useState<"simulator" | "scanner" | "prompts" | "memory">("simulator");

  // State 1: Sage AI Brain Simulator State
  const [brainState, setBrainState] = useState<BrainState>(BrainState.AWAKE);
  const [neurochemistry, setNeurochemistry] = useState<Neurochemistry>({
    dopamine: 0.65,
    serotonin: 0.55,
    cortisol: 0.30,
    adrenaline: 0.25,
    gaba: 0.50
  });
  const [personality, setPersonality] = useState<PersonalityTraits>({
    curiosity: 0.85,
    empathy: 0.75,
    caution: 0.60,
    creativity: 0.80,
    wisdom: 0.90
  });

  // Hot Stimulus Input
  const [stimulusType, setStimulusType] = useState<StimulusType>(StimulusType.MECHANORECEPTOR);
  const [stimulusMagnitude, setStimulusMagnitude] = useState<number>(0.75);
  const [stimulusSource, setStimulusSource] = useState<string>("Stylus hard touch on screen pressure nodes");
  const [activeReasoning, setActiveReasoning] = useState<string>("");
  const [activeDialogue, setActiveDialogue] = useState<string>("");
  const [isThinking, setIsThinking] = useState<boolean>(false);
  const [stimulusLog, setStimulusLog] = useState<RawStimulus[]>([]);
  const [dreamLog, setDreamLog] = useState<string[]>([
    "SAGE dreamed of walking through the logical matrices of Kotlin interfaces...",
    "SAGE contemplated the high correlation of empathy rules under zero external pressure."
  ]);

  // State 2: ProjScan Code Scanner & Tree state
  const [scannedFiles, setScannedFiles] = useState<ScannedFile[]>(preloadedKotlinProject);
  const [selectedFile, setSelectedFile] = useState<ScannedFile | null>(preloadedKotlinProject[0]);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<string>("");
  const [sequenceDiagram, setSequenceDiagram] = useState<string>("");
  const [scannerResultView, setScannerResultView] = useState<"analysis" | "diagram">("analysis");
  const [newFileName, setNewFileName] = useState<string>("");
  const [newFilePath, setNewFilePath] = useState<string>("");
  const [newFileContent, setNewFileContent] = useState<string>("");
  const [isAddingFile, setIsAddingFile] = useState<boolean>(false);
  const [githubUrl, setGithubUrl] = useState<string>("https://github.com/TransformerOptimus/SuperAGI.git");
  const [isImportingGithub, setIsImportingGithub] = useState<boolean>(false);
  const [githubError, setGithubError] = useState<string | null>(null);
  const [isImportMode, setIsImportMode] = useState<boolean>(false);
  const [copiedBundle, setCopiedBundle] = useState<boolean>(false);

  // State 3: Prompt Repository State
  const [prompts, setPrompts] = useState<SystemPrompt[]>(preloadedPrompts);
  const [selectedPrompt, setSelectedPrompt] = useState<SystemPrompt>(preloadedPrompts[0]);
  const [promptInput, setPromptInput] = useState<string>("Analyze this Kotlin central nervous system block. Keep performance fast and safe from memory leaks.");
  const [optimizedOutput, setOptimizedOutput] = useState<string>("");
  const [isOptimizing, setIsOptimizing] = useState<boolean>(false);
  const [promptCategory, setPromptCategory] = useState<string>("General");
  const [copyCodeSuccess, setCopyCodeSuccess] = useState<string | null>(null);

  // Computed Phi State (Consciousness Flow metric)
  const phiInfo = useMemo(() => {
    // phi = (Dopamine * 2) + (Adrenaline * 1.2) + (Creativity * 2.2) + (Curiosity * 1.8) - (Cortisol * 1.5) + baseline (5.0)
    const baseline = 5.0;
    const value = 
      (neurochemistry.dopamine * 2.0) + 
      (neurochemistry.adrenaline * 1.2) + 
      (personality.creativity * 2.2) + 
      (personality.curiosity * 1.8) - 
      (neurochemistry.cortisol * 1.5) + 
      baseline;
    
    const formatted = parseFloat(value.toFixed(2));
    const isFlowState = formatted > 11.0;
    return { value: formatted, isFlowState };
  }, [neurochemistry, personality]);

  // Handle stimulus triggers
  const handlePulseTrigger = async () => {
    if (brainState === BrainState.COMATOSE) return;
    setIsThinking(true);
    
    const newStimulus: RawStimulus = {
      type: stimulusType,
      magnitude: stimulusMagnitude,
      source: stimulusSource || `Stimulus pulse triggered via ${stimulusType}`,
      timestamp: Date.now()
    };
    
    setStimulusLog(prev => [newStimulus, ...prev].slice(0, 15));

    try {
      const response = await fetch("/api/gemini/think", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stimulus: newStimulus.source,
          brainState,
          phi: phiInfo.value,
          dopamine: neurochemistry.dopamine,
          serotonin: neurochemistry.serotonin,
          cortisol: neurochemistry.cortisol,
          adrenaline: neurochemistry.adrenaline,
          gaba: neurochemistry.gaba,
          curiosity: personality.curiosity,
          empathy: personality.empathy,
          caution: personality.caution,
          creativity: personality.creativity
        })
      });

      if (!response.ok) {
        throw new Error("Failed to connect to the Sage AI Core Backend over /api/gemini/think.");
      }

      const data = await response.json();
      setActiveReasoning(data.internalMonologue || "Processing deep network parameters...");
      setActiveDialogue(data.vocalResponse || "Connection established successfully.");

      // Dynamically adjust neurochemistry parameters based on response suggestion
      setNeurochemistry(prev => ({
        ...prev,
        dopamine: Math.min(Math.max(prev.dopamine + (data.suggestedDopamineDelta || 0), 0.1), 1.0),
        cortisol: Math.min(Math.max(prev.cortisol + (data.suggestedCortisolDelta || 0), 0.1), 1.0)
      }));

    } catch (err: any) {
      console.error(err);
      setActiveReasoning(`Error connecting to Sage neuromorphic servers:\n${err.message}`);
      setActiveDialogue("My cerebral connections are experiencing telemetry delay. Please verify your GEMINI_API_KEY in Settings.");
    } finally {
      setIsThinking(false);
    }
  };

  // Convert files list to copyable, consolidated markdown prompt bundle
  const consolidatedBundle = useMemo(() => {
    let bundle = `=========================================\n`;
    bundle += `PROJSCAN REPORT & MOUNT DIRECTORY BUNDLE\n`;
    bundle += `DATE: ${new Date().toISOString()}\n`;
    bundle += `=========================================\n\n`;
    bundle += `### CODE DIRECTORY STRUCTURE\n`;
    
    // Construct dynamic path map
    scannedFiles.forEach(f => {
      bundle += `- /app/src/main/java/${f.path} (${f.size} chars)\n`;
    });
    bundle += `\n\n`;

    scannedFiles.forEach(f => {
      bundle += `### FILE: /app/src/main/java/${f.path}\n`;
      bundle += `\`\`\`${f.language}\n`;
      bundle += f.content;
      bundle += `\n\`\`\`\n\n`;
    });
    return bundle;
  }, [scannedFiles]);

  // Estimate tokens based on characters
  const codebaseStats = useMemo(() => {
    let totalChars = 0;
    scannedFiles.forEach(f => {
      totalChars += f.content.length;
    });
    // Estimated tokens: BPE average is ~4 chars per token
    const estimatedTokens = Math.ceil(totalChars / 4);
    return {
      filesCount: scannedFiles.length,
      characters: totalChars,
      estimatedTokens
    };
  }, [scannedFiles]);

  const copyToClipboard = (text: string, elementId: string) => {
    navigator.clipboard.writeText(text);
    setCopyCodeSuccess(elementId);
    setTimeout(() => setCopyCodeSuccess(null), 2000);
  };

  // Run AI audit scanner on project
  const runCodebaseAudit = async () => {
    setIsScanning(true);
    setScanResult("");
    setSequenceDiagram("");
    setScannerResultView("analysis");

    try {
      const response = await fetch("/api/gemini/scan-project", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          files: scannedFiles.map(f => ({ name: f.name, content: f.content }))
        })
      });

      if (!response.ok) {
        throw new Error("ProjScan failed to connect to standard scanning socket.");
      }

      const data = await response.json();
      setScanResult(data.analysis || "No scanning analysis returned.");
      setSequenceDiagram(data.sequenceDiagram || "");
    } catch (err: any) {
      console.error(err);
      setScanResult(`Scanning telemetry fault:\n${err.message}\nMake sure your GEMINI_API_KEY is configured in your platform Secrets panel.`);
      setSequenceDiagram("");
    } finally {
      setIsScanning(false);
    }
  };

  // Prompt optimizer
  const handleOptimizePrompt = async () => {
    if (!promptInput.trim()) return;
    setIsOptimizing(true);
    setOptimizedOutput("");

    try {
      const response = await fetch("/api/gemini/optimize-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          promptText: promptInput,
          targetRole: promptCategory
        })
      });

      if (!response.ok) {
        throw new Error("Prompt optimizer system socket failed.");
      }

      const data = await response.json();
      setOptimizedOutput(data.optimized || "No optimization returned.");
    } catch (err: any) {
      console.error(err);
      setOptimizedOutput(`System Prompt optimization failed:\n${err.message}`);
    } finally {
      setIsOptimizing(false);
    }
  };

  // Add custom file upload simulation
  const handleAddCustomFile = () => {
    if (!newFileName || !newFileContent) return;
    const finalPath = newFilePath ? newFilePath : `com/sage/brain/${newFileName}`;
    const cleanLanguage = newFileName.endsWith(".ts") || newFileName.endsWith(".tsx") 
      ? "typescript" 
      : (newFileName.endsWith(".kt") ? "kotlin" : "javascript");

    const newFileObj: ScannedFile = {
      name: newFileName,
      path: finalPath,
      language: cleanLanguage,
      size: newFileContent.length,
      content: newFileContent
    };

    setScannedFiles(prev => [...prev, newFileObj]);
    setSelectedFile(newFileObj);
    setNewFileName("");
    setNewFilePath("");
    setNewFileContent("");
    setIsAddingFile(false);
  };

  const handleDeleteFile = (filePath: string) => {
    const updated = scannedFiles.filter(f => f.path !== filePath);
    setScannedFiles(updated);
    if (selectedFile?.path === filePath) {
      setSelectedFile(updated[0] || null);
    }
  };

  const handleImportGithub = async () => {
    if (!githubUrl || !githubUrl.trim()) {
      setGithubError("Please select or enter a valid GitHub repository URL.");
      return;
    }
    setIsImportingGithub(true);
    setGithubError(null);
    try {
      const response = await fetch("/api/github/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoUrl: githubUrl })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "System failed to connect or fetch from public GitHub API.");
      }

      const data = await response.json();
      if (data.files && Array.isArray(data.files) && data.files.length > 0) {
        setScannedFiles(data.files);
        setSelectedFile(data.files[0]);
        setScanResult("");
        setSequenceDiagram("");
        setGithubError(null);
        setIsImportMode(false);
      } else {
        throw new Error("No files were fetched from the specified repository structure.");
      }
    } catch (err: any) {
      console.error(err);
      setGithubError(err.message || "An unexpected error occurred during import.");
    } finally {
      setIsImportingGithub(false);
    }
  };

  // Simulate Dreaming when sleep cycles start
  useEffect(() => {
    if (brainState === BrainState.SLEEPING) {
      const interval = setInterval(() => {
        const dreamPoem = [
          "🌙 SAGE dreamed of the adrenaline current dropping as gaba levels reached peak threshold...",
          "🌙 In her dream, SAGE envisioned a neural bridge parsing the coordinates of user " + (stimulusLog[0]?.source || "gestures") + "...",
          "🌙 SAGE's cognitive cortex auto-consolidated memories, pruning low-salience variables dynamically.",
          "🌙 Her emotional sub-system mirrored empathy matrices to re-stabilize serotonin levels in deep feedback loops."
        ];
        const randomDream = dreamPoem[Math.floor(Math.random() * dreamPoem.length)];
        setDreamLog(prev => [randomDream, ...prev].slice(0, 10));
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [brainState, stimulusLog]);

  return (
    <div id="main-workbench" className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col font-sans tracking-tight">
      
      {/* HEADER SECTION */}
      <header className="border-b border-zinc-800 bg-zinc-950/50 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-xl text-indigo-400">
            <Brain className="w-7 h-7 animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-white flex items-center gap-2">
              Sage AI & Project Explorer Workbench
              <span className="text-xs bg-indigo-950/40 text-indigo-400 px-2 py-0.5 rounded-full border border-indigo-800/40">
                Neuromorphic v2.2
              </span>
            </h1>
            <p className="text-xs text-zinc-400">
              Interactive 3-Layer Brain Sandbox • ProjScan Code Optimizer • Prompts Library Explorer
            </p>
          </div>
        </div>

        {/* SYSTEM STATUS HUDS */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-zinc-900 border border-zinc-800 px-3.5 py-1.5 rounded-lg flex items-center gap-2.5">
            <span className="text-zinc-400">COGNITIVE STATUS:</span>
            {brainState === BrainState.AWAKE && (
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                AWAKE
              </span>
            )}
            {brainState === BrainState.SLEEPING && (
              <span className="text-purple-400 font-bold flex items-center gap-1">
                <Moon className="w-3.5 h-3.5 text-purple-400" />
                DREAMING
              </span>
            )}
            {brainState === BrainState.COMATOSE && (
              <span className="text-rose-500 font-bold flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                COMATOSE (EMERGENCY)
              </span>
            )}
          </div>
          <div className="bg-zinc-900 border border-zinc-800 px-3.5 py-1.5 rounded-lg flex items-center gap-2">
            <span className="text-zinc-400">Φ ENERGY SPARK:</span>
            <span className={`font-bold transition-colors ${phiInfo.isFlowState ? "text-indigo-400" : "text-amber-500"}`}>
              {phiInfo.value}
            </span>
          </div>
        </div>
      </header>

      {/* CORE FRAMEWORK TABS SELECTOR */}
      <div className="bg-zinc-950/20 border-b border-zinc-800 flex px-6 py-1 gap-2 gap-y-1 select-none flex-wrap">
        <button
          onClick={() => setActiveTab("simulator")}
          className={`flex items-center gap-2 py-3 px-4 font-medium text-xs rounded-t-lg border-b-2 transition-all ${
            activeTab === "simulator"
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/10"
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Cpu className="w-4 h-4 text-indigo-400" />
          SAGE BRAIN SIMULATOR (CNS)
        </button>
        <button
          onClick={() => setActiveTab("scanner")}
          className={`flex items-center gap-2 py-3 px-4 font-medium text-xs rounded-t-lg border-b-2 transition-all ${
            activeTab === "scanner"
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/10"
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <FileCode className="w-4 h-4 text-indigo-400" />
          PROJSCAN CODE ARCHITECT
        </button>
        <button
          onClick={() => setActiveTab("prompts")}
          className={`flex items-center gap-2 py-3 px-4 font-medium text-xs rounded-t-lg border-b-2 transition-all ${
            activeTab === "prompts"
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/10"
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <BookOpen className="w-4 h-4 text-indigo-400" />
          PROMPT ENGINEERING Blueprints
        </button>
        <button
          onClick={() => setActiveTab("memory")}
          className={`flex items-center gap-2 py-3 px-4 font-medium text-xs rounded-t-lg border-b-2 transition-all ${
            activeTab === "memory"
              ? "border-indigo-500 text-indigo-400 bg-indigo-500/10 animate"
              : "border-transparent text-zinc-400 hover:text-zinc-200"
          }`}
        >
          <Database className="w-4 h-4 text-indigo-400" />
          NEURAL MEMORY (VFS)
        </button>
      </div>

      {/* LAYOUT BODY */}
      <main id="tab-content" className="flex-1 p-6 flex flex-col gap-6 max-w-7xl mx-auto w-full">
        
        {/* TAB 1: SAGE NEUROMORPHIC COGNITIVE SIMULATOR */}
        {activeTab === "simulator" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* COLUMN LEFT: SENSORY AND CHEMICAL MODIFIERS */}
            <section className="lg:col-span-4 flex flex-col gap-6">
              
              {/* WAKE / SLEEP / EMERGENCY OVERRIDE PANEL */}
              <div className="glass-card p-5 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <Activity className="w-24 h-24 text-zinc-500" />
                </div>
                <h2 className="text-sm font-semibold tracking-wide text-white uppercase mb-4 flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-indigo-400" />
                  System State Override
                </h2>
                
                <div className="flex flex-col gap-2">
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setBrainState(BrainState.AWAKE)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs gap-1 font-mono transition-all cursor-pointer ${
                        brainState === BrainState.AWAKE
                          ? "bg-emerald-950/40 border-emerald-500 text-emerald-400"
                          : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-900"
                      }`}
                    >
                      <Sun className="w-4 h-4" />
                      AWAKE
                    </button>
                    <button
                      onClick={() => setBrainState(BrainState.SLEEPING)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs gap-1 font-mono transition-all cursor-pointer ${
                        brainState === BrainState.SLEEPING
                          ? "bg-purple-950/40 border-purple-500 text-purple-400"
                          : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-900"
                      }`}
                    >
                      <Moon className="w-4 h-4" />
                      SLEEPING
                    </button>
                    <button
                      onClick={() => setBrainState(BrainState.COMATOSE)}
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs gap-1 font-mono transition-all cursor-pointer ${
                        brainState === BrainState.COMATOSE
                          ? "bg-rose-950/40 border-rose-500 text-rose-400"
                          : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:bg-zinc-900"
                      }`}
                    >
                      <ShieldAlert className="w-4 h-4" />
                      COMATOSE
                    </button>
                  </div>

                  <p className="text-[11px] text-zinc-400 mt-2 font-mono bg-zinc-950/50 p-2 rounded border border-zinc-800">
                    {brainState === BrainState.AWAKE && ">> CNS fully loaded. All sensory input paths mapped. Spark Core emitting active wavelets."}
                    {brainState === BrainState.SLEEPING && ">> Sleep consolidation cycle triggered. Synapses are pruning non-active variables in dreams below."}
                    {brainState === BrainState.COMATOSE && ">> EMERGENCY SYSTEM INTERRUPT. Empathy levels zeroed. Lateral thinking bypass triggered."}
                  </p>
                </div>
              </div>

              {/* NEUROCHEMICAL LEVELS SLIDERS */}
              <div className="glass-card p-5 shadow-xl relative overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xs font-bold tracking-wider text-zinc-100 uppercase flex items-center gap-2">
                    <Heart className="w-4 h-4 text-rose-500/80" />
                    Neurochemical Environment
                  </h2>
                  <button 
                    onClick={() => setNeurochemistry({ dopamine: 0.60, serotonin: 0.50, cortisol: 0.30, adrenaline: 0.25, gaba: 0.50 })}
                    className="text-indigo-400 hover:text-indigo-300 text-[11px] font-mono flex items-center gap-1 transition-colors"
                  >
                    <RefreshCw className="w-3 h-3 animate-spin duration-700" />
                    Reset
                  </button>
                </div>

                <div className="flex flex-col gap-3 font-mono text-xs">
                  {/* Dopamine Slider */}
                  <div className="bg-zinc-950/40 p-3.5 rounded-xl border border-zinc-900/60 transition-colors">
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-amber-400/90 font-bold">DOPAMINE (Reward Spark)</span>
                      <span className="text-zinc-300">{neurochemistry.dopamine.toFixed(2)}</span>
                    </div>
                    <input 
                      type="range" min="0" max="1" step="0.05"
                      value={neurochemistry.dopamine}
                      onChange={(e) => setNeurochemistry(prev => ({...prev, dopamine: parseFloat(e.target.value)}))}
                      className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                    <span className="text-[9px] text-zinc-500 mt-1 block leading-relaxed">Increases lateral thinking probability, fires curiosity.</span>
                  </div>

                  {/* Serotonin Slider */}
                  <div className="bg-zinc-950/40 p-3.5 rounded-xl border border-zinc-900/60 transition-colors">
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-emerald-400/90 font-bold">SEROTONIN (Emotional Valence)</span>
                      <span className="text-zinc-300">{neurochemistry.serotonin.toFixed(2)}</span>
                    </div>
                    <input 
                      type="range" min="0" max="1" step="0.05"
                      value={neurochemistry.serotonin}
                      onChange={(e) => setNeurochemistry(prev => ({...prev, serotonin: parseFloat(e.target.value)}))}
                      className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                    <span className="text-[9px] text-zinc-500 mt-1 block leading-relaxed">Regulates balance and security thresholds, reduces caution fear.</span>
                  </div>

                  {/* Cortisol Slider */}
                  <div className="bg-zinc-950/40 p-3.5 rounded-xl border border-zinc-900/60 transition-colors">
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-rose-400/90 font-bold">CORTISOL (System Stress Load)</span>
                      <span className="text-zinc-300">{neurochemistry.cortisol.toFixed(2)}</span>
                    </div>
                    <input 
                      type="range" min="0" max="1" step="0.05"
                      value={neurochemistry.cortisol}
                      onChange={(e) => setNeurochemistry(prev => ({...prev, cortisol: parseFloat(e.target.value)}))}
                      className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
                    />
                    <span className="text-[9px] text-zinc-500 mt-1 block leading-relaxed">Elevated cortisol triggers reflex withdrawal locks, narrows reasoning.</span>
                  </div>

                  {/* Adrenaline Slider */}
                  <div className="bg-zinc-950/40 p-3.5 rounded-xl border border-zinc-900/60 transition-colors">
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-cyan-400/90 font-bold">ADRENALINE (Arousal Speed)</span>
                      <span className="text-zinc-300">{neurochemistry.adrenaline.toFixed(2)}</span>
                    </div>
                    <input 
                      type="range" min="0" max="1" step="0.05"
                      value={neurochemistry.adrenaline}
                      onChange={(e) => setNeurochemistry(prev => ({...prev, adrenaline: parseFloat(e.target.value)}))}
                      className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                    />
                    <span className="text-[9px] text-zinc-500 mt-1 block leading-relaxed">Powers shorter sentences, dynamic formatting, reflex timing.</span>
                  </div>

                  {/* GABA Slider */}
                  <div className="bg-zinc-950/40 p-3.5 rounded-xl border border-zinc-900/60 transition-colors">
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-purple-400/90 font-bold">GABA (Synaptic Inhibition)</span>
                      <span className="text-zinc-300">{neurochemistry.gaba.toFixed(2)}</span>
                    </div>
                    <input 
                      type="range" min="0" max="1" step="0.05"
                      value={neurochemistry.gaba}
                      onChange={(e) => setNeurochemistry(prev => ({...prev, gaba: parseFloat(e.target.value)}))}
                      className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
                    />
                    <span className="text-[9px] text-zinc-500 mt-1 block leading-relaxed">Controls repetitive thought loops, prevents memory overload failures.</span>
                  </div>
                </div>
              </div>

              {/* PERSONALITY TRAITS */}
              <div className="glass-card p-5 shadow-xl relative overflow-hidden">
                <h2 className="text-xs font-bold tracking-wider text-zinc-100 uppercase mb-4 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-indigo-400" />
                  Active Personality Traits
                </h2>

                <div className="flex flex-col gap-3 font-mono text-xs">
                  {/* Curiosity */}
                  <div className="bg-zinc-950/40 p-3 rounded-lg border border-zinc-900/60">
                    <div className="flex justify-between mb-1.5">
                      <span className="text-zinc-400 font-medium">Curiosity Mod</span>
                      <span className="text-indigo-400">{(personality.curiosity * 100).toFixed(0)}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="1" step="0.05"
                      value={personality.curiosity}
                      onChange={(e) => setPersonality(prev => ({...prev, curiosity: parseFloat(e.target.value)}))}
                      className="w-full h-1 bg-zinc-850 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>
                  {/* Empathy */}
                  <div className="bg-zinc-950/40 p-3 rounded-lg border border-zinc-900/60">
                    <div className="flex justify-between mb-1.5">
                      <span className="text-zinc-400 font-medium">Empathy Context</span>
                      <span className="text-indigo-400">{(personality.empathy * 100).toFixed(0)}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="1" step="0.05"
                      value={personality.empathy}
                      onChange={(e) => setPersonality(prev => ({...prev, empathy: parseFloat(e.target.value)}))}
                      className="w-full h-1 bg-zinc-850 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>
                  {/* Caution */}
                  <div className="bg-zinc-950/40 p-3 rounded-lg border border-zinc-900/60">
                    <div className="flex justify-between mb-1.5">
                      <span className="text-zinc-400 font-medium">Refusal Caution</span>
                      <span className="text-indigo-400">{(personality.caution * 100).toFixed(0)}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="1" step="0.05"
                      value={personality.caution}
                      onChange={(e) => setPersonality(prev => ({...prev, caution: parseFloat(e.target.value)}))}
                      className="w-full h-1 bg-zinc-850 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>
                  {/* Creativity */}
                  <div className="bg-zinc-950/40 p-3 rounded-lg border border-zinc-900/60">
                    <div className="flex justify-between mb-1.5">
                      <span className="text-zinc-400 font-medium">Lateral Creativity</span>
                      <span className="text-indigo-400">{(personality.creativity * 100).toFixed(0)}%</span>
                    </div>
                    <input 
                      type="range" min="0" max="1" step="0.05"
                      value={personality.creativity}
                      onChange={(e) => setPersonality(prev => ({...prev, creativity: parseFloat(e.target.value)}))}
                      className="w-full h-1 bg-zinc-850 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>
                </div>
              </div>

            </section>

            {/* COLUMN RIGHT: STIMULUS INPUT & VIRTUAL CONSCIOUSNESS INNER MONOLOGUE */}
            <section className="lg:col-span-8 flex flex-col gap-6">
              
              {/* SENSORY PIPELINE TRIGGER */}
              <div className="glass-card p-5 shadow-xl relative overflow-hidden">
                <h2 className="text-xs font-bold tracking-wider text-zinc-100 uppercase mb-4 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-indigo-450" />
                  Sensory Affordance Input Pipeline (Multimodal)
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1">SELECT SENSORY MODALITY</label>
                    <select
                      value={stimulusType}
                      onChange={(e) => {
                        const val = e.target.value as StimulusType;
                        setStimulusType(val);
                        if (val === StimulusType.NOCICEPTIVE) {
                          setStimulusSource("High temp electrical warning or acute pain wire fault");
                          setStimulusMagnitude(0.9);
                        } else if (val === StimulusType.CHEMORECEPTOR) {
                          setStimulusSource("Pungent vinegar base and lead acid battery reactions detected");
                          setStimulusMagnitude(0.7);
                        } else {
                          setStimulusSource("Stylus pressure level nodes detected: physical drawing");
                          setStimulusMagnitude(0.8);
                        }
                      }}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
                    >
                      <option value={StimulusType.MECHANORECEPTOR}>MECHANORECEPTOR (Stylus & Pressure)</option>
                      <option value={StimulusType.NOCICEPTIVE}>NOCICEPTIVE (Pain & Extreme Heat)</option>
                      <option value={StimulusType.CHEMORECEPTOR}>CHEMORECEPTOR (Chemical Elements / Gas)</option>
                      <option value={StimulusType.COGNITIVE}>COGNITIVE (Text instruction or logic Doubt)</option>
                      <option value={StimulusType.MULTIMODAL}>MULTIMODAL (Combined Speech/Camera/Touch)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-400 mb-1">STIMULUS INTENSITY (MAGNITUDE)</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="range" min="0.1" max="1.0" step="0.05"
                        value={stimulusMagnitude}
                        onChange={(e) => setStimulusMagnitude(parseFloat(e.target.value))}
                        className="flex-1 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                      />
                      <span className="text-xs font-mono bg-zinc-950 border border-zinc-800 px-2.5 py-1.5 rounded-lg text-zinc-200">
                        {(stimulusMagnitude * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-mono text-zinc-400 mb-1">SPECIFIC STIMULUS DATA / METADATA SUMMARY</label>
                  <input
                    type="text"
                    value={stimulusSource}
                    onChange={(e) => setStimulusSource(e.target.value)}
                    placeholder="Describe what SAGE perceives (e.g. gum wrapper conductivity, hand drawing loop...)"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 font-mono"
                  />
                </div>

                <button
                  onClick={handlePulseTrigger}
                  disabled={isThinking || brainState === BrainState.COMATOSE}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold font-mono transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-indigo-950/20"
                >
                  {isThinking ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      SIMULATING CENTRAL NERVOUS VECTOR...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-white text-white" />
                      EMIT PULSE TO CENTRAL NERVOUS SYSTEM
                    </>
                  )}
                </button>
              </div>

              {/* SAGE'S NEURAL RESPONSES (GEMINI REAL-TIME COGNITION OUTPUT) */}
              <div className="glass-card p-5 shadow-xl flex flex-col gap-4 relative overflow-hidden">
                <h2 className="text-xs font-bold tracking-wider text-zinc-100 uppercase flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-indigo-400" />
                  Neuromorphic Consciousness HUD
                </h2>

                {/* FLOW LEVEL HUD AND WARNINGS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
                  <div className={`p-4 rounded-xl border ${phiInfo.isFlowState ? "bg-indigo-950/20 border-indigo-500/30" : "bg-zinc-900/40 border-zinc-800/80"}`}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-zinc-300">CONSCIOUSNESS FLOW (Φ)</span>
                      <span className={`text-sm font-bold ${phiInfo.isFlowState ? "text-indigo-400" : "text-amber-500"}`}>{phiInfo.value}</span>
                    </div>
                    {phiInfo.isFlowState ? (
                      <p className="text-[10px] text-indigo-300 leading-relaxed">
                        &gt;&gt; FLOW STATE ENGAGED. SAGE has unlocked high lateral thinking. Lateral logic rules (electrochemical dissolution, remote heliographs) are available.
                      </p>
                    ) : (
                      <p className="text-[10px] text-zinc-400 leading-relaxed">
                        &gt;&gt; STANDARD COGNITIVE PATTERNS. Consciousness ratio below 11.0 baseline. Boost dopamine or decrease sleep-stress variables to unlock higher creativity.
                      </p>
                    )}
                  </div>

                  <div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-900/60 flex flex-col justify-center">
                    <div className="flex items-center gap-2 font-bold mb-1 text-zinc-300">
                      <Activity className="w-4 h-4 text-indigo-400" />
                      ACTIVE RECONCILIATION CODES
                    </div>
                    <div className="text-[10px] text-zinc-500 flex flex-col gap-0.5">
                      <span>Reflex Withdrawal Rule: {neurochemistry.cortisol > 0.8 ? "🚨 ARMED AND ACTIVE" : "Inactive (Cortisol < 0.8)"}</span>
                      <span>Lateral Threshold Limit: {personality.caution > 0.7 ? "Strict Caution Bias" : "Creative Openness Allowed"}</span>
                      <span>Consolidation Engine: {brainState === BrainState.SLEEPING ? "Consolidating Working Memory" : "Awaiting sleep command"}</span>
                    </div>
                  </div>
                </div>

                {/* SAGE VOICE READOUTS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* INTERNAL MONOLOGUE */}
                  <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-4 flex flex-col min-h-[14rem]">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-2 text-xs font-mono">
                      <span className="text-indigo-400 font-bold flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-indigo-400" />
                        CNS INTERNAL MONOLOGUE
                      </span>
                      <span className="text-zinc-650 text-[10px]">Step-by-Step Cognitive Processing</span>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto text-xs font-mono text-zinc-300 leading-relaxed whitespace-pre-wrap">
                      {isThinking ? (
                        <div className="flex flex-col gap-2 p-1 text-indigo-400/50">
                          <span className="animate-pulse">&gt; Initializing neural thread vectors...</span>
                          <span className="animate-pulse delay-100">&gt; Querying neuromorphic knowledge layer...</span>
                          <span className="animate-pulse delay-200">&gt; Recalculating chemical formulas and bonds...</span>
                        </div>
                      ) : activeReasoning ? (
                        activeReasoning
                      ) : (
                        <span className="text-zinc-600 block italic leading-relaxed">SAGE is resting in absolute silence. Trigger a sensory stimulus pulse in the pipeline above to start her internal thoughts.</span>
                      )}
                    </div>
                  </div>

                  {/* VOCAL DIALOGUE */}
                  <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-4 flex flex-col min-h-[14rem]">
                    <div className="flex items-center justify-between border-b border-zinc-900 pb-2 mb-2 text-xs font-mono">
                      <span className="text-indigo-400 font-bold flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5 text-indigo-400" />
                        VOCAL CORTEX (SPEECH OUTPUT)
                      </span>
                      <span className="text-zinc-650 text-[10px]">Character Dialog Output</span>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto text-xs text-zinc-100 leading-relaxed flex flex-col justify-between">
                      <div className="whitespace-pre-wrap font-sans">
                        {isThinking ? (
                          <span className="text-indigo-400/55 italic animate-pulse">SAGE is preparing a conceptual response dialogue...</span>
                        ) : activeDialogue ? (
                          <p className="before:content-['“'] after:content-['”'] font-medium text-zinc-200 leading-relaxed">
                            {activeDialogue}
                          </p>
                        ) : (
                          <span className="text-zinc-650 block italic">Awaiting dialogue generation...</span>
                        )}
                      </div>

                      {activeDialogue && !isThinking && (
                        <div className="mt-4 pt-2 border-t border-zinc-900 flex justify-between items-center">
                          <span className="text-[10px] text-zinc-500 font-mono">Dialect tone: {neurochemistry.cortisol > 0.6 ? "High Stress/Punchy" : "Calm & Scientific Exploration"}</span>
                          <button 
                            onClick={() => copyToClipboard(activeDialogue, "dialogue")}
                            className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1 text-[11px] font-mono transition-colors"
                          >
                            {copyCodeSuccess === "dialogue" ? <Check className="w-3" /> : <Copy className="w-3" />}
                            Copy Speech
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>

              {/* DISSOCIATIVE CYCLES / SLEEP DREAMING LOG */}
              <div className="glass-card p-5 shadow-xl relative overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xs font-bold tracking-wider text-zinc-100 uppercase flex items-center gap-2">
                    <Moon className="w-4 h-4 text-purple-400/80" />
                    Sleep dreaming & Synaptic Consolidation log
                  </h2>
                  <span className="text-[10px] font-mono bg-indigo-950/40 border border-indigo-900/60 px-2 py-0.5 rounded text-indigo-400">
                    {brainState === BrainState.SLEEPING ? "ACTIVE DREAM LOOP" : "Standby (requires SLEEPING mode)"}
                  </span>
                </div>

                <div className="max-h-40 overflow-y-auto bg-zinc-950 p-4 rounded-xl border border-zinc-900 font-mono text-[11px] text-zinc-400 flex flex-col gap-2">
                  {brainState === BrainState.SLEEPING ? (
                    dreamLog.map((log, i) => (
                      <div key={i} className="border-l-2 border-indigo-500 pl-2 py-0.5">
                        <span className="text-indigo-400/80">{new Date().toLocaleTimeString()}</span> - {log}
                      </div>
                    ))
                  ) : (
                    <div className="text-zinc-650 block italic text-center py-4">
                      SAGE is currently AWAKE. Turn SAGE to "SLEEPING" Mode above to begin her micro-dream simulation loop and synaptic pruning logs.
                    </div>
                  )}
                </div>
              </div>

              {/* STIMULUS TIMELINE HISTORY */}
              <div className="glass-card p-5 shadow-xl relative overflow-hidden">
                <h2 className="text-xs font-bold tracking-wider text-zinc-100 uppercase mb-4 flex items-center gap-2">
                  <History className="w-4 h-4 text-zinc-400" />
                  Sensory Stimulus Impulse History Ledger
                </h2>

                <div className="max-h-32 overflow-y-auto font-mono text-[11px] text-zinc-400 flex flex-col gap-2">
                  {stimulusLog.length === 0 ? (
                    <span className="italic text-zinc-650 py-2 block">No sensory impulses registered yet in this session.</span>
                  ) : (
                    stimulusLog.map((log, i) => (
                      <div key={i} className="flex justify-between items-center border-b border-zinc-900 pb-1.5 mb-1 text-zinc-400">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${
                            log.type === StimulusType.NOCICEPTIVE ? "bg-rose-500" : "bg-indigo-500"
                          }`} />
                          <span className="text-zinc-300 font-bold">{log.type}</span>
                          <span>- {log.source}</span>
                        </div>
                        <span className="text-[10px] text-zinc-550 font-mono">{(log.magnitude * 100).toFixed(0)}% Int</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </section>

          </div>
        )}

        {/* TAB 2: PROJSCAN CODE ARCHITECT */}
        {activeTab === "scanner" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* LEFT BAR: DIRECTORY LIST AND STATS */}
            <section className="lg:col-span-4 flex flex-col gap-6">
              
              {/* FILE EXPLORER */}
              <div className="glass-card p-5 shadow-xl relative overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xs font-bold tracking-wider text-zinc-100 uppercase flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-indigo-400" />
                    Projscan File Explorer
                  </h2>
                  <div className="flex gap-1.5">
                    <button 
                      onClick={() => {
                        setIsImportMode(!isImportMode);
                        setIsAddingFile(false);
                      }}
                      className={`p-1.5 px-2.5 rounded-lg text-xs font-medium flex items-center gap-1 transition-all cursor-pointer ${
                        isImportMode 
                          ? "bg-indigo-950/80 text-indigo-400 border border-indigo-800/40 font-bold" 
                          : "bg-zinc-900 h-8 hover:bg-zinc-850 border border-zinc-800 text-zinc-300"
                      }`}
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isImportingGithub ? "animate-spin" : ""}`} />
                      Import Git
                    </button>
                    <button 
                      onClick={() => {
                        setIsAddingFile(!isAddingFile);
                        setIsImportMode(false);
                      }}
                      className={`p-1.5 px-2.5 rounded-lg text-xs font-medium flex items-center gap-1 transition-all cursor-pointer ${
                        isAddingFile 
                          ? "bg-indigo-950/80 text-indigo-400 border border-indigo-800/40 font-bold" 
                          : "bg-zinc-900 h-8 hover:bg-zinc-850 border border-zinc-800 text-zinc-300"
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      New file
                    </button>
                  </div>
                </div>

                {isImportMode && (
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 flex flex-col gap-3 mb-4 font-mono text-xs">
                    <div>
                      <label className="block text-zinc-400 mb-1 font-bold flex items-center gap-1">
                        <span>☁️ PUBLIC GITHUB URL</span>
                      </label>
                      <input 
                        type="text" 
                        value={githubUrl} 
                        onChange={(e) => setGithubUrl(e.target.value)}
                        placeholder="e.g. TransformerOptimus/SuperAGI"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2.5 py-2 text-xs text-zinc-205 focus:border-indigo-500 outline-none text-zinc-300"
                      />
                    </div>
                    {githubError && (
                      <div className="p-2 border border-rose-900/45 bg-rose-950/20 text-rose-450 rounded text-[10px] whitespace-pre-wrap leading-relaxed">
                        ⚠️ {githubError}
                      </div>
                    )}
                    <div className="flex gap-2">
                      <button
                        onClick={handleImportGithub}
                        disabled={isImportingGithub}
                        className={`flex-1 py-1.5 font-medium rounded-lg flex items-center justify-center gap-1 text-white bg-indigo-600 hover:bg-indigo-500 transition-all text-xs cursor-pointer ${
                          isImportingGithub ? "opacity-60 cursor-not-allowed" : ""
                        }`}
                      >
                        {isImportingGithub ? (
                          <>
                            <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin mr-1" />
                            Fetching...
                          </>
                        ) : (
                          "Import Repo"
                        )}
                      </button>
                      <button
                        onClick={() => {
                          setIsImportMode(false);
                          setGithubError(null);
                        }}
                        disabled={isImportingGithub}
                        className="flex-1 py-1.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 rounded-lg text-xs cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {isAddingFile && (
                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 flex flex-col gap-3 mb-4 font-mono text-xs">
                    <div>
                      <label className="block text-zinc-400 mb-1">FILE NAME</label>
                      <input 
                        type="text" value={newFileName} 
                        onChange={(e) => setNewFileName(e.target.value)}
                        placeholder="MainActivity.kt"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-zinc-200"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-400 mb-1">DOCK PATH</label>
                      <input 
                        type="text" value={newFilePath} 
                        onChange={(e) => setNewFilePath(e.target.value)}
                        placeholder="com/sage/brain/MainActivity.kt"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-zinc-200"
                      />
                    </div>
                    <div>
                      <label className="block text-zinc-400 mb-1">CODE CONTENT</label>
                      <textarea
                        value={newFileContent}
                        onChange={(e) => setNewFileContent(e.target.value)}
                        placeholder="package com.sage.brain..."
                        rows={4}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-2 py-1.5 text-xs text-zinc-200"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={handleAddCustomFile}
                        className="flex-1 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg"
                      >
                        Add File
                      </button>
                      <button
                        onClick={() => setIsAddingFile(false)}
                        className="flex-1 py-1.5 bg-zinc-900 hover:bg-zinc-850 text-zinc-400 rounded-lg"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-1.5 max-h-80 overflow-y-auto">
                  {scannedFiles.map((file, i) => (
                    <div
                      key={file.path}
                      onClick={() => setSelectedFile(file)}
                      className={`flex justify-between items-center p-2 px-3 rounded-lg border text-xs font-mono cursor-pointer transition-all ${
                        selectedFile?.path === file.path
                          ? "bg-indigo-950/40 border-indigo-500/30 text-indigo-400"
                          : "bg-zinc-950/50 border border-transparent text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Code className="w-3.5 h-3.5 flex-shrink-0" />
                        <div className="truncate">
                          <span className="text-white font-semibold">{file.name}</span>
                          <span className="text-[10px] text-zinc-500 block truncate">{file.path}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <span className="text-[10px] text-zinc-500">{file.size} ch</span>
                        {/* Allow deleting non-preloaded files */}
                        {![
                          "CentralNervousSystem.kt",
                          "SageAIBrain.kt",
                          "PersonalityProfile.kt",
                          "NeuroChemicalEnvironment.kt"
                        ].includes(file.name) && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteFile(file.path);
                            }}
                            className="p-1 text-rose-500 hover:text-rose-400 hover:bg-zinc-900 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ESTIMATED PROMPT TOKENS STATISTICS */}
              <div className="glass-card p-5 shadow-xl relative overflow-hidden">
                <h2 className="text-xs font-bold tracking-wider text-zinc-100 uppercase mb-4 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-indigo-400" />
                  Codebase Metrics & Statistics
                </h2>

                <div className="flex flex-col gap-3 font-mono text-xs text-zinc-350">
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span>Total Target Files:</span>
                    <span className="font-bold text-zinc-200">{codebaseStats.filesCount}</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span>Total Code Characters:</span>
                    <span className="font-bold text-zinc-200">{codebaseStats.characters}</span>
                  </div>
                  <div className="flex justify-between border-b border-zinc-900 pb-2">
                    <span>Estimated Prompt Tokens:</span>
                    <span className="font-bold text-indigo-400">{codebaseStats.estimatedTokens}</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 italic">
                    Token approximations are based on average GPT/Gemini vocabularies (approx. 4 characters per token).
                  </p>

                  <div className="flex flex-col gap-2 mt-2">
                    <button
                      onClick={() => {
                        copyToClipboard(consolidatedBundle, "bundle");
                        setCopiedBundle(true);
                        setTimeout(() => setCopiedBundle(false), 2000);
                      }}
                      className="w-full py-2 bg-zinc-950 hover:bg-zinc-900 border border-zinc-850 rounded-xl text-xs font-bold text-zinc-300 flex justify-center items-center gap-1.5 transition-all"
                    >
                      {copiedBundle ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      {copiedBundle ? "PROMPT BUNDLE COPIED!" : "COPY CONSOLIDATED PROMPT BUNDLE"}
                    </button>
                    <span className="text-[10px] text-center text-zinc-550">
                      Formats all files as a single copy-pasteable context structured for AI reasoning.
                    </span>
                  </div>
                </div>
              </div>

            </section>

            {/* RIGHT COLUMN: ACTIVE FILE VIEWER & AI CODE DIAGNOZER OVERVIEW */}
            <section className="lg:col-span-8 flex flex-col gap-6">
              
              {/* FILE CONTENT VIEWER */}
              {selectedFile ? (
                <div className="glass-card p-5 shadow-xl flex flex-col">
                  <div className="flex justify-between items-center border-b border-zinc-850 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <FileCode className="w-5 h-5 text-indigo-400" />
                      <div>
                        <span className="text-zinc-100 font-mono font-bold block text-sm">{selectedFile.name}</span>
                        <span className="text-xs text-zinc-400 font-mono">{selectedFile.path}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => copyToClipboard(selectedFile.content, selectedFile.name)}
                      className="text-indigo-400 hover:text-indigo-300 text-xs font-mono flex items-center gap-1 transition-colors"
                    >
                      {copyCodeSuccess === selectedFile.name ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      Copy Content
                    </button>
                  </div>

                  <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 overflow-x-auto max-h-[22rem] font-mono text-xs">
                    <pre className="text-zinc-300 leading-relaxed whitespace-pre font-mono">
                      <code>
                        {selectedFile.content}
                      </code>
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="glass-card p-6 text-center text-zinc-500 font-mono text-xs italic">
                  Select a Kotlin/TypeScript source file from ProjScan Explorer to view.
                </div>
              )}

              {/* AI GLOBAL DIRECTORY ARCHITECT AUDIT */}
              <div className="glass-card p-5 shadow-xl flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-zinc-850 pb-3">
                  <div>
                    <h3 className="text-xs font-bold tracking-wider text-zinc-100 uppercase flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4 text-indigo-400" />
                      Dynamic Codebase Scanning & Diagram generation
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Invokes Gemini to inspect your active repository folder, spotting memory leaks and outputting Mermaid charts.
                    </p>
                  </div>

                  <button
                    onClick={runCodebaseAudit}
                    disabled={isScanning || scannedFiles.length === 0}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold font-mono transition-all disabled:opacity-40 flex items-center gap-2 shadow-lg shadow-indigo-950/20"
                  >
                    {isScanning ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        AUDITING ARCHITECTURE...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        ANALYZE CODE WITH AI
                      </>
                    )}
                  </button>
                </div>

                {scanResult && !isScanning && (
                  <div className="flex border-b border-zinc-900 pb-2 mb-1 gap-1.5">
                    <button
                      onClick={() => setScannerResultView("analysis")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                        scannerResultView === "analysis"
                          ? "bg-indigo-950/40 text-indigo-400 border border-indigo-800/40"
                          : "text-zinc-400 hover:text-zinc-200 border border-transparent"
                      }`}
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      Codebase Analysis Summary
                    </button>
                    <button
                      onClick={() => setScannerResultView("diagram")}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                        scannerResultView === "diagram"
                          ? "bg-indigo-950/40 text-indigo-400 border border-indigo-800/40"
                          : "text-zinc-400 hover:text-zinc-200 border border-transparent"
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      Interactive Call Sequence Schema
                    </button>
                  </div>
                )}

                <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900 min-h-[16rem]">
                  {isScanning ? (
                    <div className="flex flex-col gap-2 font-mono text-xs p-2 text-indigo-400/50">
                      <span className="animate-pulse">&gt; Crawling directory absolute files map...</span>
                      <span className="animate-pulse delay-100">&gt; Estimating BPE token boundaries...</span>
                      <span className="animate-pulse delay-200">&gt; Evaluating leak hazards in Kotlin flow bindings...</span>
                      <span className="animate-pulse delay-300">&gt; Drafting reactive flowcharts and sequence diagrams...</span>
                    </div>
                  ) : scanResult ? (
                    scannerResultView === "analysis" ? (
                      <div className="text-xs leading-relaxed text-zinc-300 whitespace-pre-wrap font-sans">
                        {scanResult}
                      </div>
                    ) : (
                      <div className="mt-1">
                        {sequenceDiagram ? (
                          <MermaidViewer code={sequenceDiagram} />
                        ) : (
                          <div className="text-zinc-500 font-mono text-xs italic text-center py-10">
                            No sequence diagram was generated for this scan. Check your file interdependencies and run the scan again.
                          </div>
                        )}
                      </div>
                    )
                  ) : (
                    <div className="flex flex-col items-center justify-center py-10 text-center gap-2">
                      <Code className="w-8 h-8 text-zinc-700" />
                      <span className="text-zinc-500 font-mono text-xs italic">No scan has been run during this workspace session. Click the "ANALYZE CODE WITH AI" button above!</span>
                    </div>
                  )}
                </div>
              </div>

            </section>

          </div>
        )}

        {/* TAB 3: PROMPT BLUEPRINTS REPOSITORY */}
        {activeTab === "prompts" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* LEFT COLUMN: CURATED PROMPTS GRID LIST */}
            <section className="lg:col-span-5 flex flex-col gap-6">
              
              <div className="glass-card p-5 shadow-xl">
                <h2 className="text-xs font-bold tracking-wider text-zinc-100 uppercase mb-1 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-400" />
                  Prompt Templates Gallery
                </h2>
                <p className="text-xs text-zinc-400 mb-4 font-mono">
                  Sourced from curated system instructions of models to explore performance optimization formats.
                </p>

                <div className="flex flex-col gap-3">
                  {prompts.map((prompt) => (
                    <div
                      key={prompt.id}
                      onClick={() => setSelectedPrompt(prompt)}
                      className={`p-4 rounded-xl border cursor-pointer text-xs transition-all ${
                        selectedPrompt.id === prompt.id
                          ? "bg-indigo-950/20 border-indigo-500 text-white"
                          : "bg-zinc-950/50 border-zinc-900 text-zinc-300 hover:bg-zinc-900"
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-zinc-200 tracking-wide">{prompt.title}</span>
                        <span className="text-[9px] bg-zinc-900 font-mono px-2 py-0.5 rounded text-indigo-400 border border-zinc-800">
                          {prompt.category}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400">{prompt.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* OPTIMIZER CONTROL STATION */}
              <div className="glass-card p-5 shadow-xl">
                <h2 className="text-xs font-bold tracking-wider text-zinc-100 uppercase mb-4 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-indigo-400" />
                  Prompt Optimization Station
                </h2>

                <div className="flex flex-col gap-3">
                  <div>
                    <label className="block text-[11.5px] font-mono text-zinc-400 mb-1">TARGET CHAT / MODEL AGENT INTENT ROLE</label>
                    <select
                      value={promptCategory}
                      onChange={(e) => setPromptCategory(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-3 py-2 text-xs text-zinc-300 font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    >
                      <option value="General Assistant">General Assistant</option>
                      <option value="Kotlin/Android Developer">Kotlin/Android Developer</option>
                      <option value="Technical Copywriter">Technical Copywriter</option>
                      <option value="Scientific Researcher">Scientific Researcher</option>
                      <option value="Cybersecurity Auditor">Cybersecurity Auditor</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11.5px] font-mono text-zinc-400 mb-1">WRITE BASAL PROMPT IDEA OR SYSTEM RULE</label>
                    <textarea
                      value={promptInput}
                      onChange={(e) => setPromptInput(e.target.value)}
                      rows={5}
                      placeholder="Write your basic idea here..."
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-3 text-xs text-zinc-200 placeholder-zinc-650 font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <button
                    onClick={handleOptimizePrompt}
                    disabled={isOptimizing || !promptInput.trim()}
                    className="w-full py-2 bg-indigo-600 hover:bg-indigo-505 text-white rounded-xl text-xs font-bold font-mono transition-all disabled:opacity-40 flex items-center justify-center gap-2 shadow-lg shadow-indigo-950/20"
                  >
                    {isOptimizing ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        COMPILING HYBRID RULES PROMPT...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        OPTIMIZE SECURE SYSTEM PROMPT
                      </>
                    )}
                  </button>
                </div>
              </div>

            </section>

            {/* RIGHT COLUMN: DETAILED PROMPT VIEW AND OPTIMIZATION RESULTS */}
            <section className="lg:col-span-12 lg:xl:col-span-7 flex flex-col gap-6 lg:col-start-6 lg:col-end-13 lg:row-start-1">
              
              {/* SELECTED PROMPT SYSTEM CARD DISPLAY */}
              <div className="glass-card p-5 shadow-xl flex flex-col">
                <div className="flex justify-between items-center border-b border-zinc-850 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-indigo-400" />
                    <div>
                      <h3 className="text-zinc-100 font-bold text-sm">{selectedPrompt.title}</h3>
                      <p className="text-xs text-zinc-400">{selectedPrompt.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(selectedPrompt.promptText, selectedPrompt.id)}
                    className="text-indigo-400 hover:text-indigo-350 text-xs font-mono flex items-center gap-1 transition-colors"
                  >
                    {copyCodeSuccess === selectedPrompt.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    Copy Prompt Text
                  </button>
                </div>

                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-900 font-mono text-xs">
                  <pre className="text-zinc-300 leading-relaxed whitespace-pre-wrap font-mono">
                    <code>
                      {selectedPrompt.promptText}
                    </code>
                  </pre>
                </div>
              </div>

              {/* REAL-TIME PRO-OPTIMIZED OUTPUT HUD */}
              <div className="glass-card p-5 shadow-xl flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-zinc-850 pb-3">
                  <div>
                    <h3 className="text-xs font-bold tracking-wider text-zinc-100 uppercase flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-indigo-400" />
                      Optimized Professional System Instruction Block
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      The prompt, rewritten with strict constraint limits, positive & negative decorators, and thought tags.
                    </p>
                  </div>

                  {optimizedOutput && (
                    <button
                      onClick={() => copyToClipboard(optimizedOutput, "optimized")}
                      className="text-indigo-400 hover:text-indigo-350 text-xs font-mono flex items-center gap-1 transition-colors"
                    >
                      {copyCodeSuccess === "optimized" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      Copy Result
                    </button>
                  )}
                </div>

                <div className="bg-zinc-950 p-5 rounded-xl border border-zinc-900 min-h-[14rem] font-mono text-xs text-zinc-300">
                  {isOptimizing ? (
                    <div className="flex flex-col gap-2 font-mono text-xs p-2 text-indigo-400/50">
                      <span className="animate-pulse">&gt; Parsing baseline intent structure...</span>
                      <span className="animate-pulse delay-100">&gt; Standardizing system constraints...</span>
                      <span className="animate-pulse delay-200">&gt; Injecting structural boundaries and markdown rules...</span>
                    </div>
                  ) : optimizedOutput ? (
                    <div className="whitespace-pre-wrap leading-relaxed">
                      {optimizedOutput}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-10 text-center gap-2">
                      <Terminal className="w-8 h-8 text-zinc-750" />
                      <span className="text-zinc-500 font-mono text-xs italic">Submit your prompt idea using the optimizer parameters inside the panel to the left.</span>
                    </div>
                  )}
                </div>
              </div>

            </section>

          </div>
        )}

        {/* TAB 4: NEURAL MEMORY (KNOWLEDGE GRAPH) */}
        {activeTab === "memory" && (
          <NeuralMemoryGraph 
            stimulusLog={stimulusLog} 
            neurochemistry={neurochemistry} 
          />
        )}

      </main>

      {/* FOOTER BLOCK */}
      <footer className="bg-zinc-950/60 border-t border-zinc-900 p-6 text-center text-xs text-zinc-500 mt-auto font-mono">
        <p className="max-w-2xl mx-auto leading-relaxed">
          Sage AI neuromorphic simulator is based on simulated CNS design rules. Token counts computed in Projscan adhere to average vocabulary partitions. All models run on Gemini server-client proxies safely.
        </p>
      </footer>

    </div>
  );
}
