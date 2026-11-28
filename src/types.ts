export type ModuleId = 'rw1' | 'rw2' | 'math1' | 'math2';

export interface DesmosExpression {
  id?: string;
  latex?: string;
  color?: string;
  lineStyle?: 'SOLID' | 'DASHED' | 'DOTTED';
  pointStyle?: 'POINT' | 'OPEN' | 'CROSS';
  label?: string;
  showLabel?: boolean;
  hidden?: boolean;
  type?: 'expression' | 'table';
  columns?: Array<{
    latex: string;
    values: string[];
    hidden?: boolean;
  }>;
}

export interface DesmosStep {
  title: string;
  /** Exact keystrokes or expression a beginner types into Desmos */
  typeInDesmos?: string;
  /** Plain-English beginner explanation of what to do & what to look for */
  instruction: string;
  /** Optional beginner tip about Desmos UI/shortcuts */
  beginnerTip?: string;
  /** Expressions to load into Desmos up through this step */
  expressions?: DesmosExpression[];
}

export interface DesmosBounds {
  left: number;
  right: number;
  bottom: number;
  top: number;
}

export interface DesmosSolution {
  /** Short badge describing the Desmos strategy (e.g., "Intersection", "Table + Regression", "Direct Computation") */
  strategy: string;
  /** One-sentence beginner-friendly summary of why Desmos helps here */
  overview: string;
  /** Whether calculator should switch to degrees mode */
  degreeMode?: boolean;
  /** Optimal graph viewport so the answer is immediately visible */
  bounds?: DesmosBounds;
  /** Ordered beginner steps — clicking any step loads its cumulative expressions */
  steps: DesmosStep[];
  /** All expressions loaded at once for "Load Complete Solution" */
  fullExpressions: DesmosExpression[];
}

export interface Choice {
  letter: 'A' | 'B' | 'C' | 'D';
  /** Supports inline LaTeX wrapped in $...$ and display LaTeX in $$...$$ */
  text: string;
  /** Optional custom figure key (e.g. for Math Mod 1 Q18 where each choice is a graph) */
  figureId?: string;
}

export interface Question {
  id: string;
  moduleId: ModuleId;
  number: number;
  section: 'rw' | 'math';
  /** Multiple choice or student-produced response (grid-in) */
  type: 'mcq' | 'spr';
  /** Optional skill/domain tag for study insights */
  domain: string;
  /** Optional passage, excerpt, notes, or setup text (supports HTML-safe custom markup: <u>, <em>, <strong>, bullets, and $...$ math) */
  passage?: string;
  /** Optional second text for paired-passage questions */
  passage2?: string;
  /** Optional attribution line (e.g., ©2019 by Akwaeke Emezi) */
  attribution?: string;
  /** Optional bulleted student notes for Rhetorical Synthesis questions */
  notes?: string[];
  /** Optional figure / chart / diagram / table identifier rendered by QuestionVisual */
  figureId?: string;
  /** The question prompt (supports $...$ LaTeX and $$...$$ display math) */
  prompt: string;
  /** Answer choices for MCQ */
  choices?: Choice[];
  /** Correct answer letter for MCQ, or canonical answer string for SPR */
  correctAnswer: string;
  /** Accepted equivalent answers for SPR (e.g., ["43/5", "8.6"]) */
  acceptedAnswers?: string[];
  /** Clear explanation of why the correct answer is right */
  explanation: string;
  /** Dedicated interactive Desmos solution & beginner walkthrough (for every Math question) */
  desmos?: DesmosSolution;
}

export interface ModuleMeta {
  id: ModuleId;
  section: 'rw' | 'math';
  title: string;
  shortTitle: string;
  moduleNumber: 1 | 2;
  questionCount: number;
  minutes: number;
  description: string;
}
