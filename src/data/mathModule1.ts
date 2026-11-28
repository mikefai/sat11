import { Question } from '../types';

export const mathModule1Questions: Question[] = [
  {
    id: 'math1-1',
    moduleId: 'math1',
    number: 1,
    section: 'math',
    type: 'mcq',
    domain: 'Geometry and Trigonometry',
    figureId: 'math1-q1',
    prompt: 'In the triangle shown, $PQ = QR$. What is the value of $x$?',
    choices: [
      { letter: 'A', text: '156' },
      { letter: 'B', text: '66' },
      { letter: 'C', text: '48' },
      { letter: 'D', text: '24' },
    ],
    correctAnswer: 'D',
    explanation:
      'Because the interior angles of any triangle sum to $180^\\circ$, we have $24 + 132 + x = 180$, which gives $x = 24$. (Equivalently, since $PQ = QR$, triangle $PQR$ is isosceles, so its base angles $\\angle P$ and $\\angle R$ are equal: $x = 24$.)',
    desmos: {
      strategy: 'Direct Arithmetic / Equation Solver',
      overview: 'Use Desmos as a fast solver for the triangle angle-sum equation $24 + 132 + x = 180$.',
      bounds: { left: -5, right: 35, bottom: -10, top: 10 },
      steps: [
        {
          title: 'Enter the triangle angle-sum equation',
          typeInDesmos: '24 + 132 + x = 180',
          instruction:
            'Click in expression box 1 on the left side of Desmos and type 24 + 132 + x = 180. Desmos automatically draws a vertical line at the exact solution.',
          beginnerTip:
            'Whenever an equation has only ONE variable and you call it x, Desmos solves it automatically by drawing a vertical line at the answer!',
          expressions: [{ id: 'eq1', latex: '24+132+x=180', color: '#1E4ED8' }],
        },
        {
          title: 'Click the vertical line (or subtract directly)',
          typeInDesmos: '180 - 132 - 24',
          instruction:
            'Click anywhere on the blue vertical line where it crosses the x-axis to see (24, 0), or type 180 - 132 - 24 on line 2 to read 24 immediately on the right side of the box.',
          expressions: [
            { id: 'eq1', latex: '24+132+x=180', color: '#1E4ED8' },
            { id: 'calc', latex: '180-132-24' },
            { id: 'pt', latex: '(24, 0)', color: '#0F766E', label: 'x = 24', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'eq1', latex: '24+132+x=180', color: '#1E4ED8' },
        { id: 'calc', latex: '180-132-24' },
        { id: 'pt', latex: '(24, 0)', color: '#0F766E', label: 'x = 24', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-2',
    moduleId: 'math1',
    number: 2,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    prompt: '$$4x + 1 = 33$$\nWhich equation has the same solution as the given equation?',
    choices: [
      { letter: 'A', text: '$4x = 32$' },
      { letter: 'B', text: '$4x = 5$' },
      { letter: 'C', text: '$4x = 1$' },
      { letter: 'D', text: '$4x = -32$' },
    ],
    correctAnswer: 'A',
    explanation:
      'Subtracting $1$ from both sides of $4x + 1 = 33$ produces $4x = 32$ (both have solution $x = 8$).',
    desmos: {
      strategy: 'Graph Matching',
      overview: 'Graph the original equation as a vertical line, then see which answer choice draws the exact same line.',
      bounds: { left: -12, right: 14, bottom: -6, top: 6 },
      steps: [
        {
          title: 'Graph the original equation',
          typeInDesmos: '4x + 1 = 33',
          instruction:
            'Type 4x + 1 = 33 in box 1. Desmos draws a vertical line at x = 8. That means x = 8 is the solution.',
          beginnerTip: 'Two single-variable equations have the same solution if and only if their vertical lines overlap completely.',
          expressions: [{ id: 'orig', latex: '4x+1=33', color: '#1E4ED8' }],
        },
        {
          title: 'Test Choice A',
          typeInDesmos: '4x = 32',
          instruction:
            'Type 4x = 32 in box 2. Notice the dashed teal line lands right on top of x = 8! Choices B, C, and D land at x = 1.25, x = 0.25, and x = -8.',
          expressions: [
            { id: 'orig', latex: '4x+1=33', color: '#1E4ED8' },
            { id: 'ans', latex: '4x=32', color: '#0F766E', lineStyle: 'DASHED' },
            { id: 'pt', latex: '(8, 0)', color: '#0F766E', label: 'Same solution: x = 8', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'orig', latex: '4x+1=33', color: '#1E4ED8' },
        { id: 'ans', latex: '4x=32', color: '#0F766E', lineStyle: 'DASHED' },
        { id: 'pt', latex: '(8, 0)', color: '#0F766E', label: 'Same solution: x = 8', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-3',
    moduleId: 'math1',
    number: 3,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    prompt:
      'For the linear function $f$, the graph of $y = f(x)$ in the $xy$-plane has a slope of $7$ and passes through the point $(0, 5)$. Which equation defines $f$?',
    choices: [
      { letter: 'A', text: '$f(x) = 5x$' },
      { letter: 'B', text: '$f(x) = 35x$' },
      { letter: 'C', text: '$f(x) = 7x + 5$' },
      { letter: 'D', text: '$f(x) = 12x + 5$' },
    ],
    correctAnswer: 'C',
    explanation:
      'In slope-intercept form $f(x) = mx + b$, the slope is $m = 7$ and the $y$-intercept from $(0, 5)$ is $b = 5$, giving $f(x) = 7x + 5$.',
    desmos: {
      strategy: 'Point Verification & Graphing',
      overview: 'Plot $(0, 5)$ and a second point using slope $7$ (right 1, up 7 to $(1, 12)$), then check which choice hits both.',
      bounds: { left: -3, right: 5, bottom: -2, top: 16 },
      steps: [
        {
          title: 'Plot the given y-intercept and a slope point',
          typeInDesmos: '(0, 5)  and  (1, 12)',
          instruction:
            'Type (0, 5) on line 1. Because slope is 7 (up 7 for every 1 right), add a second point (1, 12) on line 2.',
          beginnerTip: 'You can plot any point in Desmos by typing parentheses around two numbers separated by a comma, like (0, 5).',
          expressions: [
            { id: 'p1', latex: '(0, 5)', color: '#1E4ED8', label: '(0, 5)', showLabel: true },
            { id: 'p2', latex: '(1, 12)', color: '#1E4ED8', label: '(1, 12) — slope 7', showLabel: true },
          ],
        },
        {
          title: 'Graph Choice C to confirm',
          typeInDesmos: 'f(x) = 7x + 5',
          instruction:
            'Type f(x) = 7x + 5. The line passes cleanly through both (0, 5) and (1, 12). Choice D passes through (0, 5) but misses (1, 12).',
          expressions: [
            { id: 'p1', latex: '(0, 5)', color: '#1E4ED8', label: '(0, 5)', showLabel: true },
            { id: 'p2', latex: '(1, 12)', color: '#1E4ED8', label: '(1, 12)', showLabel: true },
            { id: 'fn', latex: 'f(x)=7x+5', color: '#0F766E' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'p1', latex: '(0, 5)', color: '#1E4ED8', label: '(0, 5)', showLabel: true },
        { id: 'p2', latex: '(1, 12)', color: '#1E4ED8', label: '(1, 12)', showLabel: true },
        { id: 'fn', latex: 'f(x)=7x+5', color: '#0F766E' },
      ],
    },
  },
  {
    id: 'math1-4',
    moduleId: 'math1',
    number: 4,
    section: 'math',
    type: 'mcq',
    domain: 'Advanced Math',
    prompt: '$$8x^2 - 40 = 32$$\nWhat is the positive solution to the given equation?',
    choices: [
      { letter: 'A', text: '3' },
      { letter: 'B', text: '4' },
      { letter: 'C', text: '9' },
      { letter: 'D', text: '72' },
    ],
    correctAnswer: 'A',
    explanation:
      'Add $40$ to both sides to get $8x^2 = 72$, divide by $8$ to get $x^2 = 9$, and take the positive square root: $x = 3$.',
    desmos: {
      strategy: 'Direct Equation Graph',
      overview: 'Type the equation exactly as written—Desmos draws vertical lines at both solutions.',
      bounds: { left: -6, right: 6, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Type the equation into Desmos',
          typeInDesmos: '8x^2 - 40 = 32',
          instruction:
            'Type 8x, then press Shift+6 (^) and type 2 for the exponent, then press the Right Arrow key so you exit the exponent before typing - 40 = 32.',
          beginnerTip: 'Always press the Right Arrow key after typing an exponent so the rest of the formula doesn’t stay tiny up in the exponent!',
          expressions: [{ id: 'eq', latex: '8x^2-40=32', color: '#1E4ED8' }],
        },
        {
          title: 'Read the positive solution',
          instruction:
            'Desmos draws two vertical lines: one at x = -3 and one at x = 3. Because the question asks for the POSITIVE solution, pick 3 (Choice A).',
          expressions: [
            { id: 'eq', latex: '8x^2-40=32', color: '#1E4ED8' },
            { id: 'p1', latex: '(3, 0)', color: '#0F766E', label: 'Positive solution: x = 3', showLabel: true },
            { id: 'p2', latex: '(-3, 0)', color: '#64748B', label: 'x = -3', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'eq', latex: '8x^2-40=32', color: '#1E4ED8' },
        { id: 'p1', latex: '(3, 0)', color: '#0F766E', label: 'Positive solution: x = 3', showLabel: true },
        { id: 'p2', latex: '(-3, 0)', color: '#64748B', label: 'x = -3', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-5',
    moduleId: 'math1',
    number: 5,
    section: 'math',
    type: 'mcq',
    domain: 'Problem-Solving and Data Analysis',
    figureId: 'math1-q5',
    passage:
      'A total of $50$ children attended a summer camp and were offered $4$ types of sandwiches. The table shows the number of children who chose each type of sandwich.',
    prompt:
      'If one of these children is selected at random, what is the probability of selecting a child who chose a vegetarian sandwich?',
    choices: [
      { letter: 'A', text: '$\\dfrac{9}{100}$' },
      { letter: 'B', text: '$\\dfrac{9}{50}$' },
      { letter: 'C', text: '$\\dfrac{1}{4}$' },
      { letter: 'D', text: '$\\dfrac{9}{10}$' },
    ],
    correctAnswer: 'B',
    explanation:
      'There are $9$ children who chose a vegetarian sandwich out of $50$ children total, so the probability is $\\frac{9}{50}$.',
    desmos: {
      strategy: 'Direct Calculation & Fraction Check',
      overview: 'Compute favorable outcomes divided by total outcomes in Desmos, and use the Fraction toggle to check if it simplifies.',
      bounds: { left: -5, right: 5, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Divide vegetarian count by total children',
          typeInDesmos: '9 / 50',
          instruction:
            'Type 9/50 in Desmos (the forward slash / automatically creates a fraction). Desmos displays 0.18.',
          beginnerTip: 'Click the small circle with two boxes (fraction button) on the far left of the expression box to convert any decimal back into a simplified fraction!',
          expressions: [{ id: 'p', latex: '\\frac{9}{50}' }],
        },
        {
          title: 'Verify the total adds to 50',
          typeInDesmos: '15 + 23 + 3 + 9',
          instruction:
            'Optional sanity check: type 15 + 23 + 3 + 9 to confirm the denominator is 50. The simplified fraction is 9/50 (Choice B).',
          expressions: [
            { id: 'p', latex: '\\frac{9}{50}' },
            { id: 'sum', latex: '15+23+3+9' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'p', latex: '\\frac{9}{50}' },
        { id: 'sum', latex: '15+23+3+9' },
      ],
    },
  },
  {
    id: 'math1-6',
    moduleId: 'math1',
    number: 6,
    section: 'math',
    type: 'spr',
    domain: 'Problem-Solving and Data Analysis',
    prompt:
      'Amara grows cherry tomatoes in her backyard. This year, she harvested $750$ cherry tomatoes and gave $10\\%$ of them to her neighbor. How many of the harvested cherry tomatoes did Amara give to her neighbor?',
    correctAnswer: '75',
    acceptedAnswers: ['75'],
    explanation: '$10\\%$ of $750$ is $0.10 \\times 750 = 75$.',
    desmos: {
      strategy: 'Built-in Percentage Shortcut',
      overview: 'Desmos has a built-in "% of" feature—you don’t even have to convert percents to decimals!',
      bounds: { left: -5, right: 5, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Type 10% of 750 directly',
          typeInDesmos: '10% of 750',
          instruction:
            'In box 1, type 10 then press % (Shift+5). Desmos automatically writes "10% of "—just type 750 after it! Desmos immediately shows = 75.',
          beginnerTip: 'The "% of" shortcut in Desmos prevents decimal-place mistakes like typing 0.01 instead of 0.10.',
          expressions: [{ id: 'pct', latex: '0.10\\cdot 750' }],
        },
      ],
      fullExpressions: [{ id: 'pct', latex: '0.10\\cdot 750' }],
    },
  },
  {
    id: 'math1-7',
    moduleId: 'math1',
    number: 7,
    section: 'math',
    type: 'spr',
    domain: 'Algebra',
    prompt:
      '$$x + y = 125$$\n$$x + y + y = 155$$\nThe solution to the given system of equations is $(x, y)$. What is the value of $y$?',
    correctAnswer: '30',
    acceptedAnswers: ['30'],
    explanation:
      'Substitute $x + y = 125$ into the second equation: $125 + y = 155$, so $y = 30$.',
    desmos: {
      strategy: 'System Intersection',
      overview: 'Whenever you see a system of two equations in $x$ and $y$, type both lines into Desmos and click where they cross!',
      bounds: { left: -10, right: 165, bottom: -10, top: 140 },
      steps: [
        {
          title: 'Enter both equations exactly as printed',
          typeInDesmos: 'Line 1: x + y = 125   |   Line 2: x + y + y = 155',
          instruction:
            'Type x + y = 125 in box 1, press Enter, and type x + y + y = 155 in box 2. You do NOT need to simplify x + y + y into x + 2y—Desmos understands it as-is!',
          beginnerTip: 'If you don’t see the lines on screen right away, click the minus (–) zoom-out button on the right side of Desmos until the lines appear.',
          expressions: [
            { id: 'e1', latex: 'x+y=125', color: '#1E4ED8' },
            { id: 'e2', latex: 'x+y+y=155', color: '#D97706' },
          ],
        },
        {
          title: 'Click the gray intersection dot',
          instruction:
            'Click on either line near where they cross, then click the gray dot at (95, 30). Since the question asks for y (the second number), the answer is 30.',
          expressions: [
            { id: 'e1', latex: 'x+y=125', color: '#1E4ED8' },
            { id: 'e2', latex: 'x+y+y=155', color: '#D97706' },
            { id: 'pt', latex: '(95, 30)', color: '#0F766E', label: 'Intersection (95, 30) → y = 30', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'e1', latex: 'x+y=125', color: '#1E4ED8' },
        { id: 'e2', latex: 'x+y+y=155', color: '#D97706' },
        { id: 'pt', latex: '(95, 30)', color: '#0F766E', label: 'Intersection (95, 30) → y = 30', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-8',
    moduleId: 'math1',
    number: 8,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    prompt:
      'In a chess tournament, each participant earns $1$ point for each game the participant plays that ends in a draw and $3$ points for each game the participant wins. A certain participant in this tournament has earned $41$ points. Which equation represents this situation, where $d$ represents the number of games this participant has played that ended in a draw and $w$ represents the number of games this participant has won?',
    choices: [
      { letter: 'A', text: '$d + 3w = 41$' },
      { letter: 'B', text: '$3d + w = 41$' },
      { letter: 'C', text: '$d + \\dfrac{w}{3} = 41$' },
      { letter: 'D', text: '$\\dfrac{d}{3} + w = 41$' },
    ],
    correctAnswer: 'A',
    explanation:
      'Each draw gives $1$ point ($1 \\cdot d = d$) and each win gives $3$ points ($3 \\cdot w = 3w$). Summing these to $41$ gives $d + 3w = 41$.',
    desmos: {
      strategy: 'Test-Case Verification',
      overview: 'When translating a word problem into an equation, pick concrete numbers for $d$ and $w$ and let Desmos verify which equation gives 41.',
      bounds: { left: -5, right: 45, bottom: -2, top: 20 },
      steps: [
        {
          title: 'Pick a realistic example of draws and wins',
          typeInDesmos: 'd = 5  and  w = 12',
          instruction:
            'Suppose the player had 5 draws (5 × 1 = 5 pts) and 12 wins (12 × 3 = 36 pts). That totals 5 + 36 = 41 points! Type d = 5 on line 1 and w = 12 on line 2.',
          beginnerTip: 'Testing a real example in Desmos is the best safeguard against accidentally swapping variables like 3d + w vs. d + 3w.',
          expressions: [
            { id: 'd', latex: 'd=5' },
            { id: 'w', latex: 'w=12' },
            { id: 'pts', latex: '1\\cdot d + 3\\cdot w' },
          ],
        },
        {
          title: 'Evaluate the left side of each choice',
          typeInDesmos: 'd + 3w   vs.   3d + w',
          instruction:
            'Type d + 3w (= 41, match!) and 3d + w (= 27, wrong). Only Choice A produces 41.',
          expressions: [
            { id: 'd', latex: 'd=5' },
            { id: 'w', latex: 'w=12' },
            { id: 'cA', latex: 'd+3w' },
            { id: 'cB', latex: '3d+w' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'd', latex: 'd=5' },
        { id: 'w', latex: 'w=12' },
        { id: 'cA', latex: 'd+3w' },
        { id: 'cB', latex: '3d+w' },
      ],
    },
  },
  {
    id: 'math1-9',
    moduleId: 'math1',
    number: 9,
    section: 'math',
    type: 'mcq',
    domain: 'Advanced Math',
    prompt:
      'The function $g$ is defined by $g(x) = \\sqrt{x} + 300$. What is the value of $g(x)$ when $x = 81$?',
    choices: [
      { letter: 'A', text: '9' },
      { letter: 'B', text: '300' },
      { letter: 'C', text: '309' },
      { letter: 'D', text: '381' },
    ],
    correctAnswer: 'C',
    explanation: 'Substitute $x = 81$: $g(81) = \\sqrt{81} + 300 = 9 + 300 = 309$.',
    desmos: {
      strategy: 'Function Evaluation',
      overview: 'Define $g(x)$ in Desmos, then type $g(81)$ on the next line to compute the answer with zero mental math errors.',
      bounds: { left: -10, right: 100, bottom: 280, top: 330 },
      steps: [
        {
          title: 'Define the function g(x)',
          typeInDesmos: 'g(x) = sqrt(x) + 300',
          instruction:
            'Type g(x) = sqrt — as soon as you finish typing "sqrt", Desmos turns it into a √ symbol! Type x, press the Right Arrow key to exit the square root, then type + 300.',
          beginnerTip: 'Always press Right Arrow after typing inside a square root √ so "+ 300" stays OUTSIDE the radical!',
          expressions: [{ id: 'g', latex: 'g(x)=\\sqrt{x}+300', color: '#1E4ED8' }],
        },
        {
          title: 'Evaluate g(81)',
          typeInDesmos: 'g(81)',
          instruction:
            'Press Enter to go to box 2 and type g(81). Desmos immediately displays = 309 (Choice C).',
          expressions: [
            { id: 'g', latex: 'g(x)=\\sqrt{x}+300', color: '#1E4ED8' },
            { id: 'eval', latex: 'g(81)' },
            { id: 'pt', latex: '(81, g(81))', color: '#0F766E', label: '(81, 309)', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'g', latex: 'g(x)=\\sqrt{x}+300', color: '#1E4ED8' },
        { id: 'eval', latex: 'g(81)' },
        { id: 'pt', latex: '(81, g(81))', color: '#0F766E', label: '(81, 309)', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-10',
    moduleId: 'math1',
    number: 10,
    section: 'math',
    type: 'mcq',
    domain: 'Problem-Solving and Data Analysis',
    prompt:
      'A cable provider wanted to know how many of its $30{,}000$ customers would be interested in a new service plan. The provider selected $300$ customers at random and asked each customer whether the customer would be interested in the new plan. Of those surveyed, $8$ said they would be interested. Which of the following is the best estimate of the total number of customers who would be interested in the new service plan?',
    choices: [
      { letter: 'A', text: '8' },
      { letter: 'B', text: '80' },
      { letter: 'C', text: '800' },
      { letter: 'D', text: '8,000' },
    ],
    correctAnswer: 'C',
    explanation:
      'The sample proportion is $\\frac{8}{300}$. Applying this proportion to the population of $30{,}000$ customers gives $\\frac{8}{300} \\times 30{,}000 = 800$.',
    desmos: {
      strategy: 'Proportion Solver',
      overview: 'Set up the proportion $\\frac{8}{300} = \\frac{x}{30000}$ or multiply directly in Desmos—no dropping zeros by mistake!',
      bounds: { left: -100, right: 1200, bottom: -10, top: 10 },
      steps: [
        {
          title: 'Multiply the sample rate by the total population',
          typeInDesmos: '(8/300) * 30000',
          instruction:
            'Type 8/300, press Right Arrow to exit the denominator, then type * 30000 (do NOT type commas in numbers inside Desmos!). Desmos outputs 800.',
          beginnerTip: 'Never type commas in large numbers in Desmos (type 30000, not 30,000)—Desmos treats commas as separating coordinates or lists.',
          expressions: [{ id: 'calc', latex: '\\frac{8}{300}\\cdot 30000' }],
        },
        {
          title: 'Alternative: Solve as a proportion',
          typeInDesmos: '8/300 = x/30000',
          instruction:
            'You can also type 8/300 = x/30000 directly! Desmos draws a vertical line right at x = 800 (Choice C).',
          expressions: [
            { id: 'calc', latex: '\\frac{8}{300}\\cdot 30000' },
            { id: 'prop', latex: '\\frac{8}{300}=\\frac{x}{30000}', color: '#1E4ED8' },
            { id: 'pt', latex: '(800, 0)', color: '#0F766E', label: 'x = 800', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'calc', latex: '\\frac{8}{300}\\cdot 30000' },
        { id: 'prop', latex: '\\frac{8}{300}=\\frac{x}{30000}', color: '#1E4ED8' },
        { id: 'pt', latex: '(800, 0)', color: '#0F766E', label: 'x = 800', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-11',
    moduleId: 'math1',
    number: 11,
    section: 'math',
    type: 'mcq',
    domain: 'Advanced Math',
    prompt: 'Which expression is equivalent to $64t^2s^3 - 56t^3s$?',
    choices: [
      { letter: 'A', text: '$4ts(16s^2 - 14ts)$' },
      { letter: 'B', text: '$4ts(16t^2s^2 - 14t)$' },
      { letter: 'C', text: '$4t^2s(16ts - 14s)$' },
      { letter: 'D', text: '$4t^2s(16s^2 - 14t)$' },
    ],
    correctAnswer: 'D',
    explanation:
      'Factor out $4t^2s$ from both terms: $64t^2s^3 = 4t^2s(16s^2)$ and $-56t^3s = 4t^2s(-14t)$, leaving $4t^2s(16s^2 - 14t)$.',
    desmos: {
      strategy: 'Two-Variable Equivalence Hack',
      overview: 'When asked "Which expression is equivalent?" with letters like $t$ and $s$, assign random decimals to $t$ and $s$ and match the numerical result!',
      bounds: { left: -5, right: 5, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Assign random decimal values to t and s',
          typeInDesmos: 't = 2.3   |   s = 3.7',
          instruction:
            'Type t = 2.3 on line 1 and s = 3.7 on line 2. Avoid 0, 1, or 2 because different formulas can accidentally tie at small integers.',
          beginnerTip: 'The "Random Decimal Plug-In" works on almost EVERY equivalent-expression SAT question with 2+ variables!',
          expressions: [
            { id: 't', latex: 't=2.3' },
            { id: 's', latex: 's=3.7' },
          ],
        },
        {
          title: 'Evaluate the original expression',
          typeInDesmos: '64t^2s^3 - 56t^3s',
          instruction:
            'Type 64t^2s^3 - 56t^3s on line 3. Remember to press Right Arrow after each exponent! Desmos gives 14635.75248.',
          expressions: [
            { id: 't', latex: 't=2.3' },
            { id: 's', latex: 's=3.7' },
            { id: 'orig', latex: '64t^2s^3-56t^3s' },
          ],
        },
        {
          title: 'Type the answer choices and spot the exact match',
          typeInDesmos: '4t^2s(16s^2 - 14t)',
          instruction:
            'Type each answer choice below. Choices A, B, and C give different numbers, while Choice D gives the exact same value: 14635.75248!',
          expressions: [
            { id: 't', latex: 't=2.3' },
            { id: 's', latex: 's=3.7' },
            { id: 'orig', latex: '64t^2s^3-56t^3s' },
            { id: 'cA', latex: '4ts(16s^2-14ts)' },
            { id: 'cD', latex: '4t^2s(16s^2-14t)' },
          ],
        },
      ],
      fullExpressions: [
        { id: 't', latex: 't=2.3' },
        { id: 's', latex: 's=3.7' },
        { id: 'orig', latex: '64t^2s^3-56t^3s' },
        { id: 'cA', latex: '4ts(16s^2-14ts)' },
        { id: 'cD', latex: '4t^2s(16s^2-14t)' },
      ],
    },
  },
  {
    id: 'math1-12',
    moduleId: 'math1',
    number: 12,
    section: 'math',
    type: 'mcq',
    domain: 'Advanced Math',
    prompt:
      '$$x + 5 = 14$$\n$$y = 4x^2 + 4$$\nAt what point $(x, y)$ do the graphs of the equations in the given system intersect?',
    choices: [
      { letter: 'A', text: '$(9, 324)$' },
      { letter: 'B', text: '$(9, 328)$' },
      { letter: 'C', text: '$(14, 4)$' },
      { letter: 'D', text: '$(14, 788)$' },
    ],
    correctAnswer: 'B',
    explanation:
      'From $x + 5 = 14$, we get $x = 9$. Substituting into the second equation gives $y = 4(9)^2 + 4 = 4(81) + 4 = 328$, so the intersection is $(9, 328)$.',
    desmos: {
      strategy: 'Graph Intersection',
      overview: 'Graph both equations in Desmos, zoom out to see $y = 328$, and click the gray intersection dot.',
      bounds: { left: -5, right: 20, bottom: -20, top: 380 },
      steps: [
        {
          title: 'Graph both equations',
          typeInDesmos: 'x + 5 = 14   |   y = 4x^2 + 4',
          instruction:
            'Enter x + 5 = 14 on line 1 (a vertical line at x = 9) and y = 4x^2 + 4 on line 2 (a parabola).',
          beginnerTip: 'Because y goes up to 328, click the Wrench icon (top right) and set the Y-Axis max to 400—or scroll/pinch to zoom out!',
          expressions: [
            { id: 'e1', latex: 'x+5=14', color: '#1E4ED8' },
            { id: 'e2', latex: 'y=4x^2+4', color: '#D97706' },
          ],
        },
        {
          title: 'Click the intersection dot',
          instruction:
            'Click where the vertical blue line meets the orange parabola. Desmos shows (9, 328) — Choice B!',
          expressions: [
            { id: 'e1', latex: 'x+5=14', color: '#1E4ED8' },
            { id: 'e2', latex: 'y=4x^2+4', color: '#D97706' },
            { id: 'pt', latex: '(9, 328)', color: '#0F766E', label: '(9, 328)', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'e1', latex: 'x+5=14', color: '#1E4ED8' },
        { id: 'e2', latex: 'y=4x^2+4', color: '#D97706' },
        { id: 'pt', latex: '(9, 328)', color: '#0F766E', label: '(9, 328)', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-13',
    moduleId: 'math1',
    number: 13,
    section: 'math',
    type: 'spr',
    domain: 'Algebra',
    prompt:
      '$$8x + 11y = 170$$\nThe equation gives the possible combinations of the number of 2009 premium grade Log Cabin Pennies, $x$, and the number of 1996 select grade Lincoln Pennies, $y$, in a collection that is worth a total of $\\$170$. If there are $6$ 1996 select grade Lincoln Pennies in the collection, how many 2009 premium grade Log Cabin Pennies are in the collection?',
    correctAnswer: '13',
    acceptedAnswers: ['13'],
    explanation:
      'Substitute $y = 6$ into $8x + 11y = 170$: $8x + 11(6) = 170 \\implies 8x + 66 = 170 \\implies 8x = 104 \\implies x = 13$.',
    desmos: {
      strategy: 'Line Intersection',
      overview: 'Graph $8x + 11y = 170$ together with $y = 6$ and click the intersection point to read $x$.',
      bounds: { left: -2, right: 25, bottom: -2, top: 18 },
      steps: [
        {
          title: 'Graph the equation and the given value y = 6',
          typeInDesmos: '8x + 11y = 170   |   y = 6',
          instruction:
            'Enter 8x + 11y = 170 on line 1 and y = 6 on line 2 (because y is the number of 1996 Lincoln Pennies).',
          beginnerTip: 'Typing y = 6 instead of doing mental substitution saves you from arithmetic slips under time pressure.',
          expressions: [
            { id: 'e1', latex: '8x+11y=170', color: '#1E4ED8' },
            { id: 'e2', latex: 'y=6', color: '#D97706' },
          ],
        },
        {
          title: 'Click the intersection to read x',
          instruction:
            'Click the gray intersection dot: (13, 6). The x-coordinate is 13, so there are 13 Log Cabin Pennies.',
          expressions: [
            { id: 'e1', latex: '8x+11y=170', color: '#1E4ED8' },
            { id: 'e2', latex: 'y=6', color: '#D97706' },
            { id: 'pt', latex: '(13, 6)', color: '#0F766E', label: '(13, 6) → x = 13', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'e1', latex: '8x+11y=170', color: '#1E4ED8' },
        { id: 'e2', latex: 'y=6', color: '#D97706' },
        { id: 'pt', latex: '(13, 6)', color: '#0F766E', label: '(13, 6) → x = 13', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-14',
    moduleId: 'math1',
    number: 14,
    section: 'math',
    type: 'spr',
    domain: 'Advanced Math',
    prompt:
      'The population of the town of Smithville doubled every $75$ years from $1659$ to $1959$. The population of this town was $240{,}000$ in $1959$. What was the population of this town in $1659$?',
    correctAnswer: '15000',
    acceptedAnswers: ['15000'],
    explanation:
      'From $1659$ to $1959$ is $1959 - 1659 = 300$ years, which is $300 / 75 = 4$ doubling periods. Thus $P_0 \\cdot 2^4 = 240{,}000 \\implies 16 P_0 = 240{,}000 \\implies P_0 = 15{,}000$.',
    desmos: {
      strategy: 'Exponential Model Calculation',
      overview: 'Count how many 75-year periods passed, then divide $240000$ by $2^{\text{periods}}$ in Desmos.',
      bounds: { left: -5, right: 5, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Find the number of doubling periods',
          typeInDesmos: '(1959 - 1659) / 75',
          instruction:
            'Type (1959 - 1659)/75 in box 1. Desmos shows 4 — meaning the population doubled 4 times.',
          expressions: [{ id: 'p', latex: '\\frac{1959-1659}{75}' }],
        },
        {
          title: 'Work backward by dividing by 2^4',
          typeInDesmos: '240000 / 2^4',
          instruction:
            'Type 240000 / 2^4 in box 2 (or 240000 / 2^((1959-1659)/75)). Desmos outputs 15000.',
          beginnerTip: 'You can also write x * 2^4 = 240000 and let Desmos solve for x, or use a quick calculation line.',
          expressions: [
            { id: 'p', latex: '\\frac{1959-1659}{75}' },
            { id: 'ans', latex: '\\frac{240000}{2^4}' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'p', latex: '\\frac{1959-1659}{75}' },
        { id: 'ans', latex: '\\frac{240000}{2^4}' },
      ],
    },
  },
  {
    id: 'math1-15',
    moduleId: 'math1',
    number: 15,
    section: 'math',
    type: 'mcq',
    domain: 'Problem-Solving and Data Analysis',
    figureId: 'math1-q15',
    passage: 'The scatterplot shows the relationship between $x$ and $y$. A line of best fit is also shown.',
    prompt: 'Which of the following is closest to the slope of this line of best fit?',
    choices: [
      { letter: 'A', text: '0.60' },
      { letter: 'B', text: '2.50' },
      { letter: 'C', text: '7.80' },
      { letter: 'D', text: '8.00' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pick two clear points on the line of best fit: roughly $(0, 3.2)$ and $(8, 8.0)$. The slope is $\\frac{8.0 - 3.2}{8 - 0} = \\frac{4.8}{8} = 0.60$.',
    desmos: {
      strategy: 'Table + Linear Regression (~)',
      overview: 'Enter two points from the line (or the 5 scatterplot dots!) into a Desmos Table and run `y_1 ~ m x_1 + b` to compute the slope automatically.',
      bounds: { left: -1, right: 11, bottom: -1, top: 11 },
      steps: [
        {
          title: 'Create a Table with points from the line of best fit',
          typeInDesmos: 'Click "+" → Table, enter (0, 3.2) and (8, 8)',
          instruction:
            'Click the "+" button at the top-left of Desmos and choose "table". Enter two points right on the printed line: x₁ = 0, y₁ = 3.2 and x₁ = 8, y₁ = 8.',
          beginnerTip: 'Tables are one of the most powerful Digital SAT Desmos tools! Whenever you see points on a line or a data table, put them into a Desmos Table.',
          expressions: [
            {
              id: 'tbl',
              type: 'table',
              columns: [
                { latex: 'x_1', values: ['0', '8'] },
                { latex: 'y_1', values: ['3.2', '8'] },
              ],
            },
          ],
        },
        {
          title: 'Run linear regression with the tilde (~)',
          typeInDesmos: 'y1 ~ mx1 + b',
          instruction:
            'In box 2, type y1 ~ mx1 + b (the ~ key is Shift + the key left of 1; typing y1 automatically makes y₁). Desmos prints m = 0.6 under PARAMETERS — Choice A!',
          beginnerTip: 'The tilde (~) tells Desmos "find the best-fit values of m and b for my table data." You will use this constantly on the SAT!',
          expressions: [
            {
              id: 'tbl',
              type: 'table',
              columns: [
                { latex: 'x_1', values: ['0', '8'] },
                { latex: 'y_1', values: ['3.2', '8'] },
              ],
            },
            { id: 'reg', latex: 'y_1\\sim mx_1+b', color: '#0F766E' },
          ],
        },
      ],
      fullExpressions: [
        {
          id: 'tbl',
          type: 'table',
          columns: [
            { latex: 'x_1', values: ['0', '8'] },
            { latex: 'y_1', values: ['3.2', '8'] },
          ],
        },
        { id: 'reg', latex: 'y_1\\sim mx_1+b', color: '#0F766E' },
      ],
    },
  },
  {
    id: 'math1-16',
    moduleId: 'math1',
    number: 16,
    section: 'math',
    type: 'mcq',
    domain: 'Advanced Math',
    prompt: 'Which quadratic equation has exactly one distinct real solution?',
    choices: [
      { letter: 'A', text: '$(x + 15)^2 = 0$' },
      { letter: 'B', text: '$(x + 15)^2 = -45$' },
      { letter: 'C', text: '$(x + 15)^2 = 45$' },
      { letter: 'D', text: '$(x + 15)^2 = 135$' },
    ],
    correctAnswer: 'A',
    explanation:
      'A square equals zero at exactly one real value: $(x + 15)^2 = 0 \\implies x = -15$. Setting a square equal to a negative number gives $0$ real solutions, and setting it equal to a positive number gives $2$ real solutions.',
    desmos: {
      strategy: 'Visual Parabola Intersection Count',
      overview: 'Graph the left side $y = (x + 15)^2$ and each right-side constant as a horizontal line to literally count the solutions.',
      bounds: { left: -30, right: 0, bottom: -60, top: 155 },
      steps: [
        {
          title: 'Graph the parabola y = (x + 15)^2',
          typeInDesmos: 'y = (x + 15)^2',
          instruction:
            'Type y = (x + 15)^2. Zoom out or pan left until you see the U-shaped parabola touching the x-axis at (-15, 0).',
          expressions: [{ id: 'para', latex: 'y=(x+15)^2', color: '#1E4ED8' }],
        },
        {
          title: 'Compare the horizontal lines y = 0, -45, 45, 135',
          typeInDesmos: 'y = 0  |  y = -45  |  y = 45',
          instruction:
            'Graph y = 0 (touches the vertex once = 1 solution!), y = -45 (misses below = 0 solutions), and y = 45 (crosses twice = 2 solutions). Only Choice A has 1 intersection.',
          beginnerTip: 'Real solutions to Left = Right are simply the number of intersection points between y = Left and y = Right!',
          expressions: [
            { id: 'para', latex: 'y=(x+15)^2', color: '#1E4ED8' },
            { id: 'y0', latex: 'y=0', color: '#0F766E' },
            { id: 'yneg', latex: 'y=-45', color: '#DC2626', lineStyle: 'DASHED' },
            { id: 'ypos', latex: 'y=45', color: '#D97706', lineStyle: 'DASHED' },
            { id: 'vtx', latex: '(-15, 0)', color: '#0F766E', label: '1 solution at (-15, 0)', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'para', latex: 'y=(x+15)^2', color: '#1E4ED8' },
        { id: 'y0', latex: 'y=0', color: '#0F766E' },
        { id: 'yneg', latex: 'y=-45', color: '#DC2626', lineStyle: 'DASHED' },
        { id: 'ypos', latex: 'y=45', color: '#D97706', lineStyle: 'DASHED' },
        { id: 'vtx', latex: '(-15, 0)', color: '#0F766E', label: '1 solution at (-15, 0)', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-17',
    moduleId: 'math1',
    number: 17,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    prompt:
      'The cost to rent a bus from Company X is $\\$950$ for the first $3$ hours and an additional $\\$50$ per hour for each hour after the first $3$ hours. If the total cost to rent the bus from Company X for $t$ hours, where $t > 3$, is $\\$1{,}150$, which equation represents this situation?',
    choices: [
      { letter: 'A', text: '$950(t - 3) + 50t = 1{,}150$' },
      { letter: 'B', text: '$950(3t) + 50t = 1{,}150$' },
      { letter: 'C', text: '$950 + 50(t - 3) = 1{,}150$' },
      { letter: 'D', text: '$950 + 50(3t) = 1{,}150$' },
    ],
    correctAnswer: 'C',
    explanation:
      'The first $3$ hours cost a flat $\\$950$. There are $(t - 3)$ additional hours at $\\$50$ each, so the total cost is $950 + 50(t - 3) = 1{,}150$.',
    desmos: {
      strategy: 'Solve & Match Reality',
      overview: 'Figure out how many hours $t$ actually costs $\\$1{,}150$, then see which equation produces that exact $t$ in Desmos.',
      bounds: { left: -2, right: 12, bottom: -4, top: 4 },
      steps: [
        {
          title: 'Compute the real number of hours for $1,150',
          typeInDesmos: '3 + (1150 - 950) / 50',
          instruction:
            'After the $950 base fee (3 hours), $1,150 leaves $200 extra. At $50/hr, that is 4 extra hours, so total hours t = 3 + 4 = 7 hours.',
          expressions: [{ id: 'hrs', latex: '3+\\frac{1150-950}{50}' }],
        },
        {
          title: 'Graph Choice C (replacing t with x)',
          typeInDesmos: '950 + 50(x - 3) = 1150',
          instruction:
            'Type 950 + 50(x - 3) = 1150 in Desmos (remember: use x instead of t so Desmos draws a vertical solution line!). The vertical line lands right at x = 7!',
          beginnerTip: 'Desmos only auto-graphs equations when the variable is x (or x and y). If a problem uses t, n, or p, swap it to x when graphing!',
          expressions: [
            { id: 'hrs', latex: '3+\\frac{1150-950}{50}' },
            { id: 'eqC', latex: '950+50(x-3)=1150', color: '#0F766E' },
            { id: 'pt', latex: '(7, 0)', color: '#0F766E', label: 't = 7 hours', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'hrs', latex: '3+\\frac{1150-950}{50}' },
        { id: 'eqC', latex: '950+50(x-3)=1150', color: '#0F766E' },
        { id: 'pt', latex: '(7, 0)', color: '#0F766E', label: 't = 7 hours', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-18',
    moduleId: 'math1',
    number: 18,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    prompt:
      '$$x + y = 53$$\n$$11x + 18y = 730$$\nThe given equations represent the possible numbers of beach chairs, $x$, and umbrellas, $y$, rented at a park last month and the total spent, in dollars, to rent those beach chairs and umbrellas. Which of the following graphs represents this situation?',
    choices: [
      { letter: 'A', text: '', figureId: 'math1-q18-A' },
      { letter: 'B', text: '', figureId: 'math1-q18-B' },
      { letter: 'C', text: '', figureId: 'math1-q18-C' },
      { letter: 'D', text: '', figureId: 'math1-q18-D' },
    ],
    correctAnswer: 'B',
    explanation:
      'Both equations have negative slopes: $x + y = 53$ connects $(0, 53)$ to $(53, 0)$, and $11x + 18y = 730$ connects $(0, 40.6)$ to $(66.4, 0)$. They intersect at $(32, 21)$, matching graph B.',
    desmos: {
      strategy: 'Direct Visual Match',
      overview: 'Type both equations straight into Desmos and match the exact picture on screen to the four graphs!',
      bounds: { left: -5, right: 85, bottom: -5, top: 85 },
      steps: [
        {
          title: 'Type both equations into Desmos',
          typeInDesmos: 'x + y = 53   |   11x + 18y = 730',
          instruction:
            'Enter x + y = 53 on line 1 and 11x + 18y = 730 on line 2. Both lines slant downward from left to right.',
          beginnerTip: 'To make your Desmos screen match the SAT graph window, click the Wrench icon and set X-Axis: 0 to 85 and Y-Axis: 0 to 85.',
          expressions: [
            { id: 'l1', latex: 'x+y=53', color: '#1E4ED8' },
            { id: 'l2', latex: '11x+18y=730', color: '#0F766E' },
          ],
        },
        {
          title: 'Check intercepts and intersection',
          instruction:
            'Both lines slope downward and cross at (32, 21), with x-intercepts at 53 and 66.4. Only Graph B shows two downward-sloping lines crossing near (32, 21)!',
          expressions: [
            { id: 'l1', latex: 'x+y=53', color: '#1E4ED8' },
            { id: 'l2', latex: '11x+18y=730', color: '#0F766E' },
            { id: 'pt', latex: '(32, 21)', color: '#DC2626', label: 'Intersection (32, 21)', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'l1', latex: 'x+y=53', color: '#1E4ED8' },
        { id: 'l2', latex: '11x+18y=730', color: '#0F766E' },
        { id: 'pt', latex: '(32, 21)', color: '#DC2626', label: 'Intersection (32, 21)', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-19',
    moduleId: 'math1',
    number: 19,
    section: 'math',
    type: 'mcq',
    domain: 'Geometry and Trigonometry',
    figureId: 'math1-q19',
    prompt:
      'In triangle $QRS$ shown, $QR < RS$. Which expression represents the length of $\\overline{QS}$?',
    choices: [
      { letter: 'A', text: '$18\\cos Q$' },
      { letter: 'B', text: '$18\\sin Q$' },
      { letter: 'C', text: '$\\dfrac{18}{\\cos Q}$' },
      { letter: 'D', text: '$\\dfrac{18}{\\sin Q}$' },
    ],
    correctAnswer: 'D',
    explanation:
      'In right triangle $QRS$, $\\overline{RS}$ (length $18$) is opposite angle $Q$ and $\\overline{QS}$ is the hypotenuse. Thus $\\sin Q = \\frac{\\text{opposite}}{\\text{hypotenuse}} = \\frac{18}{QS}$, so $QS = \\frac{18}{\\sin Q}$.',
    desmos: {
      strategy: 'Degree-Mode Test Triangle',
      overview: 'Pick a real angle for $Q$ (in Degrees mode!), compute the true hypotenuse using the Pythagorean theorem, and match it to the answer choices.',
      degreeMode: true,
      bounds: { left: -5, right: 25, bottom: -5, top: 25 },
      steps: [
        {
          title: 'Switch Desmos to Degrees & pick Q = 60°',
          typeInDesmos: 'Q = 60',
          instruction:
            'Click the Wrench icon (top right) and select "Degrees" at the bottom! Since QR < RS, angle Q must be larger than 45°, so let’s test Q = 60.',
          beginnerTip: 'Desmos starts in RADIANS by default! For any SAT geometry problem with degrees or triangle angles, always click Wrench → Degrees first.',
          expressions: [{ id: 'Q', latex: 'Q=60' }],
        },
        {
          title: 'Find the true hypotenuse QS for Q = 60°',
          typeInDesmos: 'r = 18 / tan(Q)   |   sqrt(18^2 + r^2)',
          instruction:
            'Adjacent side QR = 18/tan(60) ≈ 10.39 (which is indeed < 18). By the Pythagorean theorem, hypotenuse QS = √(18² + QR²) ≈ 20.785.',
          expressions: [
            { id: 'Q', latex: 'Q=60' },
            { id: 'adj', latex: 'r=\\frac{18}{\\tan(Q)}' },
            { id: 'hyp', latex: '\\sqrt{18^2+r^2}' },
          ],
        },
        {
          title: 'Test the choices — spot 20.785!',
          typeInDesmos: '18 / sin(Q)',
          instruction:
            'Type 18/sin(Q) and 18/cos(Q). Notice 18/sin(Q) = 20.7846 — an exact match! (Choices A and B are even smaller than 18, impossible for a hypotenuse.)',
          expressions: [
            { id: 'Q', latex: 'Q=60' },
            { id: 'adj', latex: 'r=\\frac{18}{\\tan(Q)}' },
            { id: 'hyp', latex: '\\sqrt{18^2+r^2}' },
            { id: 'cD', latex: '\\frac{18}{\\sin(Q)}' },
            { id: 'cC', latex: '\\frac{18}{\\cos(Q)}' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'Q', latex: 'Q=60' },
        { id: 'adj', latex: 'r=\\frac{18}{\\tan(Q)}' },
        { id: 'hyp', latex: '\\sqrt{18^2+r^2}' },
        { id: 'cD', latex: '\\frac{18}{\\sin(Q)}' },
        { id: 'cC', latex: '\\frac{18}{\\cos(Q)}' },
      ],
    },
  },
  {
    id: 'math1-20',
    moduleId: 'math1',
    number: 20,
    section: 'math',
    type: 'spr',
    domain: 'Geometry and Trigonometry',
    prompt:
      'Circle A in the $xy$-plane has the equation $(x + 5)^2 + (y - 5)^2 = 25$. Circle B has the same center as circle A. The radius of circle B is two times the radius of circle A. The equation defining circle B in the $xy$-plane is $(x + 5)^2 + (y - 5)^2 = k$, where $k$ is a constant. What is the value of $k$?',
    correctAnswer: '100',
    acceptedAnswers: ['100'],
    explanation:
      'In $(x - h)^2 + (y - k)^2 = r^2$, circle A has $r^2 = 25$, so its radius is $r = 5$. Circle B has radius $2 \\times 5 = 10$, so $k = 10^2 = 100$.',
    desmos: {
      strategy: 'Circle Graphing & Slider',
      overview: 'Graph circle A to see its radius is 5, then graph circle B with radius 10 and confirm $k = 100$!',
      bounds: { left: -20, right: 10, bottom: -8, top: 18 },
      steps: [
        {
          title: 'Graph Circle A and measure its radius',
          typeInDesmos: '(x + 5)^2 + (y - 5)^2 = 25',
          instruction:
            'Type (x + 5)^2 + (y - 5)^2 = 25. Plot the center (-5, 5). Notice the circle reaches y = 10 at the top—that is 5 units from the center, so radius = 5.',
          beginnerTip: 'A classic trap is doubling 25 to get 50. Graphing both circles in Desmos shows visually why 50 is way too small—doubling radius quadruples r²!',
          expressions: [
            { id: 'cA', latex: '(x+5)^2+(y-5)^2=25', color: '#1E4ED8' },
            { id: 'ctr', latex: '(-5, 5)', color: '#1E4ED8', label: 'Center (-5, 5)', showLabel: true },
          ],
        },
        {
          title: 'Graph Circle B with k = 100',
          typeInDesmos: '(x + 5)^2 + (y - 5)^2 = k   with  k = 100',
          instruction:
            'Double the radius from 5 to 10: now the circle must reach y = 15 (10 units above y = 5). Set k = 10^2 = 100 and see Circle B hit (-5, 15) cleanly!',
          expressions: [
            { id: 'cA', latex: '(x+5)^2+(y-5)^2=25', color: '#1E4ED8' },
            { id: 'cB', latex: '(x+5)^2+(y-5)^2=100', color: '#0F766E' },
            { id: 'ctr', latex: '(-5, 5)', color: '#1E4ED8', label: 'Center (-5, 5)', showLabel: true },
            { id: 'topA', latex: '(-5, 10)', color: '#1E4ED8', label: 'r = 5', showLabel: true },
            { id: 'topB', latex: '(-5, 15)', color: '#0F766E', label: 'r = 10 (k = 100)', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'cA', latex: '(x+5)^2+(y-5)^2=25', color: '#1E4ED8' },
        { id: 'cB', latex: '(x+5)^2+(y-5)^2=100', color: '#0F766E' },
        { id: 'ctr', latex: '(-5, 5)', color: '#1E4ED8', label: 'Center (-5, 5)', showLabel: true },
        { id: 'topA', latex: '(-5, 10)', color: '#1E4ED8', label: 'r = 5', showLabel: true },
        { id: 'topB', latex: '(-5, 15)', color: '#0F766E', label: 'r = 10 (k = 100)', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-21',
    moduleId: 'math1',
    number: 21,
    section: 'math',
    type: 'spr',
    domain: 'Advanced Math',
    prompt:
      '$$x^2 + 7x + 5 = 0$$\nOne solution to the given equation can be written as $x = \\dfrac{-7 + \\sqrt{k}}{2}$, where $k$ is a constant. What is the value of $k$?',
    correctAnswer: '29',
    acceptedAnswers: ['29'],
    explanation:
      'By the quadratic formula with $a = 1, b = 7, c = 5$, $x = \\frac{-7 \\pm \\sqrt{7^2 - 4(1)(5)}}{2} = \\frac{-7 \\pm \\sqrt{29}}{2}$. Thus $k = 29$.',
    desmos: {
      strategy: 'Direct Substitution Solver',
      overview: 'Plug the formula $\\frac{-7+\\sqrt{k}}{2}$ straight into $f(x) = x^2 + 7x + 5$ and let Desmos solve for $k$ automatically!',
      bounds: { left: -10, right: 38, bottom: -10, top: 15 },
      steps: [
        {
          title: 'Define f(x) = x² + 7x + 5',
          typeInDesmos: 'f(x) = x^2 + 7x + 5',
          instruction:
            'Enter f(x) = x^2 + 7x + 5 on line 1. (You can click the rightmost x-intercept (-0.807, 0) to see the decimal solution too.)',
          expressions: [{ id: 'f', latex: 'f(x)=x^2+7x+5', color: '#1E4ED8' }],
        },
        {
          title: 'Solve f((-7 + √x)/2) = 0 for x (playing the role of k)',
          typeInDesmos: 'f((-7 + sqrt(x))/2) = 0',
          instruction:
            'On line 2, type f((-7 + sqrt(x))/2) = 0. Desmos substitutes that expression into the quadratic and draws a single vertical line at x = 29! So k = 29.',
          beginnerTip: 'You can pass ANY expression inside f(...) in Desmos! Swapping the unknown constant k to x lets Desmos solve for k instantly.',
          expressions: [
            { id: 'f', latex: 'f(x)=x^2+7x+5', color: '#1E4ED8' },
            { id: 'solve', latex: 'f\\left(\\frac{-7+\\sqrt{x}}{2}\\right)=0', color: '#0F766E' },
            { id: 'pt', latex: '(29, 0)', color: '#0F766E', label: 'k = 29', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'f', latex: 'f(x)=x^2+7x+5', color: '#1E4ED8' },
        { id: 'solve', latex: 'f\\left(\\frac{-7+\\sqrt{x}}{2}\\right)=0', color: '#0F766E' },
        { id: 'pt', latex: '(29, 0)', color: '#0F766E', label: 'k = 29', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-22',
    moduleId: 'math1',
    number: 22,
    section: 'math',
    type: 'mcq',
    domain: 'Problem-Solving and Data Analysis',
    prompt:
      'A scientist measured the lengths of $240$ gray seals from Muskeget Island and $120$ gray seals from Sable Island. The scientist determined that the mean length of the $240$ gray seals from Muskeget Island was $88$ inches and the mean length of the $120$ gray seals from Sable Island was $94$ inches. What was the mean length of all $360$ gray seals the scientist measured for this study?',
    choices: [
      { letter: 'A', text: '89' },
      { letter: 'B', text: '90' },
      { letter: 'C', text: '91' },
      { letter: 'D', text: '92' },
    ],
    correctAnswer: 'B',
    explanation:
      'Total length $= 240(88) + 120(94) = 21{,}120 + 11{,}280 = 32{,}400$ inches. Dividing by all $360$ seals gives $\\frac{32{,}400}{360} = 90$ inches.',
    desmos: {
      strategy: 'Weighted Mean Formula',
      overview: 'Compute total sum divided by total count in a single clean Desmos fraction.',
      bounds: { left: -5, right: 5, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Enter the weighted mean fraction',
          typeInDesmos: '(240 * 88 + 120 * 94) / 360',
          instruction:
            'Type (240*88 + 120*94)/360 into box 1. Desmos calculates the numerator and divides by 360 in one step, displaying = 90 (Choice B).',
          beginnerTip: 'Don’t just average 88 and 94 (which gives trap answer 91)! Whenever group sizes differ, multiply each group’s count by its mean first.',
          expressions: [{ id: 'wmean', latex: '\\frac{240\\cdot 88+120\\cdot 94}{360}' }],
        },
      ],
      fullExpressions: [{ id: 'wmean', latex: '\\frac{240\\cdot 88+120\\cdot 94}{360}' }],
    },
  },
  {
    id: 'math1-23',
    moduleId: 'math1',
    number: 23,
    section: 'math',
    type: 'mcq',
    domain: 'Advanced Math',
    figureId: 'math1-q23',
    prompt: 'The graph of $y = f(x) + 4$ is shown. Which equation defines function $f$?',
    choices: [
      { letter: 'A', text: '$f(x) = -3^x + 1$' },
      { letter: 'B', text: '$f(x) = -3^x + 5$' },
      { letter: 'C', text: '$f(x) = -3^x + 8$' },
      { letter: 'D', text: '$f(x) = -3^x + 9$' },
    ],
    correctAnswer: 'B',
    explanation:
      'The shown graph of $y = f(x) + 4$ passes through $(0, 8)$, $(1, 6)$, and $(2, 0)$, which is $y = -3^x + 9$. Therefore $f(x) + 4 = -3^x + 9$, so $f(x) = -3^x + 5$.',
    desmos: {
      strategy: 'Point-by-Point Shift Check',
      overview: 'Plot the clear grid points from the given graph, then test `y = f(x) + 4` in Desmos—zero chance of shifting in the wrong direction!',
      bounds: { left: -2, right: 5, bottom: -5, top: 11 },
      steps: [
        {
          title: 'Plot key points from the printed graph of y = f(x) + 4',
          typeInDesmos: '(0, 8), (1, 6), (2, 0)',
          instruction:
            'Read three clear lattice points off the given graph: (0, 8), (1, 6), and (2, 0). Plot them in Desmos so you have exact targets to hit.',
          expressions: [
            { id: 'p1', latex: '(0, 8)', color: '#1E4ED8', label: '(0, 8)', showLabel: true },
            { id: 'p2', latex: '(1, 6)', color: '#1E4ED8', label: '(1, 6)', showLabel: true },
            { id: 'p3', latex: '(2, 0)', color: '#1E4ED8', label: '(2, 0)', showLabel: true },
          ],
        },
        {
          title: 'Test Choice B as f(x), then graph y = f(x) + 4',
          typeInDesmos: 'f(x) = -3^x + 5   |   y = f(x) + 4',
          instruction:
            'Enter f(x) = -3^x + 5 on line 4 and y = f(x) + 4 on line 5. Watch the teal curve pass right through (0, 8), (1, 6), and (2, 0)! (Choice D is the trap—it matches y = f(x) + 4 itself instead of f(x).)',
          beginnerTip: 'When a question shows y = f(x) + 4 instead of y = f(x), type BOTH f(x) and y = f(x) + 4 in Desmos so you never forget to subtract the 4!',
          expressions: [
            { id: 'p1', latex: '(0, 8)', color: '#1E4ED8', label: '(0, 8)', showLabel: true },
            { id: 'p2', latex: '(1, 6)', color: '#1E4ED8', label: '(1, 6)', showLabel: true },
            { id: 'p3', latex: '(2, 0)', color: '#1E4ED8', label: '(2, 0)', showLabel: true },
            { id: 'f', latex: 'f(x)=-3^x+5', color: '#94A3B8', lineStyle: 'DASHED' },
            { id: 'shift', latex: 'y=f(x)+4', color: '#0F766E' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'p1', latex: '(0, 8)', color: '#1E4ED8', label: '(0, 8)', showLabel: true },
        { id: 'p2', latex: '(1, 6)', color: '#1E4ED8', label: '(1, 6)', showLabel: true },
        { id: 'p3', latex: '(2, 0)', color: '#1E4ED8', label: '(2, 0)', showLabel: true },
        { id: 'f', latex: 'f(x)=-3^x+5', color: '#94A3B8', lineStyle: 'DASHED' },
        { id: 'shift', latex: 'y=f(x)+4', color: '#0F766E' },
      ],
    },
  },
  {
    id: 'math1-24',
    moduleId: 'math1',
    number: 24,
    section: 'math',
    type: 'mcq',
    domain: 'Geometry and Trigonometry',
    prompt:
      'Two lines intersect at exactly one point, forming two acute angles and two obtuse angles. The measure of one of these angles is $(9x - 140)^\\circ$. Which of the following could NOT be the sum of the measures of any two of these angles?',
    choices: [
      { letter: 'A', text: '$(-18x + 280)^\\circ$' },
      { letter: 'B', text: '$(-18x + 640)^\\circ$' },
      { letter: 'C', text: '$(18x - 280)^\\circ$' },
      { letter: 'D', text: '$180^\\circ$' },
    ],
    correctAnswer: 'A',
    explanation:
      'The four angles formed are two angles of $(9x - 140)^\\circ$ and two supplementary angles of $180 - (9x - 140) = (320 - 9x)^\\circ$. Adding any two gives either $180^\\circ$, $(18x - 280)^\\circ$, or $(-18x + 640)^\\circ$. Since $9x - 140 > 0$, we have $-18x + 280 = -2(9x - 140) < 0$, which can never be a positive angle sum.',
    desmos: {
      strategy: 'Pick a Valid Test Number',
      overview: 'Choose a valid value of $x$ so that $(9x - 140)^\\circ$ is a real acute angle, compute all 3 possible angle sums, and see which choice fails!',
      bounds: { left: -5, right: 5, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Pick an x that gives a realistic acute angle',
          typeInDesmos: 'x = 20  |  a = 9x - 140  |  b = 180 - a',
          instruction:
            'Set x = 20 (on line 1). Then angle a = 9(20) - 140 = 40° (acute!) and its supplement b = 180 - 40 = 140° (obtuse!).',
          beginnerTip: 'When an algebra geometry question has a variable x, picking one valid number for x turns abstract expressions into simple arithmetic!',
          expressions: [
            { id: 'x', latex: 'x=20' },
            { id: 'a', latex: 'a=9x-140' },
            { id: 'b', latex: 'b=180-a' },
          ],
        },
        {
          title: 'List the 3 possible sums of two angles and test Choice A',
          typeInDesmos: '[a+a, a+b, b+b]   |   -18x + 280',
          instruction:
            'The only possible sums of two angles are 80°, 180°, and 280°. Now evaluate Choice A: -18(20) + 280 = -80°! A negative sum is impossible, so Choice A is the answer.',
          expressions: [
            { id: 'x', latex: 'x=20' },
            { id: 'a', latex: 'a=9x-140' },
            { id: 'b', latex: 'b=180-a' },
            { id: 'sums', latex: '[a+a, a+b, b+b]' },
            { id: 'cA', latex: '-18x+280' },
            { id: 'cB', latex: '-18x+640' },
            { id: 'cC', latex: '18x-280' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'x', latex: 'x=20' },
        { id: 'a', latex: 'a=9x-140' },
        { id: 'b', latex: 'b=180-a' },
        { id: 'sums', latex: '[a+a, a+b, b+b]' },
        { id: 'cA', latex: '-18x+280' },
        { id: 'cB', latex: '-18x+640' },
        { id: 'cC', latex: '18x-280' },
      ],
    },
  },
  {
    id: 'math1-25',
    moduleId: 'math1',
    number: 25,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    prompt:
      '$$2x + 9y = 7$$\nThe given equation is one equation in a system of two linear equations. If the system of equations has at least one solution, which of the following equations could be the other equation in the system?\n\nI. $3x + 13.5y = 10.5$\n\nII. $3x - 13.5y = 10.5$',
    choices: [
      { letter: 'A', text: 'I only' },
      { letter: 'B', text: 'II only' },
      { letter: 'C', text: 'I and II' },
      { letter: 'D', text: 'Neither I nor II' },
    ],
    correctAnswer: 'C',
    explanation:
      'Equation I is $1.5$ times the given equation, so the two lines coincide and have infinitely many solutions (which counts as "at least one"). Equation II has a different slope, so the lines intersect at $(3.5, 0)$ (one solution). Therefore both I and II work.',
    desmos: {
      strategy: 'Visual Line Comparison',
      overview: 'Graph the given line plus equations I and II—see immediately that I overlaps completely (∞ solutions) and II crosses at one point (1 solution).',
      bounds: { left: -4, right: 8, bottom: -3, top: 4 },
      steps: [
        {
          title: 'Graph the original equation and Equation I',
          typeInDesmos: '2x + 9y = 7   |   3x + 13.5y = 10.5',
          instruction:
            'Enter 2x + 9y = 7 on line 1 and 3x + 13.5y = 10.5 on line 2. Notice line 2 sits directly on top of line 1! Overlapping lines mean INFINITELY MANY solutions (which satisfies "at least one").',
          beginnerTip: 'Click the colored circle next to line 2 to toggle it off and on—you will see it sits identically over line 1!',
          expressions: [
            { id: 'orig', latex: '2x+9y=7', color: '#1E4ED8' },
            { id: 'eq1', latex: '3x+13.5y=10.5', color: '#0F766E', lineStyle: 'DASHED' },
          ],
        },
        {
          title: 'Add Equation II and check for intersection',
          typeInDesmos: '3x - 13.5y = 10.5',
          instruction:
            'Enter 3x - 13.5y = 10.5 on line 3. It crosses the blue line right at (3.5, 0) — 1 solution! Since both I and II have at least one solution, choose C (I and II).',
          expressions: [
            { id: 'orig', latex: '2x+9y=7', color: '#1E4ED8' },
            { id: 'eq1', latex: '3x+13.5y=10.5', color: '#0F766E', lineStyle: 'DASHED' },
            { id: 'eq2', latex: '3x-13.5y=10.5', color: '#D97706' },
            { id: 'pt', latex: '(3.5, 0)', color: '#DC2626', label: 'Crosses at (3.5, 0)', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'orig', latex: '2x+9y=7', color: '#1E4ED8' },
        { id: 'eq1', latex: '3x+13.5y=10.5', color: '#0F766E', lineStyle: 'DASHED' },
        { id: 'eq2', latex: '3x-13.5y=10.5', color: '#D97706' },
        { id: 'pt', latex: '(3.5, 0)', color: '#DC2626', label: 'Crosses at (3.5, 0)', showLabel: true },
      ],
    },
  },
  {
    id: 'math1-26',
    moduleId: 'math1',
    number: 26,
    section: 'math',
    type: 'mcq',
    domain: 'Geometry and Trigonometry',
    prompt:
      'A right rectangular prism has a base area of $24t$ square centimeters ($\\text{cm}^2$). The length of the base of the rectangular prism is $\\dfrac{8}{3}\\text{ cm}$, and the height of the rectangular prism is $15\\text{ cm}$. Which expression represents the surface area, in $\\text{cm}^2$, of the right rectangular prism?',
    choices: [
      { letter: 'A', text: '$48t + 160$' },
      { letter: 'B', text: '$318t + 80$' },
      { letter: 'C', text: '$1{,}968t + 80$' },
      { letter: 'D', text: '$360t$' },
    ],
    correctAnswer: 'B',
    explanation:
      'Width $w = \\frac{\\text{Area}}{\\text{length}} = \\frac{24t}{8/3} = 9t$. Surface area is $2(\\ell w + \\ell h + wh) = 2\\left(24t + \\frac{8}{3}(15) + (9t)(15)\\right) = 2(24t + 40 + 135t) = 318t + 80$.',
    desmos: {
      strategy: 'Plug-In Variable + Formula Evaluation',
      overview: 'Pick a simple number like $t = 2$, let Desmos compute the width and exact surface area, then match against the choices!',
      bounds: { left: -5, right: 5, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Define t = 2 and the prism dimensions',
          typeInDesmos: 't = 2  |  l = 8/3  |  h = 15  |  w = (24t) / l',
          instruction:
            'Choose t = 2 on line 1. Then enter length l = 8/3, height h = 15, and width w = (24t)/l (= 18). Desmos handles the fraction division automatically!',
          beginnerTip: 'Whenever a geometry problem asks for an expression in terms of a variable like t, pick t = 2 (or 2.5) and let Desmos crunch the exact number!',
          expressions: [
            { id: 't', latex: 't=2' },
            { id: 'l', latex: 'l=\\frac{8}{3}' },
            { id: 'h', latex: 'h=15' },
            { id: 'w', latex: 'w=\\frac{24t}{l}' },
          ],
        },
        {
          title: 'Compute Surface Area and match the choices',
          typeInDesmos: '2(l*w + l*h + w*h)   vs.   318t + 80',
          instruction:
            'Enter the rectangular prism surface area formula 2(lw + lh + wh) -> Desmos outputs 716. Now test Choice B: 318t + 80 -> 716! Exact match.',
          expressions: [
            { id: 't', latex: 't=2' },
            { id: 'l', latex: 'l=\\frac{8}{3}' },
            { id: 'h', latex: 'h=15' },
            { id: 'w', latex: 'w=\\frac{24t}{l}' },
            { id: 'sa', latex: '2(lw+lh+wh)' },
            { id: 'cB', latex: '318t+80' },
          ],
        },
      ],
      fullExpressions: [
        { id: 't', latex: 't=2' },
        { id: 'l', latex: 'l=\\frac{8}{3}' },
        { id: 'h', latex: 'h=15' },
        { id: 'w', latex: 'w=\\frac{24t}{l}' },
        { id: 'sa', latex: '2(lw+lh+wh)' },
        { id: 'cB', latex: '318t+80' },
      ],
    },
  },
  {
    id: 'math1-27',
    moduleId: 'math1',
    number: 27,
    section: 'math',
    type: 'spr',
    domain: 'Algebra',
    prompt:
      'For a particular car, the linear function $f$ gives the predicted power, in brake horsepower (bhp), for engine speeds between $1{,}000$ revolutions per minute (rpm) and $6{,}000$ rpm. According to this function, the car’s predicted power is $433\\text{ bhp}$ at an engine speed of $3{,}331\\text{ rpm}$ and $600\\text{ bhp}$ at an engine speed of $4{,}500\\text{ rpm}$. The equation $f(x) = \\dfrac{1}{7}(x - a) + 433$ defines $f$, where $x$ is the engine speed, in rpm, and $a$ is a constant. What is the value of $a$?',
    correctAnswer: '3331',
    acceptedAnswers: ['3331'],
    explanation:
      'Substitute $(3{,}331, 433)$ into $f(x) = \\frac{1}{7}(x - a) + 433$: $433 = \\frac{1}{7}(3{,}331 - a) + 433 \\implies 3{,}331 - a = 0 \\implies a = 3{,}331$. (Substituting $(4{,}500, 600)$ also confirms $\\frac{1}{7}(4{,}500 - 3{,}331) + 433 = 167 + 433 = 600$.)',
    desmos: {
      strategy: 'Table + Regression (~)',
      overview: 'Put both $(x, y)$ points in a Desmos Table and regress directly to the given formula `y_1 ~ (1/7)(x_1 - a) + 433`—Desmos hands you `a = 3331` instantly!',
      bounds: { left: 2800, right: 5000, bottom: 350, top: 680 },
      steps: [
        {
          title: 'Enter the two engine-speed points in a Table',
          typeInDesmos: 'Click "+" → Table: (3331, 433) and (4500, 600)',
          instruction:
            'Click "+" → Table and type the two data points: x₁ = 3331, y₁ = 433 and x₁ = 4500, y₁ = 600 (no commas!).',
          expressions: [
            {
              id: 'tbl',
              type: 'table',
              columns: [
                { latex: 'x_1', values: ['3331', '4500'] },
                { latex: 'y_1', values: ['433', '600'] },
              ],
            },
          ],
        },
        {
          title: 'Use custom regression to solve for a',
          typeInDesmos: 'y1 ~ (1/7)(x1 - a) + 433',
          instruction:
            'In box 2, copy the problem’s exact formula using y₁, x₁, and the tilde (~): y1 ~ (1/7)(x1 - a) + 433. Under PARAMETERS, Desmos immediately reports a = 3331!',
          beginnerTip: 'Custom regression works for ANY formula with an unknown constant (a, b, c, k)! You don’t have to rearrange anything by hand.',
          expressions: [
            {
              id: 'tbl',
              type: 'table',
              columns: [
                { latex: 'x_1', values: ['3331', '4500'] },
                { latex: 'y_1', values: ['433', '600'] },
              ],
            },
            { id: 'reg', latex: 'y_1\\sim\\frac{1}{7}(x_1-a)+433', color: '#0F766E' },
          ],
        },
      ],
      fullExpressions: [
        {
          id: 'tbl',
          type: 'table',
          columns: [
            { latex: 'x_1', values: ['3331', '4500'] },
            { latex: 'y_1', values: ['433', '600'] },
          ],
        },
        { id: 'reg', latex: 'y_1\\sim\\frac{1}{7}(x_1-a)+433', color: '#0F766E' },
      ],
    },
  },
];
