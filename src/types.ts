export type ModelStatus = "Loaded" | "Available" | "Downloading" | "Error";
export type ModelRarity = "Common" | "Rare" | "Epic" | "Legendary";

export interface Model {
  id: string;
  name: string;
  type: "GGUF" | "Safetensors";
  size: string;
  status: ModelStatus;
  obedience: number;
  xp: number;
  rarity: ModelRarity;
  powerRating: number;
  category: string;
  tps?: number;
  latency?: number;
  memory?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  tier: "Bronze" | "Silver" | "Gold" | "Platinum";
  unlocked: boolean;
}

export interface UserStats {
  level: number;
  xp: number;
  streak: number;
  achievements: Achievement[];
}

export interface GauntletLevel {
  level: number;
  status: "Locked" | "Unlocked" | "Completed";
  difficulty: "Green" | "Yellow" | "Orange" | "Red";
}

export interface GauntletCategory {
  category: string;
  levels: GauntletLevel[];
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  attachments?: string[];
  agent?: string;
}

export interface Agent {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface Download {
  id: string;
  name: string;
  progress: number;
  speed: string;
  eta: string;
  status: "downloading" | "completed" | "error";
}
