export enum StimulusType {
  NOCICEPTIVE = "NOCICEPTIVE",
  CHEMORECEPTOR = "CHEMORECEPTOR",
  THERMORECEPTOR = "THERMORECEPTOR",
  MECHANORECEPTOR = "MECHANORECEPTOR",
  COGNITIVE = "COGNITIVE",
  MULTIMODAL = "MULTIMODAL"
}

export enum BrainState {
  AWAKE = "AWAKE",
  SLEEPING = "SLEEPING",
  COMATOSE = "COMATOSE"
}

export interface Neurochemistry {
  dopamine: number;
  serotonin: number;
  cortisol: number;
  adrenaline: number;
  gaba: number;
}

export interface PersonalityTraits {
  curiosity: number;
  empathy: number;
  caution: number;
  creativity: number;
  wisdom: number;
}

export interface RawStimulus {
  type: StimulusType;
  magnitude: number;
  source: string;
  timestamp: number;
  metadata?: Record<string, any>;
}

export interface ScannedFile {
  name: string;
  path: string;
  content: string;
  size: number;
  language: string;
}

export interface SystemPrompt {
  id: string;
  title: string;
  description: string;
  category: "Coding" | "Writing" | "Analysis" | "System Rules" | "Sage AI Brain";
  promptText: string;
}
