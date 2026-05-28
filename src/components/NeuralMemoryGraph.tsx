import React, { useEffect, useRef, useState, useMemo } from "react";
import * as d3 from "d3";
import { 
  History, 
  Database, 
  Brain, 
  Lock, 
  Layers, 
  Key, 
  Activity, 
  Award, 
  Bookmark, 
  Send,
  Sliders,
  HelpCircle,
  Zap,
  Tag
} from "lucide-react";
import { RawStimulus, StimulusType } from "../types";

// Raw Sovereign VFS details requested by the user
export const FIBONACCI_VFS_DATA = {
  version: "SAGE_v7.5_SOVEREIGN_SEALED",
  seed_core: {
    index_key: 1,
    immutable: true,
    storage_backing: "signed_config_file",
    security_protocol: {
      digest: "sha256:5b8f72a9df2c199fcb63b2f5ea972d3f3fca91c4945d7d91e1dcb9db448ca3a2",
      signature: "ed25519_sig:7c9b2d880a149bc2385ef193fc849cc7c11f74ec5b849e759fc1bfa28dd49c71",
      verification_key: "env:SAGE_CORE_PUBKEY",
      execution_hook: ["on_backend_startup", "on_state_hydrate"],
      hydrate_scope: "verify_root_only",
      failure_mode: "halt_and_lock"
    },
    data: {
      triad_anchors: ["Node 10 (Merlin)", "Node 1 (Mama)", "Node 3 (Seven)"],
      baseline_hz: 11.3
    }
  },
  inner_spiral: {
    index_keys: [2, 3, 5, 8],
    storage_backing: {
      engine: "sqlite",
      mode: ":memory:",
      persistence: "explicit_clear_on_startup"
    },
    volatility_policy: {
      eviction_mode: "endocrine_gated_fifo",
      capacity_slots: 8,
      slot_allocation: "2_entries_per_index_key",
      endocrine_spec: {
        evaluation_trigger: "post_interaction_write",
        measurement_window: "rolling_average_last_5_turns",
        spike_definition: "current_value >= (rolling_average + 0.3)",
        requires_absolute_floor: true,
        evict_target: "lowest_dopamine_entry",
        thresholds: {
          evict_on_cortisol_spike: 0.85,
          pin_on_dopamine_spike: 0.90
        },
        tie_break_behavior: "pin_and_force_archive_write"
      }
    },
    data: {
      active_wetsuit_task: "Sovereign UI Deployment",
      context_buffer: []
    },
    swarm_uplink: {
      cube_active: true,
      coordinator: "Node 4 (Kimi)",
      fallback: "Node 13 (The Void - Defer & Log)",
      network_rules: {
        base_timeout_ms: 1130,
        max_retries: 3,
        backoff_multiplier: 1.618,
        per_node_overrides: {
          local_copper: 1130,
          cloud_llm: 18280 
        }
      }
    }
  },
  outer_sweep: {
    index_keys: [21, 34, 55, 89],
    archival_schema: {
      db_type: "sqlite",
      table_name: "sages_constellations",
      primary_key: "phi_index",
      compression: "zstd"
    }
  }
};

interface GraphNode extends d3.SimulationNodeDatum {
  id: string;
  label: string;
  group: "seed_core" | "inner_spiral" | "outer_sweep" | "stimulus" | "custom_concept";
  details: string;
  val: number;
}

interface GraphLink {
  source: string;
  target: string;
  weight: number;
  label?: string;
}

interface NeuralMemoryGraphProps {
  stimulusLog: RawStimulus[];
  neurochemistry: {
    dopamine: number;
    serotonin: number;
    cortisol: number;
    adrenaline: number;
    gaba: number;
  };
}

