
// Consolidated types for the application
export enum GenerationType {
  DASHBOARD = 'DASHBOARD',
  HISTORY = 'HISTORY',
  SETTINGS = 'SETTINGS',
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO',
  EDIT = 'EDIT',
  ANALYZE = 'ANALYZE'
}

export interface DashboardItem {
  id: string;
  html: string;
  data: any;
  prompt: string;
  timestamp: number;
}

// Updated AppConfig to match AppComposer component usage
export interface AppConfig {
  appType: GenerationType;
  techStack: string;
  features: string;
}

// Media generation types
export type AspectRatio = "1:1" | "2:3" | "3:2" | "3:4" | "4:3" | "9:16" | "16:9" | "21:9";
export type ImageSize = "1K" | "2K" | "4K";

export interface GenerationConfig {
  aspectRatio: AspectRatio;
  imageSize: ImageSize;
  videoResolution?: string;
  style?: string;
  appType?: string;
  techStack?: string;
  features?: string;
}

export interface MediaItem {
  id: string;
  type: 'image' | 'video' | 'text' | 'code';
  url: string;
  prompt: string;
  timestamp: number;
}
