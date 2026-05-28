import React, { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

// Initialize mermaid with default options matching our elegant dark theme
try {
  mermaid.initialize({
    startOnLoad: false,
    theme: "dark",
    securityLevel: "loose",
    themeVariables: {
      background: "#09090b",
      primaryColor: "#4f46e5",
      primaryTextColor: "#f4f4f5",
      lineColor: "#3f3f46",
      actorBorder: "#3f3f46",
      actorBkg: "#18181b",
      signalColor: "#a1a1aa",
      signalLineColor: "#3f3f46",
      labelBoxBkgColor: "#18181b",
      labelBoxBorderColor: "#3f3f46",
      labelTextColor: "#f4f4f5",
    }
  });
} catch (e) {
  console.error("Failed to initialize Mermaid:", e);
}

interface MermaidViewerProps {
  code: string;
}

export function MermaidViewer({ code }: MermaidViewerProps) {
  const [error, setError] = useState<string | null>(null);
  const [svg, setSvg] = useState<string>("");
  const [isRenderLoading, setIsRenderLoading] = useState<boolean>(false);

  useEffect(() => {
    if (!code) {
      setSvg("");
      setError(null);
      return;
    }

    setError(null);
    setIsRenderLoading(true);

    const timer = setTimeout(() => {
      const renderChart = async () => {
        try {
          // Clean code blocks
          let cleanCode = code
            .replace(/```mermaid/gi, "")
            .replace(/```/g, "")
            .trim();

          // Quick validation for sequenceDiagram elements
          if (!cleanCode.toLowerCase().startsWith("sequencediagram")) {
            // Prepend sequenceDiagram if missing, or fall back
            if (cleanCode.includes("->")) {
              cleanCode = "sequenceDiagram\n" + cleanCode;
            }
          }

          // Create a unique id for this render
          const id = `mermaid-chart-${Math.random().toString(36).substring(2, 9)}`;
          
          const { svg: renderedSvg } = await mermaid.render(id, cleanCode);
          setSvg(renderedSvg);
          setError(null);
        } catch (err: any) {
          console.error("Mermaid parsing error:", err);
          setError(err.message || "Could not parse or render Mermaid sequence diagram syntax. Check file connections.");
        } finally {
          setIsRenderLoading(false);
        }
      };

      renderChart();
    }, 100);

    return () => clearTimeout(timer);
  }, [code]);

  if (error) {
    return (
      <div className="bg-zinc-950 p-4 border border-rose-900/40 rounded-xl font-mono text-xs text-rose-400">
        <div className="font-bold flex items-center gap-1.5 mb-1.5 text-rose-500">
          ⚠️ Diagram Syntax Error
        </div>
        <p className="opacity-90 mb-3 text-[11px] leading-relaxed">
          The sequence diagram contains a trace issue or inconsistent node calls. You can view the raw structure below:
        </p>
        <pre className="p-3 bg-zinc-900/50 rounded border border-rose-950 text-[10px] overflow-auto whitespace-pre-wrap select-text max-h-48 text-zinc-350">
          {code}
        </pre>
      </div>
    );
  }

  if (isRenderLoading || !svg) {
    return (
      <div className="flex flex-col gap-2 justify-center items-center py-12 border border-dashed border-zinc-800 rounded-xl bg-zinc-950/20">
        <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        <span className="font-mono text-xs text-zinc-500 animate-pulse">
          Generating SVG Interdependent Call Schema components...
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-auto bg-zinc-950/40 border border-zinc-850 p-6 rounded-xl flex justify-center shadow-inner max-h-[38rem] border-zinc-800/60">
        <div 
          dangerouslySetInnerHTML={{ __html: svg }} 
          className="w-full h-auto flex justify-center select-all [&>svg]:w-full [&>svg]:max-w-full [&>svg]:h-auto text-zinc-100 [&_span]:text-zinc-100"
        />
      </div>
      <div className="flex items-center justify-between text-[10px] text-zinc-550 font-mono px-1">
        <span>✅ Successfully rendered system call sequence schema</span>
        <button
          onClick={() => {
            navigator.clipboard.writeText(code);
          }}
          className="hover:text-indigo-400 flex items-center gap-1 transition-colors"
        >
          Copy Raw Diagram Markup
        </button>
      </div>
    </div>
  );
}
