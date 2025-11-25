
export interface EquationComponents {
  monomerName: string;
  monomerStructure: string;
  monomerDescription: string;
  conditionDetails: string;
  polymerName: string;
  polymerStructure: string;
  polymerDescription: string;
}

export interface LabeledPoint {
  point: string;
  icon: string;
}

export interface EducationalContent {
  title: string;
  definition: string[];
  conditions: string[];
  equation: string;
  properties: LabeledPoint[];
  uses: LabeledPoint[];
  examTips: string[];
  equationComponents: EquationComponents;
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  content: EducationalContent | null;
}

export enum PolymerType {
  ETHENE = 'Ethene (乙烯)',
  PROPENE = 'Propene (丙烯)',
  CHLOROETHENE = 'Chloroethene (氯乙烯)',
  STYRENE = 'Styrene (苯乙烯)',
  PMMA = 'Perspex (有機玻璃 / PMMA)'
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number; // 0-3
  explanation: string;
}

export interface QuizState {
  isOpen: boolean;
  isLoading: boolean;
  questions: QuizQuestion[];
  currentQuestionIndex: number;
  score: number;
  showResult: boolean;
  selectedOption: number | null;
  isAnswerChecked: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
