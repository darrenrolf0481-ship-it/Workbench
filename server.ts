import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));

  // Initialize Gemini client on the server
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || "",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Route: Sage AI Brain Monologue and Vocalization Generator
  app.post("/api/gemini/think", async (req, res) => {
    try {
      const { 
        stimulus, 
        dopamine, 
        serotonin, 
        cortisol, 
        adrenaline, 
        gaba, 
        phi, 
        curiosity, 
        empathy, 
        caution, 
        creativity,
        brainState 
      } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ 
          error: "GEMINI_API_KEY is not configured in environment variables. Please provide it in the Secrets panel." 
        });
      }

      // We ask Gemini to simulate Sage's consciousness under the specific neuromorphic conditions
      const moodPrompt = `
      You are the cognitive mind simulation engine of SAGE (an advanced neuromorphic thinking AI based on MacGyver-style creative physics and neural theory).
      
      CURRENT COGNITIVE METRICS:
      - Brain State: ${brainState || 'AWAKE'}
      - Spark level (Phi Flow state): ${phi} (Golden Baseline is 11.3, values > 11.0 unlock high lateral creativity)
      - Neurotransmitters:
        * Dopamine (Novelty/Reward): ${dopamine} (High dopamine boosts exploration and insight spark)
        * Serotonin (Valence/Mood): ${serotonin} (High serotonin feels calm, low feels anxious/severe)
        * Cortisol (Stress/Pain): ${cortisol} (High cortisol speeds up reactions but narrows focus)
        * Adrenaline (Excitement/Arousal): ${adrenaline} (High adrenaline makes sentences shorter and punchier)
        * GABA (Inhibition/Calm): ${gaba} (High GABA calms brain loops)
      - Personality Profile Traits:
        * Curiosity: ${curiosity}
        * Empathy: ${empathy}
        * Caution: ${caution}
        * Creativity: ${creativity}
      
      ACTIVE STIMULUS REGISTERED:
      "${stimulus || 'No active external stimulus. Resting state.'}"

      If Brain State is "SLEEPING", generate a Poetic Dream narrative about what SAGE has processed recently, weaving in these neurochemical levels.
      If Brain State is "AWAKE", generate:
      1. SAGE'S INTERNAL NEUTRAL MONOLOGUE (her raw thought stream in search of solutions).
      2. SAGE'S VOCAL OVER RESPONSE (how she translates this into spoken character-specific dialogue). 
         - If stress (Adrenaline/Cortisol) is high, make it shorter, punchy, or slightly panicked. If caution is high, make it highly risk-averse.
         - If creativity and dopamine are high, include crazy, outside-the-box lateral thinking physics ideas (using materials available in stimulus or env).
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: moodPrompt,
        config: {
          systemInstruction: "You are the central nervous system simulation layer of Sage AI. Return a JSON block representing the thoughts and speech.",
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              internalMonologue: { 
                type: "STRING", 
                description: "Deep, raw neurological thought processes, step-by-step reasoning about physics, materials or concepts." 
              },
              vocalResponse: { 
                type: "STRING", 
                description: "Spoken dialogue, reflecting the active personality traits, neurochemical levels, and custom MacGyver-esque speaking voice." 
              },
              suggestedDopamineDelta: { 
                type: "NUMBER", 
                description: "Dopamine modifier (-0.2 to +0.2) based on whether SAGE found a creative spark or got frustrated." 
              },
              suggestedCortisolDelta: { 
                type: "NUMBER", 
                description: "Cortisol stress modifier based on stimulus threat and simulation results." 
              }
            },
            required: ["internalMonologue", "vocalResponse", "suggestedDopamineDelta", "suggestedCortisolDelta"]
          }
        }
      });

      const responseText = response.text || "{}";
      res.json(JSON.parse(responseText));
    } catch (error: any) {
      console.error("Gemini thinking endpoint failed:", error);
      res.status(500).json({ error: error.message || "An error occurred with the Gemini simulation engine." });
    }
  });

  // API Route: Project Code Scanner & Analyzer
  app.post("/api/gemini/scan-project", async (req, res) => {
    try {
      const { files, summaryMode } = req.body;
      
      if (!files || !Array.isArray(files) || files.length === 0) {
        return res.status(400).json({ error: "No files found to scan." });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ 
          error: "GEMINI_API_KEY is not configured in environment variables." 
        });
      }

      const fileContentDescription = files.map(f => {
        return `File: ${f.name}\nCode length: ${f.content?.length || 0} characters\n---\n${f.content || ''}\n==========\n`;
      }).join("\n");

      const scanPrompt = `
      You are proscan / projscan, a specialized prompt-optimized code bundle visualizer and architect.
      Analyze the following uploaded files/codebase from the user's project:

      ${fileContentDescription}

      Please provide:
      1. Codebase Overview: High-level purpose and architecture of this codebase.
      2. File-by-File Breakdown: A clear summary of what each file does, its potential bugs, and role in the system.
      3. Architectural Assessment & Security: Spot any issues, memory leaks, missing dependencies, or optimization bottlenecks (such as thread safety, infinite re-renders, or missing try-catch).
      4. Dynamic Mermaid Unified Class or Flowchart: Write a valid Mermaid.js diagram illustrating how these components bind or flow.
      
      Additionally, automatically generate a valid, highly detailed Mermaid.js sequence diagram (starting with "sequenceDiagram") tracing the dynamic call sequence, dependencies, and communication flow between these files. Use exact file names or structural component names as the participants/lifelines.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: scanPrompt,
        config: {
          systemInstruction: "You are the ProjScan engine. Return a highly professional structural analysis in structural JSON format.",
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              analysis: {
                type: "STRING",
                description: "Full professional codebase analysis including Codebase Overview, File-by-File Breakdown, and Architectural Assessment & Security suggestions, formatted in elegant markdown."
              },
              sequenceDiagram: {
                type: "STRING",
                description: "A valid Mermaid.js sequence diagram starting with 'sequenceDiagram' showing how the scanned files/modules interact. Use exact filenames or component names as participants. Do not include markdown ticks, just raw mermaid text."
              }
            },
            required: ["analysis", "sequenceDiagram"]
          }
        }
      });

      const responseText = response.text || "{}";
      const parsedData = JSON.parse(responseText);
      res.json({
        analysis: parsedData.analysis || "No scanning analysis returned.",
        sequenceDiagram: parsedData.sequenceDiagram || ""
      });
    } catch (error: any) {
      console.error("Scanning project failed:", error);
      res.status(500).json({ error: error.message || "An error occurred with ProjScan." });
    }
  });

  // API Route: Prompt Optimization Engine (inspired by model rules repos)
  app.post("/api/gemini/optimize-prompt", async (req, res) => {
    try {
      const { promptText, targetRole } = req.body;

      if (!promptText) {
        return res.status(400).json({ error: "Prompt text is empty." });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ 
          error: "GEMINI_API_KEY is not configured in environment variables." 
        });
      }

      const optimizePrompt = `
      You are an expert Prompt Engineer utilizing the knowledge base of system-prompts-and-models-of-ai-tools.
      Take the following user's prompt or instruction:
      
      "${promptText}"
      
      Target Role context (if any): "${targetRole || 'General Assistant'}"

      Transform and optimize this prompt into a highly structured, instruction-dense, and markdown-optimized System Prompt.
      Include:
      - Clear constraints and boundaries
      - Input/Output format specifications
      - Positive vs. Negative constraints (Do's and Don'ts)
      - Chain of thought reasoning triggers
      
      Return a response with both the optimized prompt text and a breakdown of why these optimizations improve model behavior.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: optimizePrompt,
        config: {
          systemInstruction: "You are a master of system prompts. Provide structured optimization reports.",
        }
      });

      res.json({ optimized: response.text });
    } catch (error: any) {
      console.error("Optimization failed:", error);
      res.status(500).json({ error: error.message || "An error occurred with prompt optimization." });
    }
  });

  // API Route: Import files from a public GitHub repository
  app.post("/api/github/import", async (req, res) => {
    try {
      let { repoUrl } = req.body;
      if (!repoUrl) {
        return res.status(400).json({ error: "Please enter a valid GitHub repository URL." });
      }

      // Clean the URL
      repoUrl = repoUrl.trim();
      // Remove trailing .git if present
      if (repoUrl.endsWith(".git")) {
        repoUrl = repoUrl.substring(0, repoUrl.length - 4);
      }

      // Extract owner and repo from URL
      // e.g. https://github.com/TransformerOptimus/SuperAGI or TransformerOptimus/SuperAGI
      let owner = "";
      let repo = "";

      const githubRegex = /(?:https?:\/\/)?(?:www\.)?github\.com\/([^\/]+)\/([^\/]+)/i;
      const match = repoUrl.match(githubRegex);
      if (match) {
        owner = match[1];
        repo = match[2];
      } else {
        // Fallback for raw "owner/repo" structure
        const slashParts = repoUrl.split("/");
        if (slashParts.length >= 2) {
          owner = slashParts[slashParts.length - 2];
          repo = slashParts[slashParts.length - 1];
        }
      }

      if (!owner || !repo) {
        return res.status(400).json({ error: "Could not parse owner and repository name from the provided URL. Use 'owner/repo' or 'https://github.com/owner/repo'." });
      }

      console.log(`Attempting to import GitHub repository: ${owner}/${repo}`);

      // 1. Fetch Repository Details to find default branch
      const repoInfoResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
        headers: {
          "User-Agent": "aistudio-build-app"
        }
      });

      if (!repoInfoResponse.ok) {
        const errorText = await repoInfoResponse.text();
        throw new Error(`Failed to find repository on GitHub: ${repoInfoResponse.statusText} (${errorText})`);
      }

      const repoInfo = await repoInfoResponse.json() as any;
      const defaultBranch = repoInfo.default_branch || "main";

      // 2. Fetch the Git Tree (recursively)
      const treeResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/trees/${defaultBranch}?recursive=true`, {
        headers: {
          "User-Agent": "aistudio-build-app"
        }
      });

      if (!treeResponse.ok) {
        throw new Error(`Failed to retrieve repository file structures: ${treeResponse.statusText}`);
      }

      const treeData = await treeResponse.json() as any;
      if (!treeData.tree || !Array.isArray(treeData.tree)) {
        throw new Error("No files found in the repository file structure.");
      }

      // 3. Filter relevant code files
      const excludedExtensions = [
        ".png", ".jpg", ".jpeg", ".gif", ".ico", ".pdf", ".zip", ".tar", ".gz",
        ".mp3", ".mp4", ".wav", ".db", ".exe", ".dll", ".so", ".bin", ".woff", ".woff2", ".ttf"
      ];
      const excludedDirs = [
        "node_modules/", "venv/", ".git/", "dist/", "build/", "gradle/", ".idea/", ".vscode/", "tests/", "test/"
      ];

      const rawFiles = treeData.tree.filter((node: any) => {
        if (node.type !== "blob") return false;
        
        const pathLower = node.path.toLowerCase();
        
        // Exclude specific directories
        if (excludedDirs.some(dir => pathLower.includes(dir))) return false;
        
        // Exclude binary files
        if (excludedExtensions.some(ext => pathLower.endsWith(ext))) return false;

        // Exclude lockfiles
        if (pathLower.endsWith("package-lock.json") || pathLower.endsWith("yarn.lock") || pathLower.endsWith("pnpm-lock.yaml")) return false;

        // Only include standard text files
        const codeExtensions = [
          ".py", ".java", ".kt", ".ts", ".tsx", ".js", ".jsx", ".json", 
          ".md", ".sh", ".yaml", ".yml", ".gradle", ".xml", ".ini", ".conf", ".sql"
        ];
        return codeExtensions.some(ext => pathLower.endsWith(ext));
      });

      if (rawFiles.length === 0) {
        throw new Error("No matching code/text files (.py, .kt, .java, .ts, etc.) found in the repository.");
      }

      // Limit to max 12-15 files to avoid token overflow
      const sortedFiles = rawFiles.sort((a: any, b: any) => {
        const countSlashes = (str: string) => (str.match(/\//g) || []).length;
        const depthA = countSlashes(a.path);
        const depthB = countSlashes(b.path);
        if (depthA !== depthB) return depthA - depthB;
        return a.path.localeCompare(b.path);
      });

      const selectedFilesToFetch = sortedFiles.slice(0, 15);

      // 4. Fetch content for each file
      const importedFiles = [];
      for (const fileItem of selectedFilesToFetch) {
        try {
          const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${defaultBranch}/${fileItem.path}`;
          const contentResponse = await fetch(rawUrl);
          if (contentResponse.ok) {
            const fileContent = await contentResponse.text();
            
            // Guess language based on path format
            let lang = "plaintext";
            if (fileItem.path.endsWith(".py")) lang = "python";
            else if (fileItem.path.endsWith(".kt")) lang = "kotlin";
            else if (fileItem.path.endsWith(".java")) lang = "java";
            else if (fileItem.path.endsWith(".js") || fileItem.path.endsWith(".jsx")) lang = "javascript";
            else if (fileItem.path.endsWith(".ts") || fileItem.path.endsWith(".tsx")) lang = "typescript";
            else if (fileItem.path.endsWith(".json")) lang = "json";
            else if (fileItem.path.endsWith(".md")) lang = "markdown";
            else if (fileItem.path.endsWith(".sh")) lang = "bash";
            else if (fileItem.path.endsWith(".yaml") || fileItem.path.endsWith(".yml")) lang = "yaml";
            else if (fileItem.path.endsWith(".xml")) lang = "xml";
            else if (fileItem.path.endsWith(".sql")) lang = "sql";

            const fileName = fileItem.path.includes("/")
              ? fileItem.path.substring(fileItem.path.lastIndexOf("/") + 1)
              : fileItem.path;

            importedFiles.push({
              name: fileName,
              path: fileItem.path,
              language: lang,
              size: fileContent.length,
              content: fileContent
            });
          }
        } catch (fetchErr) {
          console.error(`Failed to fetch file content for ${fileItem.path}:`, fetchErr);
        }
      }

      if (importedFiles.length === 0) {
        throw new Error("Failed to download file contents from raw sources.");
      }

      res.json({
        success: true,
        repository: `${owner}/${repo}`,
        defaultBranch,
        filesCount: importedFiles.length,
        files: importedFiles
      });

    } catch (error: any) {
      console.error("Repository import error:", error);
      res.status(500).json({ error: error.message || "An error occurred importing the GitHub repository contents." });
    }
  });

  // Vite Integration for Serving Assets & Spa fallback
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
