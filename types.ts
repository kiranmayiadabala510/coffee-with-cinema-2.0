
export enum Genre {
  HORROR = 'Horror',
  ROMANCE = 'Romance',
  SCIFI = 'Sci-Fi',
  THRILLER = 'Thriller',
  COMEDY = 'Comedy'
}

export enum DraftType {
  DRAMATIC = 'Dramatic',
  CINEMATIC = 'Cinematic',
  MINIMAL = 'Minimal'
}

export interface Character {
  name: string;
  role: string;
  description: string;
  traits: string[];
}

export interface Scene {
  title: string;
  description: string;
  visualPrompt: string;
  audioPrompt: string;
}

export interface ScriptVariation {
  type: string;
  content: string;
}

export interface Project {
  id: string;
  username: string;
  title: string;
  storyline: string;
  genre: Genre;
  draftType: DraftType;
  screenplay: string;
  characters: Character[];
  soundDesign: string;
  scenes: Scene[];
  storyboardImages: string[]; // base64 urls
  narrationAudio?: string; // base64 url
  variations: ScriptVariation[];
  timestamp: number;
}

export interface GenerationState {
  isGenerating: boolean;
  step: string;
  progress: number;
}
