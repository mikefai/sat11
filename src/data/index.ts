import { DesmosBounds, DesmosExpression, ModuleId, ModuleMeta, Question } from '../types';
import { rwModule1Questions } from './rwModule1';
import { rwModule2Questions } from './rwModule2';
import { mathModule1Questions } from './mathModule1';
import { mathModule2Questions } from './mathModule2';

export const MODULES: ModuleMeta[] = [
  {
    id: 'rw1',
    section: 'rw',
    title: 'Reading and Writing — Module 1',
    shortTitle: 'R&W Mod 1',
    moduleNumber: 1,
    questionCount: 33,
    minutes: 39,
    description: 'Vocabulary in context, reading comprehension, data charts, grammar, transitions, and rhetorical synthesis.',
  },
  {
    id: 'rw2',
    section: 'rw',
    title: 'Reading and Writing — Module 2',
    shortTitle: 'R&W Mod 2',
    moduleNumber: 2,
    questionCount: 33,
    minutes: 39,
    description: 'Passage analysis, paired evidence, quantitative graphs, Standard English conventions, and synthesis.',
  },
  {
    id: 'math1',
    section: 'math',
    title: 'Math — Module 1',
    shortTitle: 'Math Mod 1',
    moduleNumber: 1,
    questionCount: 27,
    minutes: 43,
    description: 'Algebra, systems, quadratics, statistics, geometry, and trigonometry — with live Desmos walkthroughs.',
  },
  {
    id: 'math2',
    section: 'math',
    title: 'Math — Module 2',
    shortTitle: 'Math Mod 2',
    moduleNumber: 2,
    questionCount: 27,
    minutes: 43,
    description: 'Functions, tables, regressions, circles, inequalities, histograms, and unit conversions — with live Desmos walkthroughs.',
  },
];

export const QUESTIONS_BY_MODULE: Record<ModuleId, Question[]> = {
  rw1: rwModule1Questions,
  rw2: rwModule2Questions,
  math1: mathModule1Questions,
  math2: mathModule2Questions,
};

export const ALL_QUESTIONS: Question[] = [
  ...rwModule1Questions,
  ...rwModule2Questions,
  ...mathModule1Questions,
  ...mathModule2Questions,
];

export interface BeginnerLesson {
  id: string;
  title: string;
  shortcut: string;
  whenToUse: string;
  explanation: string;
  watchOut: string;
  bounds: DesmosBounds;
  degreeMode?: boolean;
  expressions: DesmosExpression[];
}