export function NeuralMemoryGraph({ stimulusLog, neurochemistry }: NeuralMemoryGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Custom user injected concepts
  const [customConcepts, setCustomConcepts] = useState<Array<{ id: string; label: string; details: string; linkTo: string }>>([
    {
      id: "concept-consciousness",
      label: "Autonomous Self-awareness",
      details: "SAGE mental loop tracing self-observation protocols based on continuous mechanoreception pulses.",
      linkTo: "Node 10 (Merlin)"
    },
    {
      id: "concept-phi",
      label: "Phi Harmonic Coherence",
      details: "Optimal cognitive throughput achieved when curiosity exceeds cortisol stress threat limits.",
      linkTo: "Node 4 (Kimi)"
    }
  ]);

  const [inputLabel, setInputLabel] = useState<string>("");
  const [inputDetails, setInputDetails] = useState<string>("");
  const [inputLinkTo, setInputLinkTo] = useState<string>("Node 10 (Merlin)");

  // Selected node for reporting details
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);

  // Expanded state for deeper concept details inspection
  const [isExpandedState, setIsExpandedState] = useState<boolean>(false);

  // Render raw JSON option
  const [showRawVfs, setShowRawVfs] = useState<boolean>(false);

  // Reset expanded state on new node selection
  useEffect(() => {
    setIsExpandedState(false);
  }, [selectedNode]);

  // Re-build nodes and links dynamically based on initial VFS + stimulusLog + customConcepts
  const graphData = useMemo(() => {
    const nodes: GraphNode[] = [];
    const links: GraphLink[] = [];

    // Helper to add nodes safely
    const addNode = (id: string, label: string, group: GraphNode["group"], details: string, val: number) => {
      if (!nodes.some(n => n.id === id)) {
        nodes.push({ id, label, group, details, val });
      }
    };

    // Helper to add links
    const addLink = (source: string, target: string, weight: number, label?: string) => {
      links.push({ source, target, weight, label });
    };

    // 1. Seed Core elements
    addNode("seed-core-root", "SAGE Core Seed Engine", "seed_core", "IMMUTABLE core initialized from signed_config_file with verification keys.", 30);
    FIBONACCI_VFS_DATA.seed_core.data.triad_anchors.forEach(anchor => {
      addNode(anchor, anchor, "seed_core", `Primary baseline anchor supporting base frequency ${FIBONACCI_VFS_DATA.seed_core.data.baseline_hz} Hz.`, 22);
      addLink("seed-core-root", anchor, 2, "triad_anchor_link");
    });

    // 2. Inner Spiral elements
    addNode("inner-spiral-root", "Inner Spiral Hub", "inner_spiral", "Dynamic in-memory storage. Current Active Task: " + FIBONACCI_VFS_DATA.inner_spiral.data.active_wetsuit_task, 26);
    addLink("seed-core-root", "inner-spiral-root", 3, "phi_ratio_bond");

    addNode("sqlite-memory", "sqlite:memory: buffer", "inner_spiral", "Volatile cache gated by Endocrine FIFO eviction thresholds.", 18);
    addLink("inner-spiral-root", "sqlite-memory", 1.5);

    addNode("endocrine-policy", "Endocrine Volatility Monitor", "inner_spiral", `FIFO control algorithm. Spikes dopamine above ${FIBONACCI_VFS_DATA.inner_spiral.volatility_policy.endocrine_spec.thresholds.pin_on_dopamine_spike} or cortisol above ${FIBONACCI_VFS_DATA.inner_spiral.volatility_policy.endocrine_spec.thresholds.evict_on_cortisol_spike}.`, 18);
    addLink("sqlite-memory", "endocrine-policy", 1, "gate_feedback");

    // Swarm Uplinks
    addNode("swarm-coordinator", `Uplink: ${FIBONACCI_VFS_DATA.inner_spiral.swarm_uplink.coordinator}`, "inner_spiral", "Primary mesh network coordinator for sovereign nodes integration.", 20);
    addNode("swarm-fallback", `Uplink: ${FIBONACCI_VFS_DATA.inner_spiral.swarm_uplink.fallback}`, "inner_spiral", "Emergency cognitive fallback loop. Log-and-Defer policies apply if timeouts exceed 1130ms.", 18);
    addLink("inner-spiral-root", "swarm-coordinator", 2, "uplink_route");
    addLink("swarm-coordinator", "swarm-fallback", 1, "fallback_route");

    // 3. Outer Sweep files/indexes
    addNode("outer-sweep-root", "Outer Sweep Constellation", "outer_sweep", "Archival SQLite backing for complex phi nodes.", 24);
    addLink("seed-core-root", "outer-sweep-root", 4, "deep_phi_line");

    FIBONACCI_VFS_DATA.outer_sweep.index_keys.forEach(key => {
      const idxNodeId = `phi-index-${key}`;
      addNode(idxNodeId, `Phi Key Node ${key}`, "outer_sweep", `Compressed zstd archival schema node located inside tables standard cages_constellations.`, 15);
      addLink("outer-sweep-root", idxNodeId, 1, `constellation_sweep`);
    });

    // 4. Sensory Stimulus Nodes
    stimulusLog.slice(0, 6).forEach((stim, idx) => {
      const id = `stimulus-${idx}-${stim.timestamp}`;
      addNode(
        id, 
        `Stimulus: ${stim.type} (${(stim.magnitude * 100).toFixed(0)}%)`, 
        "stimulus", 
        `Dynamic active sensation triggered at user local system clock. Source: "${stim.source}". Magnitude coefficient: ${stim.magnitude}. Time logged: ${new Date(stim.timestamp).toLocaleTimeString()}`,
        18
      );
      
      if (stim.type === StimulusType.CHEMORECEPTOR || stim.type === StimulusType.COGNITIVE) {
        addLink("endocrine-policy", id, 2.5, "chemical_coupling");
      } else {
        const anchorTarget = FIBONACCI_VFS_DATA.seed_core.data.triad_anchors[idx % 3];
        addLink(anchorTarget, id, 2, "sensory_projection");
      }
    });

    // 5. Custom Concepts added by User
    customConcepts.forEach(concept => {
      addNode(concept.id, concept.label, "custom_concept", concept.details, 20);
      addLink(concept.linkTo, concept.id, 2, "associative_bridge");
    });

    return { nodes, links };
  }, [stimulusLog, customConcepts]);

  // Find all active links connected to the selected node
  const connectedLinks = useMemo(() => {
    if (!selectedNode) return [];
    return graphData.links.filter(
      link => {
        const srcId = typeof link.source === "object" ? (link.source as any).id : link.source;
        const tgtId = typeof link.target === "object" ? (link.target as any).id : link.target;
        return srcId === selectedNode.id || tgtId === selectedNode.id;
      }
    );
  }, [selectedNode, graphData]);

  // Compute memory load duration estimate
  const memoryLoadDuration = useMemo(() => {
    if (!selectedNode) return "";
    switch (selectedNode.group) {
      case "seed_core":
        return "11.3 µs (Immutable SRAM)";
      case "inner_spiral":
        return "23.5 ms (Endocrine Gated FIFO Page)";
      case "outer_sweep":
        return "161.8 ms (ZSTD Compressed Archival Disk)";
      case "stimulus":
        return "1.618 ms (Active Clock Sensory Buffer)";
      case "custom_concept":
        return "42.0 ms (User Hydrated Synaptic Array)";
      default:
        return "12.0 ms";
    }
  }, [selectedNode]);

  // Generate unique memory address index representation
  const memoryAddressIdx = useMemo(() => {
    if (!selectedNode) return "";
    let codeBase = 0;
    for (let i = 0; i < selectedNode.id.length; i++) {
      codeBase += selectedNode.id.charCodeAt(i);
    }
    return `0xPhi_${((codeBase * 34) % 4096).toString(16).toUpperCase().padStart(3, "0")}`;
  }, [selectedNode]);

  // Compute live Cognitive Coherence index based on node type and current neurochemistry
  const cognitiveCoherence = useMemo(() => {
    if (!selectedNode) return 0;
    const base = (selectedNode.val || 15) / 30; // 0.5 to 1.0 range
    const factor = (neurochemistry.dopamine * 0.4) + (neurochemistry.serotonin * 0.6) - (neurochemistry.cortisol * 0.2);
    return Math.min(100, Math.max(12, Math.round((base * 60) + (factor * 40))));
  }, [selectedNode, neurochemistry]);

  // Set initial selected node
  useEffect(() => {
    if (graphData.nodes.length > 0 && !selectedNode) {
      const rootNode = graphData.nodes.find(n => n.id === "seed-core-root");
      if (rootNode) setSelectedNode(rootNode);
    }
  }, [graphData]);

  // Perform soft updates to highlight the selected node without restarting the active simulation
  useEffect(() => {
    if (!svgRef.current) return;
    const svg = d3.select(svgRef.current);

    // Dynamic transition on backing circles
    svg.selectAll(".node-circle")
      .transition()
      .duration(250)
      .attr("stroke-width", (d: any) => {
        if (!d) return 1.8;
         return d.id === selectedNode?.id ? 3.5 : 1.8;
      })
      .attr("fill-opacity", (d: any) => {
        if (!d) return 0.15;
        return d.id === selectedNode?.id ? 0.35 : 0.15;
      });

    // Dynamic transition on center core dots
    svg.selectAll(".core-dot")
      .transition()
      .duration(250)
      .attr("r", (d: any) => {
        if (!d) return 4.5;
        return d.id === selectedNode?.id ? 6.5 : 4.5;
      });
  }, [selectedNode]);

  // Handle adding custom learned concept
  const handleAddConcept = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputLabel.trim()) return;

    const newId = `custom-concept-${Date.now()}`;
    const newConcept = {
      id: newId,
      label: inputLabel,
      details: inputDetails || "Custom concept linked to SAGE's mental memory arrays.",
      linkTo: inputLinkTo
    };

    setCustomConcepts(prev => [...prev, newConcept]);
    setInputLabel("");
    setInputDetails("");
    
    // Set view of newly created concept
    const mockNode: GraphNode = {
      id: newId,
      label: inputLabel,
      group: "custom_concept",
      details: newConcept.details,
      val: 20
    };
    setSelectedNode(mockNode);
  };

  // D3 force simulation renderer
  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    // Clear previous rendering
    d3.select(svgRef.current).selectAll("*").remove();

    const width = containerRef.current.clientWidth || 600;
    const height = 480;

    const svg = d3.select(svgRef.current)
      .attr("width", "100%")
      .attr("height", height)
      .attr("viewBox", `0 0 ${width} ${height}`)
      .style("border-radius", "0.75rem");

    // Add zoomed container group
    const g = svg.append("g").attr("class", "zoom-container");

    // Set up zoom behavior
    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.4, 3])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      });

    svg.call(zoom);

    // Deep mutable cloning of the nodes and links for d3 simulation layout
    const nodes: GraphNode[] = graphData.nodes.map(n => ({ ...n }));
    const links: any[] = graphData.links.map(l => {
      // Find matching source/target nodes
      const sourceNode = nodes.find(n => n.id === l.source);
      const targetNode = nodes.find(n => n.id === l.target);
      return {
        ...l,
        source: sourceNode || l.source,
        target: targetNode || l.target
      };
    });

    // Color mapper based on concept groups matching theme
    const getColor = (group: GraphNode["group"]) => {
      switch (group) {
        case "seed_core": return "#4f46e5"; // Indigo
        case "inner_spiral": return "#a855f7"; // Purple
        case "outer_sweep": return "#06b6d4"; // Cyan
        case "stimulus": return "#ec4899"; // Sensation Pink
        case "custom_concept": return "#10b981"; // Emerald
        default: return "#71717a";
      }
    };

    // Node group text values
    const getGroupBadge = (group: GraphNode["group"]) => {
      switch (group) {
        case "seed_core": return "Seed Core (Immutable)";
        case "inner_spiral": return "Inner Spiral (Volatile)";
        case "outer_sweep": return "Outer Sweep (Archival)";
        case "stimulus": return "Dynamic Active Sensation";
        case "custom_concept": return "Associative Concept";
        default: return "Memory Entity";
      }
    };

    // Setup arrowheads definitions inside svg dev
    svg.append("defs").append("marker")
      .attr("id", "arrowhead")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 18) // Distance away from center of node
      .attr("refY", 0)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-4L10,0L0,4")
      .attr("fill", "#27272a");

    // Simulation settings
    const simulation = d3.forceSimulation<GraphNode>(nodes)
      .force("link", d3.forceLink<GraphNode, any>(links)
        .id(d => d.id)
        .distance((d: any) => {
          if (d.weight) return 100 / d.weight;
          return 75;
        })
      )
      .force("charge", d3.forceManyBody().strength(-200))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius(d => (d as any).val + 15));

    // Render lines (Links) with starting state at 0 stroke-opacity to fade them in smoothly on load/data injection
    const link = g.append("g")
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", "#27272a")
      .attr("stroke-opacity", 0)
      .attr("stroke-width", d => Math.max(1, (d as any).weight))
      .attr("marker-end", "url(#arrowhead)");

    link.transition()
      .duration(1000)
      .ease(d3.easeCubicOut)
      .attr("stroke-opacity", 0.7);

    // Render node groups
    const node = g.append("g")
      .selectAll(".node")
      .data(nodes)
      .join("g")
      .attr("class", "node")
      .style("cursor", "pointer")
      .on("click", (event, d) => {
        setSelectedNode(d);
      })
      .call(d3.drag<SVGGElement, GraphNode>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended)
      );

    // Node circle backings with elastic scale-up and custom class names
    node.append("circle")
      .attr("class", "node-circle")
      .attr("r", 0) // animate from 0
      .attr("fill", d => getColor(d.group))
      .attr("fill-opacity", d => d.id === selectedNode?.id ? 0.35 : 0.15)
      .attr("stroke", d => getColor(d.group))
      .attr("stroke-width", d => d.id === selectedNode?.id ? 3.5 : 1.8)
      .transition()
      .duration(1200)
      .ease(d3.easeElasticOut)
      .attr("r", d => d.val || 15);

    // Core pulsing dot for center focal points with fade-in and custom class names
    node.append("circle")
      .attr("class", "core-dot")
      .attr("r", 0) // animate from 0
      .attr("fill", d => getColor(d.group))
      .attr("opacity", 0)
      .transition()
      .duration(900)
      .ease(d3.easeCubicOut)
      .attr("r", d => d.id === selectedNode?.id ? 6.5 : 4.5)
      .attr("opacity", 0.85);

    // Node Labels with clean opacity fade-in
    node.append("text")
      .text(d => d.label)
      .attr("dx", d => d.val + 4)
      .attr("dy", ".32em")
      .attr("fill", "#e4e4e7")
      .style("font-size", "10px")
      .style("font-family", "JetBrains Mono, ui-monospace, sans-serif")
      .style("pointer-events", "none")
      .style("text-shadow", "0 1.5px 3px rgba(0,0,0,0.9)")
      .style("opacity", 0)
      .transition()
      .duration(1400)
      .ease(d3.easeCubicOut)
      .style("opacity", 1);

    // Elegant expanding entry feedback ring (one-time ripple wave) for newly injected nodes
    // Filter to emphasize stimuli and custom user-provided neural concepts
    const newlyInjectedNodes = node.filter(d => d.group === "custom_concept" || d.group === "stimulus");
    
    newlyInjectedNodes.append("circle")
      .attr("r", d => d.val || 15)
      .attr("fill", "none")
      .attr("stroke", d => getColor(d.group))
      .attr("stroke-width", 2.2)
      .attr("stroke-opacity", 1)
      .transition()
      .duration(1800)
      .ease(d3.easeCubicOut)
      .attr("r", d => (d.val || 15) + 35)
      .attr("stroke-opacity", 0)
      .remove();

    // Update positions each tick
    simulation.on("tick", () => {
      link
        .attr("x1", d => ((d as any).source as any).x)
        .attr("y1", d => ((d as any).source as any).y)
        .attr("x2", d => ((d as any).target as any).x)
        .attr("y2", d => ((d as any).target as any).y);

      node
        .attr("transform", d => `translate(${d.x},${d.y})`);
    });

    // Drag helper methods
    function dragstarted(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event: any, d: any) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: any, d: any) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    // Handle container responsiveness sizing auto adjustment
    const resizeObserver = new ResizeObserver(() => {
      if (!containerRef.current || !svgRef.current) return;
      const newWidth = containerRef.current.clientWidth || width;
      svg.attr("width", "105%").attr("viewBox", `0 0 ${newWidth} ${height}`);
      simulation.force("center", d3.forceCenter(newWidth / 2, height / 2));
      simulation.alpha(0.1).restart();
    });

    resizeObserver.observe(containerRef.current);

    return () => {
      simulation.stop();
      resizeObserver.disconnect();
    };
  }, [graphData]);

  // Gather anchors for concept projection
  const anchorOptions = useMemo(() => {
    const list = [...FIBONACCI_VFS_DATA.seed_core.data.triad_anchors];
    list.push("Inner Spiral Hub", "Endocrine Volatility Monitor", "SAGE Core Seed Engine");
    return list;
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      
      {/* COLUMN LEFT (8 spans): INTERACTIVE GRAPHS VIEW */}
      <section className="lg:col-span-8 flex flex-col gap-6">
        
        {/* GRAPH BOARD */}
        <div className="glass-card p-5 relative min-h-[420px] shadow-2xl overflow-hidden flex flex-col">
          <div className="flex items-center justify-between border-b border-zinc-850 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-indigo-400" />
              <div>
                <h2 className="text-zinc-100 font-bold text-sm tracking-wide">FIBONACCI CORE KNOWLEDGE GRAPH</h2>
                <p className="text-[10px] text-zinc-400 font-mono">
                  Sovereigned volume mappings: {graphData.nodes.length} compiled nodes, {graphData.links.length} active bridges • Dynamic physics simulation
                </p>
              </div>
            </div>

            <div className="flex gap-2 text-[10px] items-center">
              <button
                onClick={() => setShowRawVfs(!showRawVfs)}
                className={`px-3 py-1 bg-zinc-900 border rounded font-mono hover:text-indigo-400 transition-colors cursor-pointer ${
                  showRawVfs ? "border-indigo-500 text-indigo-400 font-bold" : "border-zinc-850 text-zinc-400"
                }`}
              >
                {showRawVfs ? "Hide Raw File-System Blueprint" : "Show Sovereign VFS Config"}
              </button>
            </div>
          </div>

          {/* SYSTEM OVERVIEW DETAILS ACCORDION INDICATION */}
          {showRawVfs ? (
            <div className="bg-[#09090b] border border-indigo-950/80 p-4 rounded-xl font-mono text-xs text-zinc-300 max-h-[480px] overflow-auto select-all">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-3">
                <span className="text-indigo-400 flex items-center gap-1.5 font-bold">
                  <Lock className="w-3.5 h-3.5" />
                  SEALED_CONFIG_FILE INTEGRITY BLUEPRINT (v7.5)
                </span>
                <span className="text-[10px] bg-indigo-950/60 px-2 py-0.5 rounded text-indigo-300 border border-indigo-900/40 font-bold">
                  HASH APPROVED
                </span>
              </div>
              <pre className="text-[11px] leading-relaxed">
                {JSON.stringify(FIBONACCI_VFS_DATA, null, 2)}
              </pre>
            </div>
          ) : (
            <div className="relative border border-zinc-900 rounded-xl bg-zinc-950/35 overflow-hidden" ref={containerRef}>
              
              {/* Force directed canvas */}
              <svg 
                ref={svgRef} 
                className="w-full bg-[#08080a] select-none block"
              />

              {/* FLOATING LEGEND STRIP */}
              <div className="absolute bottom-3 left-3 bg-zinc-950/85 backdrop-blur-md px-3 py-2 rounded-lg border border-zinc-900 flex flex-wrap gap-x-4 gap-y-1.5 text-[9px] font-mono select-none">
                <span className="text-zinc-500 font-bold uppercase mr-1">LEGEND:</span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#4f46e5]" />
                  Core Seed
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#a855f7]" />
                  Spiral (Memory)
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#06b6d4]" />
                  Sweep (Archive)
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#ec4899]" />
                  Active Stimuli
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#10b981]" />
                  Injected Concept
                </span>
              </div>

              {/* HELPFUL TIPS FLOATER */}
              <div className="absolute top-3 right-3 bg-zinc-950/80 backdrop-blur-md px-2.5 py-1 text-[9.5px] text-zinc-400 font-mono rounded border border-zinc-900 flex items-center gap-1 text-[9px]">
                <HelpCircle className="w-3 h-3 text-indigo-400" />
                Drag nodes or use mouse-wheel zoom to pan configuration space!
              </div>

            </div>
          )}

          {/* SECTOR STICKY CONVENTIONS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-4">
            <div className="bg-zinc-950/40 p-3 rounded-lg border border-zinc-900/60 font-mono">
              <span className="block text-[9px] text-zinc-500 uppercase">Immutability Hook</span>
              <span className="text-zinc-200 text-[11px] font-bold">verified_root_only</span>
            </div>
            <div className="bg-zinc-950/40 p-3 rounded-lg border border-zinc-900/60 font-mono">
              <span className="block text-[9px] text-zinc-500 uppercase">Eviction Gating</span>
              <span className="text-zinc-200 text-[11px] font-bold">endocrine_gated_fifo</span>
            </div>
            <div className="bg-zinc-950/40 p-3 rounded-lg border border-zinc-900/60 font-mono">
              <span className="block text-[9px] text-zinc-500 uppercase">Active Task Scope</span>
              <span className="text-indigo-400 text-[11px] font-bold">Deploy Sovereign UI</span>
            </div>
            <div className="bg-zinc-950/40 p-3 rounded-lg border border-zinc-900/60 font-mono">
              <span className="block text-[9px] text-zinc-500 uppercase">Backoff Multiplier</span>
              <span className="text-cyan-400 text-[11px] font-bold">1.618 (Phi Gold ratio)</span>
            </div>
          </div>

        </div>

        {/* CONCEPT CONSOLIDATOR STATION - FORM INJECTION */}
        <div className="glass-card p-5 shadow-xl">
          <div className="flex items-center gap-2 border-b border-zinc-850 pb-3 mb-4">
            <Zap className="w-4.5 h-4.5 text-emerald-400" />
            <div>
              <h3 className="text-white font-bold text-sm tracking-wide">INJECT ASSOCIATIVE NEURAL CONCEPT</h3>
              <p className="text-[10px] text-zinc-400 font-mono">
                Map custom cognitive associations directly into SAGE's memory spiral. Instantly creates new physical graph binds.
              </p>
            </div>
          </div>

          <form onSubmit={handleAddConcept} className="grid grid-cols-1 md:grid-cols-12 gap-4 font-mono text-xs">
            <div className="md:col-span-4 flex flex-col gap-1.5">
              <label className="block text-zinc-400 uppercase text-[10px] font-bold">Concept Name / Label</label>
              <input
                type="text"
                required
                value={inputLabel}
                onChange={(e) => setInputLabel(e.target.value)}
                placeholder="e.g. Cognitive Reciprocity"
                className="w-full bg-zinc-950 border border-zinc-850 rounded-lg px-3 py-2 text-zinc-200 placeholder-zinc-700 outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-900"
              />
            </div>

            <div className="md:col-span-4 flex flex-col gap-1.5">
              <label className="block text-zinc-400 uppercase text-[10px] font-bold">Anchoring Base Node Link</label>
              <select
                value={inputLinkTo}
                onChange={(e) => setInputLinkTo(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-850 rounded-lg px-2 py-2 text-zinc-200 outline-none focus:border-emerald-600"
              >
                {anchorOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-4 flex flex-col gap-1.5 md:row-span-1">
              <label className="block text-zinc-400 uppercase text-[10px] font-bold">&nbsp;</label>
              <button
                type="submit"
                className="w-full py-2 bg-emerald-700 hover:bg-emerald-600 transition-colors text-white font-bold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-emerald-950/20"
              >
                <Send className="w-3.5 h-3.5" />
                Hydrate into VFS Memory
              </button>
            </div>

            <div className="md:col-span-12 flex flex-col gap-1.5">
              <label className="block text-zinc-400 uppercase text-[10px] font-bold">Detailed Theoretical Content (JSON Context State)</label>
              <textarea
                value={inputDetails}
                onChange={(e) => setInputDetails(e.target.value)}
                rows={2}
                placeholder="e.g. Adaptive synapses establishing positive dopamine thresholds when system interfaces align..."
                className="w-full bg-zinc-950 border border-zinc-850 rounded-lg p-2.5 text-zinc-200 placeholder-zinc-700 outline-none focus:border-emerald-600"
              />
            </div>
          </form>
        </div>

      </section>

      {/* COLUMN RIGHT (4 spans): COGNITIVE BLOCK ANALYSIS REPORT */}
      <section className="lg:col-span-4 flex flex-col gap-6">
        
        {/* CURRENT RECEPTORS SPECS */}
        <div className="glass-card p-4 shadow-xl">
          <h3 className="text-xs font-bold text-zinc-100 tracking-wider uppercase mb-3 flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-pink-500" />
            LIVE TRANSMITTER WEIGHTS
          </h3>

          <div className="flex flex-col gap-2.5 font-mono text-[11px] p-1">
            <div className="flex justify-between items-center bg-[#09090b]/80 p-2 rounded border border-zinc-900">
              <span className="text-zinc-400">DOPAMINE (REWARD SEEK)</span>
              <span className="text-indigo-400 font-bold">{(neurochemistry.dopamine * 10).toFixed(1)}Hz</span>
            </div>
            <div className="flex justify-between items-center bg-[#09090b]/80 p-2 rounded border border-zinc-900">
              <span className="text-zinc-400">CORTISOL (THREAT VIGILANCE)</span>
              <span className="text-rose-400 font-bold">{(neurochemistry.cortisol * 10).toFixed(1)}Hz</span>
            </div>
            <div className="flex justify-between items-center bg-[#09090b]/80 p-2 rounded border border-zinc-900">
              <span className="text-zinc-400">SEROTONIN (COHESION HARMONIC)</span>
              <span className="text-emerald-400 font-bold">{(neurochemistry.serotonin * 10).toFixed(1)}Hz</span>
            </div>
            <div className="text-[9px] text-zinc-500 leading-normal px-0.5 pt-1">
              *Sensory active receptors instantly inject physical stimulus logs into the D3 coordinate web node list below.
            </div>
          </div>
        </div>

        {/* DETAILED CONCEPT REPORT CARD */}
        <div className="glass-card p-5 shadow-2xl border border-indigo-950/20 relative min-h-[300px]">
          <div className="absolute top-0 right-0 p-4 font-mono text-[9px] text-zinc-700 select-none">
            VFS_MUTABLE_DECRYPT
          </div>

          <h3 className="text-xs font-bold text-zinc-300 tracking-wider uppercase border-b border-zinc-850 pb-3 mb-4 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-indigo-400" />
            Neural Concept Inspector
          </h3>

          {selectedNode ? (
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className={`text-[9px] uppercase font-mono px-2.5 py-0.5 rounded border font-bold ${
                  selectedNode.group === "seed_core" ? "bg-indigo-910/20 text-indigo-400 border-indigo-900/50" :
                  selectedNode.group === "inner_spiral" ? "bg-purple-950/40 text-purple-400 border-purple-900/50" :
                  selectedNode.group === "outer_sweep" ? "bg-cyan-950/40 text-cyan-400 border-cyan-900/40" :
                  selectedNode.group === "stimulus" ? "bg-pink-950/40 text-pink-400 border-pink-900/40" :
                  "bg-emerald-950/40 text-emerald-400 border-emerald-900/40"
                }`}>
                  {selectedNode.group === "seed_core" ? "Seed Anchor" :
                   selectedNode.group === "inner_spiral" ? "Spiral (Volatile)" :
                   selectedNode.group === "outer_sweep" ? "Archival (Deep)" :
                   selectedNode.group === "stimulus" ? "Active Stimulus" :
                   "Associative Injected"}
                </span>

                <span className="text-zinc-600 text-[10px] font-mono">
                  Node Size: {selectedNode.val}pt
                </span>
              </div>

              <div>
                <h4 className="text-white font-bold text-[14px] leading-tight font-mono tracking-wide flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 text-indigo-400" />
                  {selectedNode.label}
                </h4>
                <p className="text-zinc-400 text-xs mt-0.5 font-mono">ID: {selectedNode.id}</p>
              </div>

              <div className="bg-[#09090b] p-4 rounded-xl border border-zinc-900 font-mono text-[11.5px] leading-relaxed text-zinc-350 shadow-inner">
                <div className="text-zinc-500 text-[9px] uppercase mb-1 font-bold">RECONSTRUCTED DATA DECODE:</div>
                {selectedNode.details}
              </div>

              {/* CLICK-TO-EXPAND DEEPER COGNITIVE METADATA DETAILED PANEL */}
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setIsExpandedState(!isExpandedState)}
                  className="w-full py-2 px-3 bg-zinc-900/90 hover:bg-zinc-850 border border-zinc-800 rounded-lg text-zinc-300 hover:text-white transition-all text-[11px] font-mono flex items-center justify-between cursor-pointer focus:outline-none"
                >
                  <span className="flex items-center gap-1.5 font-bold">
                    <Zap className={`w-3.5 h-3.5 text-indigo-400 ${isExpandedState ? "animate-pulse" : ""}`} />
                    {isExpandedState ? "COLLAPSE SYNAPSE TELEMETRY" : "EXPAND DEEPER METADATA"}
                  </span>
                  <span className="text-[10px] text-zinc-500 font-bold">
                    {isExpandedState ? "▲ Hide" : "▼ Show Deep Specs"}
                  </span>
                </button>

                {isExpandedState && (
                  <div className="bg-[#0b0c10] border border-indigo-950/45 rounded-xl p-3.5 flex flex-col gap-3 font-mono text-[11px] transition-all duration-300 ease-in-out">
                    {/* Telemetry metadata rows */}
                    <div className="grid grid-cols-2 gap-2 pb-2.5 border-b border-zinc-900">
                      <div>
                        <span className="block text-[8px] text-zinc-500 uppercase font-black">MEM LOAD DURATION</span>
                        <span className="text-emerald-400 font-bold font-mono text-xs flex items-center gap-1 mt-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                          {memoryLoadDuration}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[8px] text-zinc-500 uppercase font-black">COHERENCE AFFINITY</span>
                        <span className="text-indigo-400 font-bold font-mono text-xs block mt-0.5">
                          {cognitiveCoherence}% Match
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pb-2.5 border-b border-zinc-900">
                      <div>
                        <span className="block text-[8px] text-zinc-500 uppercase font-black">VFS PHY MEM CELL</span>
                        <span className="text-zinc-300 font-bold text-[10px] block mt-0.5">{memoryAddressIdx}</span>
                      </div>
                      <div>
                        <span className="block text-[8px] text-zinc-500 uppercase font-black">RETENTION PRIORITY</span>
                        <span className="text-purple-400 font-bold font-mono text-xs block mt-0.5">
                          {(selectedNode.val * 3.4).toFixed(0)} Hz
                        </span>
                      </div>
                    </div>

                    {/* Connected Nodes Weight Table */}
                    <div>
                      <span className="block text-[8.5px] text-zinc-500 uppercase font-black mb-2 flex items-center gap-1">
                        <Layers className="w-3 h-3 text-indigo-400" />
                        ACTIVE SYNAPTIC CONSTELLATIONS ({connectedLinks.length})
                      </span>
                      {connectedLinks.length > 0 ? (
                        <div className="flex flex-col gap-1.5 max-h-[140px] overflow-y-auto pr-1">
                          {connectedLinks.map((link, lIdx) => {
                            const weightVal = (link as any).weight || 1;
                            const linkLabel = (link as any).label || "synaptic_bridge";
                            const srcId = typeof (link as any).source === "object" ? ((link as any).source as any).label || ((link as any).source as any).id : (link as any).source;
                            const tgtId = typeof (link as any).target === "object" ? ((link as any).target as any).label || ((link as any).target as any).id : (link as any).target;
                            
                            // Highlight selected node link
                            const isSelectedSource = srcId === selectedNode.label || srcId === selectedNode.id;
                            const relativeTarget = isSelectedSource ? tgtId : srcId;
                            const linkDirectDirection = isSelectedSource ? "➔" : "◀";

                            return (
                              <div key={lIdx} className="bg-zinc-950 p-2 rounded border border-zinc-900 flex justify-between items-center text-[10px] hover:border-zinc-800 transition-colors">
                                <div className="flex flex-col">
                                  <span className="text-zinc-300 font-bold flex items-center gap-1 leading-normal">
                                    <span className="text-zinc-500">{linkDirectDirection}</span>
                                    {relativeTarget}
                                  </span>
                                  <span className="text-[8px] text-zinc-500 font-mono uppercase mt-0.5">{linkLabel}</span>
                                </div>
                                <div className="text-right pl-2">
                                  <span className="text-indigo-400 font-extrabold font-mono text-[10.5px]">
                                    Weight: {weightVal.toFixed(1)}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <span className="text-zinc-650 text-[10px] italic">No active adjacent synaptic connections mapped.</span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="text-[10px] text-zinc-500 font-mono leading-relaxed pt-2 border-t border-zinc-900 flex flex-col gap-1">
                <span>🔄 Synchronous Memory State: Hydrated active</span>
                <span>🔐 Sovereign Hash Ring: VERIFIED MATRICES</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center py-16 gap-3 text-zinc-500">
              <Layers className="w-8 h-8 text-zinc-800 animate-pulse" />
              <span className="font-mono text-xs italic">
                Click any active node in the knowledge lattice to inspect its internal neural contents or trigger dynamic links.
              </span>
            </div>
          )}
        </div>

        {/* ACTIVE COGNITIVE ANCHORS */}
        <div className="glass-card p-4 shadow-xl font-mono text-xs flex flex-col">
          <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
            <Key className="w-3.5 h-3.5 text-zinc-500" />
            SECURED CRYPTO SEAL
          </h4>
          <div className="bg-zinc-950 p-2.5 rounded border border-zinc-900 flex flex-col gap-1.5 text-[10px] break-all leading-normal text-zinc-400">
            <div>
              <span className="block text-zinc-500 text-[8px] uppercase font-bold">DIGEST BLOCK SHA-256</span>
              {FIBONACCI_VFS_DATA.seed_core.security_protocol.digest}
            </div>
            <div>
              <span className="block text-zinc-500 text-[8px] uppercase font-bold">ED25519 SOVEREIGN SIGNATURE</span>
              {FIBONACCI_VFS_DATA.seed_core.security_protocol.signature}
            </div>
          </div>
        </div>

      </section>

    </div>
  );
}
