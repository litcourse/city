export type CategoryLevel = 'National' | 'Social' | 'Individual';

export enum CategoryName {
  National = '国家层面',
  Social = '社会层面',
  Individual = '个人层面',
}

export interface CoreValue {
  id: string;
  name: string;
  level: CategoryLevel;
  color: string; // Tailwind class identifier
}

export interface GameItem {
  id: string;
  description: string; // The "Blueprint" text
  valueId: string; // Correct answer ID
  level: CategoryLevel;
  explanation: string; // The policy text or deep theory
  source?: string; // Optional source citation
}

export interface BuildingState {
  [valueId: string]: number; // 0 to 3 (level of building)
}

export interface GameState {
  score: number;
  completedItems: string[]; // IDs of answered items
  buildingLevels: BuildingState;
  errors: number;
}