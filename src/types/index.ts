export interface MathProblem {
  id: string;
  input: string;
  inputType: 'handwriting' | 'photo' | 'keyboard';
  timestamp: number;
  solution?: Solution;
}

export interface Solution {
  steps: SolutionStep[];
  finalAnswer: string;
  alternativeMethods?: AlternativeMethod[];
  visualization?: VisualizationData;
}

export interface SolutionStep {
  id: string;
  description: string;
  expression: string;
  explanation?: string;
  expanded: boolean;
}

export interface AlternativeMethod {
  name: string;
  steps: SolutionStep[];
}

export interface VisualizationData {
  type: 'graph' | 'diagram' | 'table';
  data: any;
  equation?: string;
}

export interface DrawingStroke {
  points: Point[];
  timestamp: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface RecognizedSymbol {
  symbol: string;
  confidence: number;
  boundingBox: BoundingBox;
}

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Topic {
  id: string;
  name: string;
  category: string;
  isPremium: boolean;
  examples: string[];
}

export interface PracticeProblem {
  id: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  problem: string;
  solution: Solution;
}

export interface UserProfile {
  isPremium: boolean;
  problemsSolvedThisMonth: number;
  subscriptionExpiryDate?: number;
}

export type RootStackParamList = {
  Splash: undefined;
  Main: undefined;
  Solution: { problem: MathProblem };
  Topics: undefined;
  History: undefined;
  Camera: undefined;
  Premium: undefined;
};