export const DESMOS_BEGINNER_LESSONS: BeginnerLesson[] = [
  {
    id: 'solve-one-var',
    title: 'Solve Any 1-Variable Equation Instantly',
    shortcut: 'Type equation with x → read the vertical line',
    whenToUse: 'Equations with one unknown like 8x² - 40 = 32 or 9(2x + 3) = 63.',
    explanation:
      'Whenever you type an equation using the letter x (and no y), Desmos draws a vertical line at every real solution! Click where the vertical line crosses the x-axis to see the exact value of x.',
    watchOut:
      'If the SAT uses another letter like t, k, or n, swap it to x when typing into Desmos so it graphs the solution line automatically.',
    bounds: { left: -6, right: 6, bottom: -4, top: 4 },
    expressions: [
      { id: 'ex1', latex: '8x^2-40=32', color: '#1E4ED8' },
      { id: 'p1', latex: '(3, 0)', color: '#0F766E', label: 'x = 3', showLabel: true },
      { id: 'p2', latex: '(-3, 0)', color: '#0F766E', label: 'x = -3', showLabel: true },
    ],
  },
  {
    id: 'systems-intersect',
    title: 'Solve Systems of Equations by Clicking the Intersection',
    shortcut: 'Line 1: eq 1  |  Line 2: eq 2  →  Click gray dot',
    whenToUse: 'Any system with two equations in x and y (linear, quadratic, or vertical lines).',
    explanation:
      'Type both equations exactly as printed—you do not need to solve for y first! Zoom out with the minus (–) button if needed, then click the gray dot where the two graphs cross to read (x, y).',
    watchOut:
      'Double-check whether the question asks for x, y, or something like x + y before selecting your answer.',
    bounds: { left: -10, right: 165, bottom: -10, top: 140 },
    expressions: [
      { id: 's1', latex: 'x+y=125', color: '#1E4ED8' },
      { id: 's2', latex: 'x+y+y=155', color: '#D97706' },
      { id: 'pt', latex: '(95, 30)', color: '#0F766E', label: '(95, 30)', showLabel: true },
    ],
  },
  {
    id: 'table-regression',
    title: 'Find Equations from Tables with Regression (~)',
    shortcut: 'Click "+" → Table, then type y1 ~ mx1 + b',
    whenToUse: 'Tables of values, two points on a line, slope of best-fit lines, or finding constants a, b, m.',
    explanation:
      'Click the "+" icon at the top left of Desmos and pick "table." Type your (x, y) pairs into x₁ and y₁. On the next line, replace "=" with the tilde "~" (Shift + key left of 1), like y1 ~ mx1 + b. Desmos calculates m and b instantly under PARAMETERS!',
    watchOut:
      'Make sure your table headers (x₁, y₁) match the subscripts in your regression (x1, y1).',
    bounds: { left: -1, right: 6, bottom: 10, top: 42 },
    expressions: [
      {
        id: 'tbl',
        type: 'table',
        columns: [
          { latex: 'x_1', values: ['1', '2', '3', '4'] },
          { latex: 'y_1', values: ['32', '28', '24', '20'] },
        ],
      },
      { id: 'reg', latex: 'y_1\\sim mx_1+b', color: '#0F766E' },
    ],
  },
  {
    id: 'equivalence-hack',
    title: 'Check Equivalent Expressions with Random Decimals',
    shortcut: 't = 2.3, s = 3.7 → compare numerical outputs',
    whenToUse: '"Which expression is equivalent to...?" questions with factoring, exponents, or multiple variables.',
    explanation:
      'Assign awkward decimal numbers (like 2.3 and 3.7) to the variables—avoid 0, 1, or 2 so wrong answers don’t accidentally tie. Type the original expression, then type each answer choice: the matching choice gives the exact same decimal!',
    watchOut:
      'Never create sliders named x or y (Desmos reserves x and y for graph axes). Swap x and y to a and b instead.',
    bounds: { left: -5, right: 5, bottom: -5, top: 5 },
    expressions: [
      { id: 't', latex: 't=2.3' },
      { id: 's', latex: 's=3.7' },
      { id: 'orig', latex: '64t^2s^3-56t^3s' },
      { id: 'ans', latex: '4t^2s(16s^2-14t)' },
    ],
  },
  {
    id: 'percent-fraction',
    title: 'Percentages, Fractions & Keystroke Shortcuts',
    shortcut: 'Type "sqrt", "%", "^", and click the Fraction icon',
    whenToUse: 'Percent increases/decreases, square roots, exponents, and turning decimals into exact SAT fractions.',
    explanation:
      'Typing "%" automatically inserts "% of" (e.g., 160 + 320% of 160 = 672). Typing "sqrt" creates √. Typing "/" makes a fraction. And clicking the small Fraction toggle icon on the far left of any decimal output converts it straight to a simplified fraction!',
    watchOut:
      'Always press the Right Arrow key (→) after typing inside an exponent, denominator, or square root so the next term goes back to the main line. Never type commas inside numbers (use 30000, not 30,000).',
    bounds: { left: -5, right: 5, bottom: -5, top: 5 },
    expressions: [
      { id: 'p1', latex: 'b=160+3.20\\cdot 160' },
      { id: 'p2', latex: 'a=b-0.55\\cdot b' },
      { id: 'f1', latex: '\\frac{572}{429}' },
    ],
  },
  {
    id: 'degrees-trig',
    title: 'Switch to Degrees Mode for Geometry & Trig',
    shortcut: 'Wrench Icon (top right) → Degrees',
    whenToUse: 'Any triangle question using sin, cos, tan, arcsin, arccos, or arctan with degree angles.',
    explanation:
      'Desmos defaults to Radians! Click the Wrench icon in the top-right corner of the graph and click "Degrees" at the bottom before computing sin(60), tan(Z), or arctan(15/15).',
    watchOut:
      'If sin(30) gives -0.988 instead of 0.5, you are still in Radians! Switch to Degrees immediately.',
    bounds: { left: -5, right: 5, bottom: -5, top: 5 },
    degreeMode: true,
    expressions: [
      { id: 's30', latex: '\\sin(30)' },
      { id: 'at', latex: '\\arctan\\left(\\frac{15}{15}\\right)' },
    ],
  },
];
