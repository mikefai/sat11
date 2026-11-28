import { Question } from '../types';

export const mathModule2Questions: Question[] = [
  {
    id: 'math2-1',
    moduleId: 'math2',
    number: 1,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    prompt: 'Which expression is equivalent to $6x + 5x + 4y$?',
    choices: [
      { letter: 'A', text: '$15x$' },
      { letter: 'B', text: '$15y$' },
      { letter: 'C', text: '$11x + 4y$' },
      { letter: 'D', text: '$30x + 4y$' },
    ],
    correctAnswer: 'C',
    explanation: 'Combine the like terms $6x$ and $5x$: $6x + 5x + 4y = 11x + 4y$.',
    desmos: {
      strategy: 'Two-Variable Equivalence Check',
      overview: 'Pick two test values (using letters like $a$ and $b$ so Desmos evaluates numerically instead of graphing) and compare.',
      bounds: { left: -5, right: 5, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Assign test values to a (for x) and b (for y)',
          typeInDesmos: 'a = 2.3   |   b = 3.7',
          instruction:
            'Because Desmos reserves x and y for graphing axes, use a = 2.3 and b = 3.7 to test expressions with x and y!',
          beginnerTip: 'Important Desmos Rule: Never try to make sliders named x or y—Desmos treats x and y as graph axes. Swap them to a and b instead!',
          expressions: [
            { id: 'a', latex: 'a=2.3' },
            { id: 'b', latex: 'b=3.7' },
          ],
        },
        {
          title: 'Evaluate the original and match Choice C',
          typeInDesmos: '6a + 5a + 4b   vs.   11a + 4b',
          instruction:
            'Type 6a + 5a + 4b (= 40.1), then type 11a + 4b (= 40.1). Exact match — Choice C!',
          expressions: [
            { id: 'a', latex: 'a=2.3' },
            { id: 'b', latex: 'b=3.7' },
            { id: 'orig', latex: '6a+5a+4b' },
            { id: 'cC', latex: '11a+4b' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'a', latex: 'a=2.3' },
        { id: 'b', latex: 'b=3.7' },
        { id: 'orig', latex: '6a+5a+4b' },
        { id: 'cC', latex: '11a+4b' },
      ],
    },
  },
  {
    id: 'math2-2',
    moduleId: 'math2',
    number: 2,
    section: 'math',
    type: 'mcq',
    domain: 'Problem-Solving and Data Analysis',
    figureId: 'math2-q2',
    passage:
      'To study the characteristics of sea stars in a group of tide pools, researchers measured the diameter of the sea stars within the tide pools. The dot plot gives the diameter, to the nearest inch, of each of the sea stars in these tide pools.',
    prompt:
      'Based on the dot plot, how many sea stars had a diameter, to the nearest inch, of $16$ inches?',
    choices: [
      { letter: 'A', text: '16' },
      { letter: 'B', text: '6' },
      { letter: 'C', text: '4' },
      { letter: 'D', text: '1' },
    ],
    correctAnswer: 'B',
    explanation:
      'Each dot represents one sea star. Counting the vertical stack of dots directly above $16$ on the horizontal axis gives $6$ sea stars.',
    desmos: {
      strategy: 'Dot-Plot Verification with List',
      overview: 'You can enter any dot plot as a Desmos list and use `dotplot(L)` or `count` to double-check frequencies and stats!',
      bounds: { left: 15, right: 21, bottom: -1, top: 8 },
      steps: [
        {
          title: 'Reconstruct the dot plot in Desmos (optional check)',
          typeInDesmos: 'L = [16,16,16,16,16,16,17,17,17,17,18,19,19,20,20,20]',
          instruction:
            'Look at the stack above 16: there are 6 dots. In Desmos, typing L = [...] with the values and then dotplot(L) recreates the exact dot plot!',
          beginnerTip: 'Knowing Desmos’s built-in dotplot(L), mean(L), and median(L) functions is super useful for harder dot-plot questions on the SAT.',
          expressions: [
            { id: 'list', latex: 'L=[16,16,16,16,16,16,17,17,17,17,18,19,19,20,20,20]' },
            { id: 'dp', latex: '\\operatorname{dotplot}(L)', color: '#1E4ED8' },
            { id: 'cnt', latex: '\\operatorname{length}(L[L=16])' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'list', latex: 'L=[16,16,16,16,16,16,17,17,17,17,18,19,19,20,20,20]' },
        { id: 'dp', latex: '\\operatorname{dotplot}(L)', color: '#1E4ED8' },
        { id: 'cnt', latex: '\\operatorname{length}(L[L=16])' },
      ],
    },
  },
  {
    id: 'math2-3',
    moduleId: 'math2',
    number: 3,
    section: 'math',
    type: 'mcq',
    domain: 'Geometry and Trigonometry',
    prompt:
      'A rectangle has a length of $56$ inches and a width of $28$ inches. What is the area, in square inches, of the rectangle?',
    choices: [
      { letter: 'A', text: '28' },
      { letter: 'B', text: '84' },
      { letter: 'C', text: '168' },
      { letter: 'D', text: '1,568' },
    ],
    correctAnswer: 'D',
    explanation: 'Area of a rectangle $= \\text{length} \\times \\text{width} = 56 \\times 28 = 1{,}568\\text{ square inches}$.',
    desmos: {
      strategy: 'Direct Multiplication',
      overview: 'Use Desmos as a fast scientific calculator: type `56 * 28` using the `*` key (Shift+8).',
      bounds: { left: -5, right: 5, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Multiply length by width',
          typeInDesmos: '56 * 28',
          instruction:
            'Click box 1 and type 56 * 28 (press Shift+8 for the multiplication dot). Desmos shows = 1568 (Choice D).',
          beginnerTip: 'Need the formula for area of a rectangle or volume of a cone? Click the "Reference Sheet" button in the top bar anytime!',
          expressions: [{ id: 'area', latex: '56\\cdot 28' }],
        },
      ],
      fullExpressions: [{ id: 'area', latex: '56\\cdot 28' }],
    },
  },
  {
    id: 'math2-4',
    moduleId: 'math2',
    number: 4,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    prompt:
      '$$10x = 110$$\n$$6x - 63 = y$$\nThe solution to the given system of equations is $(x, y)$. What is the value of $y$?',
    choices: [
      { letter: 'A', text: '63' },
      { letter: 'B', text: '11' },
      { letter: 'C', text: '10' },
      { letter: 'D', text: '3' },
    ],
    correctAnswer: 'D',
    explanation:
      'From $10x = 110$, $x = 11$. Substituting into the second equation gives $y = 6(11) - 63 = 66 - 63 = 3$.',
    desmos: {
      strategy: 'System Intersection',
      overview: 'Graph both equations and click the intersection point to read $y$ directly!',
      bounds: { left: -2, right: 18, bottom: -10, top: 15 },
      steps: [
        {
          title: 'Enter both equations',
          typeInDesmos: '10x = 110   |   6x - 63 = y',
          instruction:
            'Type 10x = 110 on line 1 (vertical line at x = 11) and 6x - 63 = y on line 2.',
          expressions: [
            { id: 'e1', latex: '10x=110', color: '#1E4ED8' },
            { id: 'e2', latex: '6x-63=y', color: '#D97706' },
          ],
        },
        {
          title: 'Click the intersection dot',
          instruction:
            'Click where the lines cross: (11, 3). Be careful! 11 is x (trap Choice B), while the question asks for y, which is 3 (Choice D).',
          beginnerTip: 'Always re-read the final 5 words of the question ("What is the value of y?") right before clicking your answer!',
          expressions: [
            { id: 'e1', latex: '10x=110', color: '#1E4ED8' },
            { id: 'e2', latex: '6x-63=y', color: '#D97706' },
            { id: 'pt', latex: '(11, 3)', color: '#0F766E', label: '(11, 3) → y = 3', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'e1', latex: '10x=110', color: '#1E4ED8' },
        { id: 'e2', latex: '6x-63=y', color: '#D97706' },
        { id: 'pt', latex: '(11, 3)', color: '#0F766E', label: '(11, 3) → y = 3', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-5',
    moduleId: 'math2',
    number: 5,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    prompt:
      'The function $f$ is defined by $f(x) = 9(2x + 3)$. For what value of $x$ does $f(x) = 63$?',
    choices: [
      { letter: 'A', text: '2' },
      { letter: 'B', text: '5' },
      { letter: 'C', text: '7' },
      { letter: 'D', text: '30' },
    ],
    correctAnswer: 'A',
    explanation:
      'Set $9(2x + 3) = 63$. Divide by $9$ to get $2x + 3 = 7$, subtract $3$ to get $2x = 4$, and divide by $2$ to get $x = 2$.',
    desmos: {
      strategy: 'Direct Equation Graph',
      overview: 'Type `9(2x + 3) = 63` in one line and read the vertical solution line at $x = 2$!',
      bounds: { left: -4, right: 8, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Type the equation directly',
          typeInDesmos: '9(2x + 3) = 63',
          instruction:
            'Enter 9(2x + 3) = 63 in box 1. Desmos immediately draws a vertical blue line at x = 2.',
          beginnerTip: 'Or graph y = 9(2x + 3) and y = 63 and click their intersection (2, 63) — both methods give x = 2!',
          expressions: [
            { id: 'eq', latex: '9(2x+3)=63', color: '#1E4ED8' },
            { id: 'pt', latex: '(2, 0)', color: '#0F766E', label: 'x = 2', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'eq', latex: '9(2x+3)=63', color: '#1E4ED8' },
        { id: 'pt', latex: '(2, 0)', color: '#0F766E', label: 'x = 2', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-6',
    moduleId: 'math2',
    number: 6,
    section: 'math',
    type: 'spr',
    domain: 'Algebra',
    prompt: '$$10x = 86$$\nWhat value of $x$ is the solution to the given equation?',
    correctAnswer: '8.6',
    acceptedAnswers: ['8.6', '43/5'],
    explanation: 'Divide both sides by $10$: $x = \\frac{86}{10} = 8.6$ (or $\\frac{43}{5}$).',
    desmos: {
      strategy: 'Direct Division / Equation Graph',
      overview: 'Type `86/10` or `10x = 86` into Desmos to see `8.6` (and toggle the fraction icon to see `43/5`).',
      bounds: { left: -2, right: 12, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Compute 86 / 10 or graph 10x = 86',
          typeInDesmos: '86 / 10   or   10x = 86',
          instruction:
            'Type 86/10 in box 1 to see 8.6. Both 8.6 and 43/5 are accepted on SAT Student-Produced Response questions!',
          expressions: [
            { id: 'calc', latex: '\\frac{86}{10}' },
            { id: 'eq', latex: '10x=86', color: '#1E4ED8' },
            { id: 'pt', latex: '(8.6, 0)', color: '#0F766E', label: 'x = 8.6', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'calc', latex: '\\frac{86}{10}' },
        { id: 'eq', latex: '10x=86', color: '#1E4ED8' },
        { id: 'pt', latex: '(8.6, 0)', color: '#0F766E', label: 'x = 8.6', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-7',
    moduleId: 'math2',
    number: 7,
    section: 'math',
    type: 'spr',
    domain: 'Advanced Math',
    prompt:
      '$$y = 3{,}600(a)^x$$\nThe given equation, where $a$ is a positive constant, gives the predicted number of bacteria, $y$, in a growth medium $x$ hours after the number of bacteria was initially measured. According to the equation, what was the predicted number of bacteria initially measured in the growth medium?',
    correctAnswer: '3600',
    acceptedAnswers: ['3600'],
    explanation:
      'Initially measured corresponds to $x = 0$ hours. Substituting $x = 0$ gives $y = 3{,}600(a)^0 = 3{,}600(1) = 3{,}600$.',
    desmos: {
      strategy: 'Slider + y-Intercept Inspection',
      overview: 'Graph $y = 3600(a)^x$ with a slider for $a$ and watch the y-intercept $(0, 3600)$ stay locked at 3,600 no matter what positive value $a$ takes!',
      bounds: { left: -2, right: 5, bottom: -500, top: 8000 },
      steps: [
        {
          title: 'Graph the equation and add a slider for a',
          typeInDesmos: 'y = 3600(a)^x   with  a = 1.5',
          instruction:
            'Type y = 3600(a)^x (no comma in 3600!). Click the blue "a" button when Desmos asks "add slider: a", and set a = 1.5.',
          beginnerTip: 'In word problems, "initially" ALWAYS means time x = 0 — which is the y-intercept of the graph!',
          expressions: [
            { id: 'a', latex: 'a=1.5' },
            { id: 'fn', latex: 'y=3600(a)^x', color: '#1E4ED8' },
          ],
        },
        {
          title: 'Click the y-intercept',
          instruction:
            'Click where the blue curve crosses the y-axis: (0, 3600). Drag slider a back and forth—the y-intercept NEVER moves from 3600!',
          expressions: [
            { id: 'a', latex: 'a=1.5' },
            { id: 'fn', latex: 'y=3600(a)^x', color: '#1E4ED8' },
            { id: 'pt', latex: '(0, 3600)', color: '#0F766E', label: 'Initial (x=0): 3,600', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'a', latex: 'a=1.5' },
        { id: 'fn', latex: 'y=3600(a)^x', color: '#1E4ED8' },
        { id: 'pt', latex: '(0, 3600)', color: '#0F766E', label: 'Initial (x=0): 3,600', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-8',
    moduleId: 'math2',
    number: 8,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    prompt:
      'Leo goes to a packing store to buy containers and tape. Leo has $\\$15$. Each container costs $\\$1.87$ and each roll of tape costs $\\$2.40$. Which inequality represents the relationship between the number of containers, $c$, and the number of rolls of tape, $t$, Leo can buy?',
    choices: [
      { letter: 'A', text: '$1.87c + 2.40t \\le 15$' },
      { letter: 'B', text: '$1.87c + 2.40t \\ge 15$' },
      { letter: 'C', text: '$2.40c + 1.87t \\le 15$' },
      { letter: 'D', text: '$2.40c + 1.87t \\ge 15$' },
    ],
    correctAnswer: 'A',
    explanation:
      'The cost of $c$ containers is $1.87c$ and the cost of $t$ rolls of tape is $2.40t$. Because Leo has $\\$15$, the total cost must be at most $\\$15$: $1.87c + 2.40t \\le 15$.',
    desmos: {
      strategy: 'Inequality Shading & Test Point',
      overview: 'Graph the budget region using `<=` in Desmos and verify that buying 3 containers and 3 rolls of tape falls inside the shaded affordable zone.',
      bounds: { left: -1, right: 10, bottom: -1, top: 8 },
      steps: [
        {
          title: 'Graph Choice A (using x for c and y for t)',
          typeInDesmos: '1.87x + 2.40y <= 15',
          instruction:
            'Type 1.87x + 2.40y <= 15 (type < then = and Desmos turns it into ≤!). Notice the shaded region includes (0, 0) and small purchases.',
          beginnerTip: 'In Desmos, type <= for ≤ and >= for ≥. For a budget problem ("has $15"), (0, 0) MUST be inside the shaded region because spending $0 is allowed!',
          expressions: [{ id: 'ineq', latex: '1.87x+2.40y\\le 15', color: '#0F766E' }],
        },
        {
          title: 'Check a realistic purchase like 2 containers, 4 rolls of tape',
          typeInDesmos: '1.87(2) + 2.40(4)',
          instruction:
            '2 containers + 4 tape rolls costs $13.34 (under $15), and point (2, 4) sits cleanly inside the shaded region of Choice A!',
          expressions: [
            { id: 'ineq', latex: '1.87x+2.40y\\le 15', color: '#0F766E' },
            { id: 'cost', latex: '1.87(2)+2.40(4)' },
            { id: 'pt', latex: '(2, 4)', color: '#1E4ED8', label: '(2, 4) costs $13.34 ≤ $15', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'ineq', latex: '1.87x+2.40y\\le 15', color: '#0F766E' },
        { id: 'cost', latex: '1.87(2)+2.40(4)' },
        { id: 'pt', latex: '(2, 4)', color: '#1E4ED8', label: '(2, 4) costs $13.34 ≤ $15', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-9',
    moduleId: 'math2',
    number: 9,
    section: 'math',
    type: 'mcq',
    domain: 'Advanced Math',
    figureId: 'math2-q9',
    passage: 'The graph of the function $f$ is shown, where $y = f(x)$.',
    prompt: 'Which of the following best describes the function $f$?',
    choices: [
      { letter: 'A', text: 'Decreasing exponential' },
      { letter: 'B', text: 'Increasing exponential' },
      { letter: 'C', text: 'Decreasing linear' },
      { letter: 'D', text: 'Increasing linear' },
    ],
    correctAnswer: 'B',
    explanation:
      'As $x$ increases from left to right, $y$ rises slowly near $0$ and then curves sharply upward—the hallmark of an increasing exponential function.',
    desmos: {
      strategy: 'Parent Function Comparison',
      overview: 'If you ever forget what increasing vs. decreasing exponential curves look like, graph a quick example like `y = 4^x` in Desmos!',
      bounds: { left: -6, right: 3, bottom: -2, top: 6.5 },
      steps: [
        {
          title: 'Graph an increasing exponential example',
          typeInDesmos: 'y = 4.5^x',
          instruction:
            'Type y = 4.5^x in Desmos. It hugs the negative x-axis, crosses (0, 1), and shoots steeply upward—matching the printed graph identically!',
          beginnerTip: 'Any base > 1 (like 2^x or 4^x) is INCREASING exponential; a base between 0 and 1 (like 0.5^x) is DECREASING exponential.',
          expressions: [{ id: 'inc', latex: 'y=4.5^x', color: '#0F766E' }],
        },
        {
          title: 'Compare with a decreasing exponential',
          typeInDesmos: 'y = (0.25)^x',
          instruction:
            'Type y = 0.25^x (dashed gray) to see the mirror-image decreasing exponential. Clearly our graph is Choice B (Increasing exponential).',
          expressions: [
            { id: 'inc', latex: 'y=4.5^x', color: '#0F766E' },
            { id: 'dec', latex: 'y=(0.25)^x', color: '#94A3B8', lineStyle: 'DASHED' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'inc', latex: 'y=4.5^x', color: '#0F766E' },
        { id: 'dec', latex: 'y=(0.25)^x', color: '#94A3B8', lineStyle: 'DASHED' },
      ],
    },
  },
  {
    id: 'math2-10',
    moduleId: 'math2',
    number: 10,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    figureId: 'math2-q10',
    prompt: 'The shaded region shown in the graph represents all the solutions to which inequality?',
    choices: [
      { letter: 'A', text: '$x \\le 36$' },
      { letter: 'B', text: '$x \\ge 36$' },
      { letter: 'C', text: '$y \\le 36$' },
      { letter: 'D', text: '$y \\ge 36$' },
    ],
    correctAnswer: 'D',
    explanation:
      'The solid horizontal boundary line lies at $y = 36$ (just above $35$), and the shading is above it, representing all points with $y \\ge 36$.',
    desmos: {
      strategy: 'Direct Inequality Visual Match',
      overview: 'Type `y >= 36` straight into Desmos—you will immediately see the exact horizontal boundary line and top shading!',
      bounds: { left: -20, right: 20, bottom: -5, top: 65 },
      steps: [
        {
          title: 'Graph y >= 36 in Desmos',
          typeInDesmos: 'y >= 36',
          instruction:
            'Type y >= 36 (press > then = to form ≥). Desmos draws a solid horizontal line at y = 36 and shades everything ABOVE it — an exact match to the picture (Choice D)!',
          beginnerTip: 'Horizontal lines are ALWAYS "y = number" and vertical lines are ALWAYS "x = number". If you mix them up, typing them into Desmos immediately catches it!',
          expressions: [{ id: 'ineq', latex: 'y\\ge 36', color: '#0F766E' }],
        },
      ],
      fullExpressions: [{ id: 'ineq', latex: 'y\\ge 36', color: '#0F766E' }],
    },
  },
  {
    id: 'math2-11',
    moduleId: 'math2',
    number: 11,
    section: 'math',
    type: 'mcq',
    domain: 'Advanced Math',
    prompt:
      'There are $240$ players in a tennis competition that includes $4$ rounds of matches. Each player in the competition will play a match against another player in round $1$. At the end of each round, the player who loses the match is eliminated and the player who won the match advances to the next round to play a match against another winning player. Which equation gives the number of players, $p$, eliminated at the end of round $r$, where $r \\le 4$?',
    choices: [
      { letter: 'A', text: '$p = 15\\left(\\dfrac{1}{2}\\right)^r$' },
      { letter: 'B', text: '$p = 15(2)^r$' },
      { letter: 'C', text: '$p = 240\\left(\\dfrac{1}{2}\\right)^r$' },
      { letter: 'D', text: '$p = 240(2)^r$' },
    ],
    correctAnswer: 'C',
    explanation:
      'In round $1$, $240$ players play $120$ matches, so $120$ players are eliminated. In round $2$, $120$ players play $60$ matches, so $60$ are eliminated, then $30$ in round $3$, and $15$ in round $4$. Only $p = 240\\left(\\frac{1}{2}\\right)^r$ gives $120, 60, 30, 15$ for $r = 1, 2, 3, 4$.',
    desmos: {
      strategy: 'Table + Curve Matching',
      overview: 'Make a tiny table of `(round, players eliminated)` from the story, then graph the answer choices to see which curve hits every point!',
      bounds: { left: 0, right: 5, bottom: -10, top: 150 },
      steps: [
        {
          title: 'Enter rounds 1–4 in a Desmos Table',
          typeInDesmos: 'Table: (1, 120), (2, 60), (3, 30), (4, 15)',
          instruction:
            'Half of 240 lose in round 1 (120 eliminated). Half of the remaining 120 lose in round 2 (60 eliminated), then 30, then 15. Enter those 4 points in a Table.',
          expressions: [
            {
              id: 'tbl',
              type: 'table',
              columns: [
                { latex: 'x_1', values: ['1', '2', '3', '4'] },
                { latex: 'y_1', values: ['120', '60', '30', '15'] },
              ],
            },
          ],
        },
        {
          title: 'Graph Choice C to verify all 4 points',
          typeInDesmos: 'y = 240(1/2)^x',
          instruction:
            'Type y = 240(1/2)^x (using x for r and y for p). The teal curve slices straight through (1, 120), (2, 60), (3, 30), and (4, 15)!',
          beginnerTip: 'Whenever a word problem asks for an exponential equation, figure out just 2 points by hand, put them in Desmos, and match the curve!',
          expressions: [
            {
              id: 'tbl',
              type: 'table',
              columns: [
                { latex: 'x_1', values: ['1', '2', '3', '4'] },
                { latex: 'y_1', values: ['120', '60', '30', '15'] },
              ],
            },
            { id: 'cC', latex: 'y=240\\left(\\frac{1}{2}\\right)^x', color: '#0F766E' },
          ],
        },
      ],
      fullExpressions: [
        {
          id: 'tbl',
          type: 'table',
          columns: [
            { latex: 'x_1', values: ['1', '2', '3', '4'] },
            { latex: 'y_1', values: ['120', '60', '30', '15'] },
          ],
        },
        { id: 'cC', latex: 'y=240\\left(\\frac{1}{2}\\right)^x', color: '#0F766E' },
      ],
    },
  },
  {
    id: 'math2-12',
    moduleId: 'math2',
    number: 12,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    prompt:
      'Line $k$ is defined by $y = 6x + 4$. Line $j$ is parallel to line $k$ in the $xy$-plane and passes through the point $(0, 5)$. Which equation defines line $j$?',
    choices: [
      { letter: 'A', text: '$y = 6x + 5$' },
      { letter: 'B', text: '$y = -5x + 5$' },
      { letter: 'C', text: '$y = -6x + 5$' },
      { letter: 'D', text: '$y = 5x + 5$' },
    ],
    correctAnswer: 'A',
    explanation:
      'Parallel lines have the same slope, so line $j$ has slope $6$. Since it passes through $(0, 5)$, its $y$-intercept is $5$, giving $y = 6x + 5$.',
    desmos: {
      strategy: 'Visual Parallel Line Check',
      overview: 'Graph line $k$ and point $(0, 5)$, then graph Choice A to see the two parallel tracks!',
      bounds: { left: -3, right: 3, bottom: -4, top: 14 },
      steps: [
        {
          title: 'Graph line k and plot (0, 5)',
          typeInDesmos: 'y = 6x + 4   |   (0, 5)',
          instruction: 'Enter y = 6x + 4 on line 1 and (0, 5) on line 2.',
          expressions: [
            { id: 'lk', latex: 'y=6x+4', color: '#1E4ED8' },
            { id: 'pt', latex: '(0, 5)', color: '#DC2626', label: '(0, 5)', showLabel: true },
          ],
        },
        {
          title: 'Graph Choice A to confirm parallel + through (0, 5)',
          typeInDesmos: 'y = 6x + 5',
          instruction:
            'Type y = 6x + 5. It passes directly through (0, 5) and runs perfectly parallel to the blue line!',
          expressions: [
            { id: 'lk', latex: 'y=6x+4', color: '#1E4ED8' },
            { id: 'lj', latex: 'y=6x+5', color: '#0F766E' },
            { id: 'pt', latex: '(0, 5)', color: '#DC2626', label: '(0, 5)', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'lk', latex: 'y=6x+4', color: '#1E4ED8' },
        { id: 'lj', latex: 'y=6x+5', color: '#0F766E' },
        { id: 'pt', latex: '(0, 5)', color: '#DC2626', label: '(0, 5)', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-13',
    moduleId: 'math2',
    number: 13,
    section: 'math',
    type: 'spr',
    domain: 'Geometry and Trigonometry',
    figureId: 'math2-q13',
    prompt: 'In the triangle shown, what is the value of $x$?',
    correctAnswer: '45',
    acceptedAnswers: ['45'],
    explanation:
      'Both legs of the right triangle have length $15$, so it is an isosceles right ($45^\\circ\\text{–}45^\\circ\\text{–}90^\\circ$) triangle. Thus $x = 45$.',
    desmos: {
      strategy: 'Inverse Trig in Degrees Mode',
      overview: 'Use `arctan(opposite / adjacent)` in Degrees mode—Desmos computes any right-triangle angle even if you don’t spot the special triangle!',
      degreeMode: true,
      bounds: { left: -2, right: 18, bottom: -2, top: 18 },
      steps: [
        {
          title: 'Switch Desmos to Degrees & type arctan(15/15)',
          typeInDesmos: 'arctan(15/15)',
          instruction:
            'Click Wrench → Degrees. Since the side opposite angle x° is 15 and the side adjacent to x° is 15, type arctan(15/15) (or find tan⁻¹ under the Functions menu). Desmos outputs 45!',
          beginnerTip: 'In Desmos, typing "arctan" is the fastest way to get inverse tangent (tan⁻¹), "arcsin" gives sin⁻¹, and "arccos" gives cos⁻¹!',
          expressions: [{ id: 'ang', latex: '\\arctan\\left(\\frac{15}{15}\\right)' }],
        },
      ],
      fullExpressions: [{ id: 'ang', latex: '\\arctan\\left(\\frac{15}{15}\\right)' }],
    },
  },
  {
    id: 'math2-14',
    moduleId: 'math2',
    number: 14,
    section: 'math',
    type: 'spr',
    domain: 'Geometry and Trigonometry',
    prompt: 'What is the radius of the circle in the $xy$-plane defined by $(x + 2)^2 + (y + 5)^2 = 169$?',
    correctAnswer: '13',
    acceptedAnswers: ['13'],
    explanation:
      'Comparing to $(x - h)^2 + (y - k)^2 = r^2$, we have $r^2 = 169$, so the radius is $r = \\sqrt{169} = 13$.',
    desmos: {
      strategy: 'Square Root & Visual Circle Verification',
      overview: 'Graph the circle to see its diameter visually, and type `sqrt(169)` to confirm the radius is `13`.',
      bounds: { left: -18, right: 14, bottom: -21, top: 11 },
      steps: [
        {
          title: 'Graph the circle and take √169',
          typeInDesmos: '(x + 2)^2 + (y + 5)^2 = 169   |   sqrt(169)',
          instruction:
            'Type the circle equation on line 1 and sqrt(169) on line 2. Desmos shows 13! Clicking the top (-2, 8) and bottom (-2, -18) confirms diameter = 26, radius = 13.',
          beginnerTip: 'Don’t forget: the number on the right of a circle equation is r², NOT r! Always take the square root.',
          expressions: [
            { id: 'circ', latex: '(x+2)^2+(y+5)^2=169', color: '#1E4ED8' },
            { id: 'rad', latex: '\\sqrt{169}' },
            { id: 'ctr', latex: '(-2, -5)', color: '#0F766E', label: 'Center (-2, -5)', showLabel: true },
            { id: 'top', latex: '(-2, 8)', color: '#0F766E', label: 'Top (-2, 8) → r = 13', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'circ', latex: '(x+2)^2+(y+5)^2=169', color: '#1E4ED8' },
        { id: 'rad', latex: '\\sqrt{169}' },
        { id: 'ctr', latex: '(-2, -5)', color: '#0F766E', label: 'Center (-2, -5)', showLabel: true },
        { id: 'top', latex: '(-2, 8)', color: '#0F766E', label: 'Top (-2, 8) → r = 13', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-15',
    moduleId: 'math2',
    number: 15,
    section: 'math',
    type: 'mcq',
    domain: 'Problem-Solving and Data Analysis',
    figureId: 'math2-q15',
    prompt:
      'The graph shows the estimated boiling point $y$, in degrees Celsius, of a normal paraffin with a molecular weight of $x$ grams per mole, where $1 \\le x \\le 280$. Which statement is the best interpretation of the point $(149.02, 186.05)$?',
    choices: [
      {
        letter: 'A',
        text: 'A normal paraffin with a molecular weight of $186.05$ grams per mole has an estimated boiling point of $149.02$ degrees Celsius.',
      },
      {
        letter: 'B',
        text: 'A normal paraffin with a molecular weight of $149.02$ grams per mole has an estimated boiling point of $186.05$ degrees Celsius.',
      },
      {
        letter: 'C',
        text: 'The minimum estimated boiling point for normal paraffins corresponds to a paraffin with a molecular weight of $149.02$ grams per mole and an estimated boiling point of $186.05$ degrees Celsius.',
      },
      {
        letter: 'D',
        text: 'The maximum estimated boiling point for normal paraffins corresponds to a paraffin with a molecular weight of $149.02$ grams per mole and an estimated boiling point of $186.05$ degrees Celsius.',
      },
    ],
    correctAnswer: 'B',
    explanation:
      'In an ordered pair $(x, y)$, the first coordinate $x = 149.02$ is the molecular weight (in g/mol) and the second coordinate $y = 186.05$ is the estimated boiling point (in °C). Since the curve extends both below and above this point, it is neither a minimum nor a maximum.',
    desmos: {
      strategy: 'Labeled Coordinate Check',
      overview: 'Plot `(149.02, 186.05)` in Desmos to reinforce which axis is $x$ (horizontal: molecular weight) and which is $y$ (vertical: boiling point).',
      bounds: { left: -20, right: 300, bottom: -220, top: 370 },
      steps: [
        {
          title: 'Plot the point and check its coordinates',
          typeInDesmos: '(149.02, 186.05)',
          instruction:
            'Type (149.02, 186.05) and check the "Label" box. The first number (x = 149.02) is horizontal = molecular weight; the second number (y = 186.05) is vertical = boiling point. That matches Choice B!',
          beginnerTip: 'Tip: Check the Label box under any plotted point in Desmos, or click the Wrench icon to add custom X-axis and Y-axis labels!',
          expressions: [
            { id: 'pt', latex: '(149.02, 186.05)', color: '#0F766E', label: 'x = 149.02 g/mol, y = 186.05 °C', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'pt', latex: '(149.02, 186.05)', color: '#0F766E', label: 'x = 149.02 g/mol, y = 186.05 °C', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-16',
    moduleId: 'math2',
    number: 16,
    section: 'math',
    type: 'mcq',
    domain: 'Advanced Math',
    prompt:
      'For the polynomial function $f$, the graph of $y = f(x)$ in the $xy$-plane passes through the points $(-5, 0)$, $(1, 0)$, and $(4, 0)$. Which of the following must be a factor of $f(x)$?',
    choices: [
      { letter: 'A', text: '$x + 1$' },
      { letter: 'B', text: '$x + 4$' },
      { letter: 'C', text: '$x - 1$' },
      { letter: 'D', text: '$x - 5$' },
    ],
    correctAnswer: 'C',
    explanation:
      'By the Factor Theorem, if $(r, 0)$ is an $x$-intercept of $f$, then $(x - r)$ is a factor of $f(x)$. The intercepts $(-5, 0)$, $(1, 0)$, and $(4, 0)$ give factors $(x + 5)$, $(x - 1)$, and $(x - 4)$. Thus $x - 1$ must be a factor.',
    desmos: {
      strategy: 'Zero-to-Factor Visual Check',
      overview: 'Plot the three $x$-intercepts and graph each candidate factor as `y = factor`—a true factor MUST cross the $x$-axis at one of those three dots!',
      bounds: { left: -7, right: 7, bottom: -6, top: 6 },
      steps: [
        {
          title: 'Plot the three given x-intercepts',
          typeInDesmos: '(-5, 0), (1, 0), (4, 0)',
          instruction:
            'Plot (-5, 0), (1, 0), and (4, 0) in Desmos. Remember: any linear factor of f(x) equals 0 at one of these dots!',
          expressions: [
            { id: 'p1', latex: '(-5, 0)', color: '#1E4ED8', label: '(-5, 0)', showLabel: true },
            { id: 'p2', latex: '(1, 0)', color: '#1E4ED8', label: '(1, 0)', showLabel: true },
            { id: 'p3', latex: '(4, 0)', color: '#1E4ED8', label: '(4, 0)', showLabel: true },
          ],
        },
        {
          title: 'Graph Choice C (y = x - 1) and check the sign!',
          typeInDesmos: 'y = x - 1',
          instruction:
            'Type y = x - 1. It passes right through (1, 0)! If you test the other choices (y = x + 1, y = x + 4, y = x - 5), every single one misses the three blue dots.',
          beginnerTip: 'Graphing y = factor in Desmos eliminates the #1 polynomial mistake on the SAT (flipping the sign of x - 1 vs. x + 1)!',
          expressions: [
            { id: 'p1', latex: '(-5, 0)', color: '#1E4ED8', label: '(-5, 0)', showLabel: true },
            { id: 'p2', latex: '(1, 0)', color: '#1E4ED8', label: '(1, 0)', showLabel: true },
            { id: 'p3', latex: '(4, 0)', color: '#1E4ED8', label: '(4, 0)', showLabel: true },
            { id: 'fac', latex: 'y=x-1', color: '#0F766E' },
            { id: 'poly', latex: 'y=0.1(x+5)(x-1)(x-4)', color: '#94A3B8', lineStyle: 'DASHED' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'p1', latex: '(-5, 0)', color: '#1E4ED8', label: '(-5, 0)', showLabel: true },
        { id: 'p2', latex: '(1, 0)', color: '#1E4ED8', label: '(1, 0)', showLabel: true },
        { id: 'p3', latex: '(4, 0)', color: '#1E4ED8', label: '(4, 0)', showLabel: true },
        { id: 'fac', latex: 'y=x-1', color: '#0F766E' },
        { id: 'poly', latex: 'y=0.1(x+5)(x-1)(x-4)', color: '#94A3B8', lineStyle: 'DASHED' },
      ],
    },
  },
  {
    id: 'math2-17',
    moduleId: 'math2',
    number: 17,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    figureId: 'math2-q17',
    prompt:
      'For the linear function $g$, the table shows four values of $x$ and their corresponding values of $g(x)$. The function can be written as $g(x) = mx + b$, where $m$ and $b$ are constants. What is the value of $b$?',
    choices: [
      { letter: 'A', text: '4' },
      { letter: 'B', text: '16' },
      { letter: 'C', text: '32' },
      { letter: 'D', text: '36' },
    ],
    correctAnswer: 'D',
    explanation:
      'As $x$ increases by $1$, $g(x)$ decreases by $4$, so $m = -4$. Working back one step to $x = 0$ gives $b = g(0) = 32 + 4 = 36$.',
    desmos: {
      strategy: 'Table + Linear Regression (~)',
      overview: 'Type the table straight into Desmos and run `y_1 ~ m x_1 + b`—Desmos prints `b = 36` immediately!',
      bounds: { left: -1, right: 6, bottom: 10, top: 42 },
      steps: [
        {
          title: 'Enter the table values in Desmos',
          typeInDesmos: 'Click "+" → Table: (1,32), (2,28), (3,24), (4,20)',
          instruction:
            'Click "+" at the top left → choose "table" → enter the 4 rows from the question.',
          expressions: [
            {
              id: 'tbl',
              type: 'table',
              columns: [
                { latex: 'x_1', values: ['1', '2', '3', '4'] },
                { latex: 'y_1', values: ['32', '28', '24', '20'] },
              ],
            },
          ],
        },
        {
          title: 'Run y1 ~ mx1 + b and read b',
          typeInDesmos: 'y1 ~ mx1 + b',
          instruction:
            'Type y1 ~ mx1 + b in box 2. Under PARAMETERS, Desmos displays m = -4 and b = 36 (Choice D)!',
          beginnerTip: 'Notice that you don’t even need all 4 points for a linear function—just 2 points from the table are enough for exact linear regression!',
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
            { id: 'yint', latex: '(0, 36)', color: '#DC2626', label: 'b = 36', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        {
          id: 'tbl',
          type: 'table',
          columns: [
            { latex: 'x_1', values: ['1', '2', '3', '4'] },
            { latex: 'y_1', values: ['32', '28', '24', '20'] },
          ],
        },
        { id: 'reg', latex: 'y_1\\sim mx_1+b', color: '#0F766E' },
        { id: 'yint', latex: '(0, 36)', color: '#DC2626', label: 'b = 36', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-18',
    moduleId: 'math2',
    number: 18,
    section: 'math',
    type: 'mcq',
    domain: 'Advanced Math',
    figureId: 'math2-q18',
    prompt:
      'For the quadratic function $f$, the table shows three values of $x$ and their corresponding values of $f(x)$. Which equation defines $f$?',
    choices: [
      { letter: 'A', text: '$f(x) = (x - 24)(x - 30) + 4$' },
      { letter: 'B', text: '$f(x) = (x - 24)(x - 30) - 8$' },
      { letter: 'C', text: '$f(x) = (x - 8)(x - 32) + 32$' },
      { letter: 'D', text: '$f(x) = (x - 8)(x - 32) - 32$' },
    ],
    correctAnswer: 'B',
    explanation:
      'In Choice B, when $x = 24$ or $x = 30$, $(x - 24)(x - 30) = 0$, leaving $f(x) = -8$. Checking $x = 32$ gives $(32 - 24)(32 - 30) - 8 = (8)(2) - 8 = 8$, matching all three points.',
    desmos: {
      strategy: 'Table + Curve Matching',
      overview: 'Plot the 3 table points in Desmos, then graph each answer choice—the right equation passes through all 3 dots!',
      bounds: { left: 20, right: 36, bottom: -22, top: 20 },
      steps: [
        {
          title: 'Put the 3 points in a Desmos Table',
          typeInDesmos: 'Click "+" → Table: (24, -8), (30, -8), (32, 8)',
          instruction:
            'Click "+" → Table and type (24, -8), (30, -8), and (32, 8). Click the magnifying glass icon inside the table box to auto-zoom right onto your 3 dots!',
          beginnerTip: 'ZOOM FIT SECRET: Whenever you add a Table in Desmos, a tiny magnifying glass (+) icon appears on the left of the table—click it to snap the view straight to your points!',
          expressions: [
            {
              id: 'tbl',
              type: 'table',
              columns: [
                { latex: 'x_1', values: ['24', '30', '32'] },
                { latex: 'y_1', values: ['-8', '-8', '8'] },
              ],
            },
          ],
        },
        {
          title: 'Graph Choice B and see it hit every dot',
          typeInDesmos: 'f(x) = (x - 24)(x - 30) - 8',
          instruction:
            'Type f(x) = (x - 24)(x - 30) - 8. The teal parabola passes cleanly through all 3 points! (Choice A passes way above at y = 4.)',
          expressions: [
            {
              id: 'tbl',
              type: 'table',
              columns: [
                { latex: 'x_1', values: ['24', '30', '32'] },
                { latex: 'y_1', values: ['-8', '-8', '8'] },
              ],
            },
            { id: 'cB', latex: 'f(x)=(x-24)(x-30)-8', color: '#0F766E' },
            { id: 'cA', latex: 'y=(x-24)(x-30)+4', color: '#94A3B8', lineStyle: 'DASHED' },
          ],
        },
      ],
      fullExpressions: [
        {
          id: 'tbl',
          type: 'table',
          columns: [
            { latex: 'x_1', values: ['24', '30', '32'] },
            { latex: 'y_1', values: ['-8', '-8', '8'] },
          ],
        },
        { id: 'cB', latex: 'f(x)=(x-24)(x-30)-8', color: '#0F766E' },
        { id: 'cA', latex: 'y=(x-24)(x-30)+4', color: '#94A3B8', lineStyle: 'DASHED' },
      ],
    },
  },
  {
    id: 'math2-19',
    moduleId: 'math2',
    number: 19,
    section: 'math',
    type: 'mcq',
    domain: 'Algebra',
    figureId: 'math2-q19',
    prompt:
      'A certain open star cluster contains M-type stars and K-type stars. The estimated total mass of M-type and K-type stars in this open star cluster is $127{,}882$ quettagrams. The graph shown models the possible combinations of the number of M-type stars, $x$, and K-type stars, $y$, that could be in this open star cluster if all the M-type stars have the same estimated mass and all the K-type stars have the same estimated mass. Based on the graph, which of the following is closest to the estimated mass, in quettagrams, of each M-type star in this cluster?',
    choices: [
      { letter: 'A', text: '811' },
      { letter: 'B', text: '938' },
      { letter: 'C', text: '51,904' },
      { letter: 'D', text: '75,978' },
    ],
    correctAnswer: 'A',
    explanation:
      'When there are $y = 0$ K-type stars (the $x$-intercept), there are approximately $158$ M-type stars accounting for all $127{,}882$ quettagrams. Dividing gives $127{,}882 / 158 \\approx 809.4$, closest to $811$. (Note that $938$ is the mass of each K-type star, from the $y$-intercept $\\approx 136$.)',
    desmos: {
      strategy: 'Intercept Division & Graph Verification',
      overview: 'Divide total mass by the $x$-intercept (~158), then graph `811x + 938y = 127882` in Desmos to visually confirm the exact line!',
      bounds: { left: -10, right: 175, bottom: -10, top: 175 },
      steps: [
        {
          title: 'Divide total mass by the x-intercept (~158 M-type stars)',
          typeInDesmos: '127882 / 158',
          instruction:
            'On the graph, when y = 0 (no K-type stars), the line hits the x-axis just below 160 (around 158). Type 127882/158 in Desmos -> 809.38, closest to 811 (Choice A)!',
          beginnerTip: 'Watch out for Choice B (938): that comes from dividing by the y-intercept (~136), which gives the mass of K-type stars instead of M-type stars!',
          expressions: [{ id: 'div', latex: '\\frac{127882}{158}' }],
        },
        {
          title: 'Verify by graphing 811x + 938y = 127882',
          typeInDesmos: '811x + 938y = 127882',
          instruction:
            'Graph 811x + 938y = 127882 and click both intercepts: (157.68, 0) and (0, 136.33) — identical to the printed graph!',
          expressions: [
            { id: 'div', latex: '\\frac{127882}{158}' },
            { id: 'line', latex: '811x+938y=127882', color: '#0F766E' },
            { id: 'xint', latex: '(157.68, 0)', color: '#1E4ED8', label: 'x ≈ 157.7', showLabel: true },
            { id: 'yint', latex: '(0, 136.33)', color: '#64748B', label: 'y ≈ 136.3', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'div', latex: '\\frac{127882}{158}' },
        { id: 'line', latex: '811x+938y=127882', color: '#0F766E' },
        { id: 'xint', latex: '(157.68, 0)', color: '#1E4ED8', label: 'x ≈ 157.7', showLabel: true },
        { id: 'yint', latex: '(0, 136.33)', color: '#64748B', label: 'y ≈ 136.3', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-20',
    moduleId: 'math2',
    number: 20,
    section: 'math',
    type: 'spr',
    domain: 'Advanced Math',
    prompt:
      '$$\\sqrt[3]{p^2} = t^{\\frac{9}{7}}$$\nIn the given equation, $p > 1$ and $t > 1$. If $t = p^{3n - 1}$, where $n$ is a constant, what is the value of $n$?',
    correctAnswer: '41/81',
    acceptedAnswers: ['41/81', '.5061', '.5062', '0.506'],
    explanation:
      'Rewrite $\\sqrt[3]{p^2}$ as $p^{2/3}$ and substitute $t = p^{3n - 1}$: $p^{2/3} = \\left(p^{3n - 1}\\right)^{9/7} = p^{\\frac{9}{7}(3n - 1)}$. Since $p > 1$, equate exponents: $\\frac{2}{3} = \\frac{9}{7}(3n - 1) \\implies \\frac{14}{27} = 3n - 1 \\implies 3n = \\frac{41}{27} \\implies n = \\frac{41}{81}$ (or $0.5061...$).',
    desmos: {
      strategy: 'Plug in p = 2 + Regression-to-Fraction Hack',
      overview: 'Pick ANY $p > 1$ (like $p = 2$), let Desmos solve for $n$ with `~`, and click the **Fraction button** to get `41/81` with zero exponent algebra!',
      bounds: { left: -1, right: 2, bottom: -2, top: 2 },
      steps: [
        {
          title: 'Pick p = 2 and run single-equation regression for n',
          typeInDesmos: '2^(2/3) ~ (2^(3n - 1))^(9/7)',
          instruction:
            'Since the equation holds for ALL p > 1, plug in p = 2! Type 2^(2/3) ~ (2^(3n - 1))^(9/7). Desmos solves instantly and prints n = 0.506173 under PARAMETERS!',
          beginnerTip: 'Need cube root in Desmos? Type "nthroot" or just use fractional exponent ^(2/3)! And using ~ instead of = lets you solve for n directly AND see its decimal.',
          expressions: [
            { id: 'reg', latex: '2^{\\frac{2}{3}}\\sim \\left(2^{3n-1}\\right)^{\\frac{9}{7}}' },
          ],
        },
        {
          title: 'Verify the exact fraction 41/81',
          typeInDesmos: 'n   (then click the fraction button!)',
          instruction:
            'On line 2, type just n — Desmos prints 0.5061728395... Now click the tiny Fraction icon on the left side of box 2 and watch it convert magically to 41/81!',
          expressions: [
            { id: 'reg', latex: '2^{\\frac{2}{3}}\\sim \\left(2^{3n-1}\\right)^{\\frac{9}{7}}' },
            { id: 'nval', latex: 'n' },
            { id: 'check', latex: '\\frac{41}{81}' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'reg', latex: '2^{\\frac{2}{3}}\\sim \\left(2^{3n-1}\\right)^{\\frac{9}{7}}' },
        { id: 'nval', latex: 'n' },
        { id: 'check', latex: '\\frac{41}{81}' },
      ],
    },
  },
  {
    id: 'math2-21',
    moduleId: 'math2',
    number: 21,
    section: 'math',
    type: 'spr',
    domain: 'Problem-Solving and Data Analysis',
    prompt:
      'The number $a$ is $55\\%$ less than the number $b$. The number $b$ is $320\\%$ greater than $160$. What is the value of $a$?',
    correctAnswer: '302.4',
    acceptedAnswers: ['302.4', '1512/5'],
    explanation:
      '"$320\\%$ greater than $160$" means $b = 160 + 3.20(160) = 4.20(160) = 672$. "$55\\%$ less than $b$" means $a = b - 0.55b = 0.45(672) = 302.4$.',
    desmos: {
      strategy: 'Built-In Percentage Chains',
      overview: 'Translate "320% greater than" and "55% less than" word-for-word using Desmos’s `% of` feature!',
      bounds: { left: -5, right: 5, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Compute b (320% greater than 160)',
          typeInDesmos: 'b = 160 + 320% of 160',
          instruction:
            'Type b = 160 + 320% of 160 (remember: typing % automatically adds "of"). Desmos shows b = 672.',
          beginnerTip: 'Watch the classic SAT trap: "320% GREATER THAN 160" is 160 + 320% of 160 (= 672), NOT just 320% of 160 (= 512)!',
          expressions: [{ id: 'b', latex: 'b=160+3.20\\cdot 160' }],
        },
        {
          title: 'Compute a (55% less than b)',
          typeInDesmos: 'a = b - 55% of b',
          instruction:
            'On line 2, type a = b - 55% of b. Desmos uses your b from line 1 and immediately displays a = 302.4!',
          expressions: [
            { id: 'b', latex: 'b=160+3.20\\cdot 160' },
            { id: 'a', latex: 'a=b-0.55\\cdot b' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'b', latex: 'b=160+3.20\\cdot 160' },
        { id: 'a', latex: 'a=b-0.55\\cdot b' },
      ],
    },
  },
  {
    id: 'math2-22',
    moduleId: 'math2',
    number: 22,
    section: 'math',
    type: 'mcq',
    domain: 'Advanced Math',
    prompt:
      '$$f(x) = -6x^2 + 60x - 126$$\nThe function $f$ is defined by the given equation. Which of the following equivalent forms of the equation displays the maximum value of the function as a constant or coefficient?',
    choices: [
      { letter: 'A', text: '$f(x) = -6x^2 + 42x + 18x - 126$' },
      { letter: 'B', text: '$f(x) = -6x(x - 7) + 18(x - 7)$' },
      { letter: 'C', text: '$f(x) = -6(x - 5)^2 + 24$' },
      { letter: 'D', text: '$f(x) = -6(x - 7)(x - 3)$' },
    ],
    correctAnswer: 'C',
    explanation:
      'Vertex form $f(x) = a(x - h)^2 + k$ displays the maximum value $k$ directly as a constant. Completing the square (or finding the vertex $(5, 24)$) gives $f(x) = -6(x - 5)^2 + 24$, which shows the maximum value $24$.',
    desmos: {
      strategy: 'Vertex Peak Inspection',
      overview: 'Graph $f(x)$ in Desmos, click the highest peak to read the maximum value `24`, and spot which equivalent choice displays `24`!',
      bounds: { left: 0, right: 10, bottom: -20, top: 32 },
      steps: [
        {
          title: 'Graph f(x) and click the peak (vertex)',
          typeInDesmos: 'f(x) = -6x^2 + 60x - 126',
          instruction:
            'Type f(x) = -6x^2 + 60x - 126 and zoom out until you see the top of the upside-down parabola. Click the gray dot at the very top: (5, 24).',
          beginnerTip: 'The "maximum value" of a function is always its highest y-coordinate (here 24), while x = 5 is WHERE the maximum occurs.',
          expressions: [
            { id: 'f', latex: 'f(x)=-6x^2+60x-126', color: '#1E4ED8' },
            { id: 'vtx', latex: '(5, 24)', color: '#0F766E', label: 'Maximum value = 24', showLabel: true },
          ],
        },
        {
          title: 'Verify Choice C overlaps 100%',
          typeInDesmos: 'y = -6(x - 5)^2 + 24',
          instruction:
            'Choice C is the only option containing the constant 24. Graph y = -6(x - 5)^2 + 24 as a quick check—it overlaps the blue curve identically!',
          expressions: [
            { id: 'f', latex: 'f(x)=-6x^2+60x-126', color: '#1E4ED8' },
            { id: 'cC', latex: 'y=-6(x-5)^2+24', color: '#0F766E', lineStyle: 'DASHED' },
            { id: 'vtx', latex: '(5, 24)', color: '#0F766E', label: 'Maximum value = 24', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'f', latex: 'f(x)=-6x^2+60x-126', color: '#1E4ED8' },
        { id: 'cC', latex: 'y=-6(x-5)^2+24', color: '#0F766E', lineStyle: 'DASHED' },
        { id: 'vtx', latex: '(5, 24)', color: '#0F766E', label: 'Maximum value = 24', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-23',
    moduleId: 'math2',
    number: 23,
    section: 'math',
    type: 'mcq',
    domain: 'Geometry and Trigonometry',
    figureId: 'math2-q23',
    prompt:
      'In the figure shown, $\\overline{WZ}$ and $\\overline{XY}$ intersect at point $Q$, $YQ = 21$, $WQ = 70$, $WX = 60$, and $XQ = 120$. What is the length of $\\overline{YZ}$?',
    choices: [
      { letter: 'A', text: '18' },
      { letter: 'B', text: '36' },
      { letter: 'C', text: '120' },
      { letter: 'D', text: '200' },
    ],
    correctAnswer: 'A',
    explanation:
      'Because $\\angle W = \\angle Y = a^\\circ$ and vertical angles $\\angle WQX = \\angle YQZ$, $\\triangle WQX \\sim \\triangle YQZ$ (by AA). Side $YQ$ corresponds to $WQ$, and side $YZ$ corresponds to $WX$. Thus $\\frac{YZ}{60} = \\frac{21}{70} \\implies YZ = 60 \\cdot \\frac{3}{10} = 18$. ($XQ = 120$ is extra information corresponding to $ZQ = 36$.)',
    desmos: {
      strategy: 'Similar-Triangle Proportion Solver',
      overview: 'Match corresponding sides (both opposite the same angles!) and let Desmos solve the proportion $\\frac{x}{60} = \\frac{21}{70}$.',
      bounds: { left: -5, right: 30, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Set up the proportion for YZ (call it x)',
          typeInDesmos: 'x / 60 = 21 / 70',
          instruction:
            'Side YZ and side WX (= 60) are both opposite the vertical angle at Q. Side YQ (= 21) and side WQ (= 70) both connect angle a° to Q. Type x/60 = 21/70 in Desmos!',
          beginnerTip: 'Be careful: XQ = 120 is a classic SAT distractor! Matching sides by the angles they face keeps you from pairing the wrong lengths.',
          expressions: [
            { id: 'prop', latex: '\\frac{x}{60}=\\frac{21}{70}', color: '#1E4ED8' },
            { id: 'calc', latex: '60\\cdot\\frac{21}{70}' },
            { id: 'pt', latex: '(18, 0)', color: '#0F766E', label: 'YZ = 18', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'prop', latex: '\\frac{x}{60}=\\frac{21}{70}', color: '#1E4ED8' },
        { id: 'calc', latex: '60\\cdot\\frac{21}{70}' },
        { id: 'pt', latex: '(18, 0)', color: '#0F766E', label: 'YZ = 18', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-24',
    moduleId: 'math2',
    number: 24,
    section: 'math',
    type: 'mcq',
    domain: 'Advanced Math',
    prompt: '$$52(x^3 + 64)(x^4 - 81) = 0$$\nHow many distinct real solutions does the given equation have?',
    choices: [
      { letter: 'A', text: 'Exactly two' },
      { letter: 'B', text: 'Exactly three' },
      { letter: 'C', text: 'Exactly five' },
      { letter: 'D', text: 'Exactly seven' },
    ],
    correctAnswer: 'B',
    explanation:
      'Setting each factor to $0$: $x^3 + 64 = 0$ has $1$ real solution ($x = -4$), and $x^4 - 81 = 0$ has $2$ real solutions ($x = 3$ and $x = -3$). Together there are $3$ distinct real solutions: $-4, -3, 3$.',
    desmos: {
      strategy: 'Graph Each Factor (or Full Equation)',
      overview: 'Type `52(x^3 + 64)(x^4 - 81) = 0` directly into Desmos—it draws vertical lines at EVERY distinct real solution so you can simply count them!',
      bounds: { left: -6, right: 6, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Type the entire equation into Desmos',
          typeInDesmos: '52(x^3 + 64)(x^4 - 81) = 0',
          instruction:
            'Enter 52(x^3 + 64)(x^4 - 81) = 0 (press Right Arrow after each exponent!). Desmos immediately draws vertical lines at every real solution!',
          beginnerTip: 'Why type `= 0` instead of `y = ...` here? Because y-values of degree-7 polynomials explode into the millions, making x-intercepts hard to zoom on—whereas typing `= 0` draws crisp vertical lines right at x = -4, -3, and 3!',
          expressions: [
            { id: 'eq', latex: '52(x^3+64)(x^4-81)=0', color: '#1E4ED8' },
          ],
        },
        {
          title: 'Count the vertical lines',
          instruction:
            'Count them left to right: x = -4, x = -3, and x = 3. That is exactly 3 distinct real solutions (Choice B)!',
          expressions: [
            { id: 'eq', latex: '52(x^3+64)(x^4-81)=0', color: '#1E4ED8' },
            { id: 'p1', latex: '(-4, 0)', color: '#0F766E', label: 'x = -4', showLabel: true },
            { id: 'p2', latex: '(-3, 0)', color: '#0F766E', label: 'x = -3', showLabel: true },
            { id: 'p3', latex: '(3, 0)', color: '#0F766E', label: 'x = 3', showLabel: true },
          ],
        },
      ],
      fullExpressions: [
        { id: 'eq', latex: '52(x^3+64)(x^4-81)=0', color: '#1E4ED8' },
        { id: 'p1', latex: '(-4, 0)', color: '#0F766E', label: 'x = -4', showLabel: true },
        { id: 'p2', latex: '(-3, 0)', color: '#0F766E', label: 'x = -3', showLabel: true },
        { id: 'p3', latex: '(3, 0)', color: '#0F766E', label: 'x = 3', showLabel: true },
      ],
    },
  },
  {
    id: 'math2-25',
    moduleId: 'math2',
    number: 25,
    section: 'math',
    type: 'mcq',
    domain: 'Problem-Solving and Data Analysis',
    figureId: 'math2-q25',
    prompt:
      'The histogram summarizes data set A, which represents the number of points per player earned by $50$ players of a game. A new player earns $18$ points playing the game, and this number of points is added to data set A to create data set B with $51$ values. Which of the following must be true?\n\nI. The median number of points per player for data set B is less than the median number of points per player for data set A.\n\nII. The mean number of points per player for data set B is less than the mean number of points per player for data set A.',
    choices: [
      { letter: 'A', text: 'I only' },
      { letter: 'B', text: 'II only' },
      { letter: 'C', text: 'I and II' },
      { letter: 'D', text: 'Neither I nor II' },
    ],
    correctAnswer: 'B',
    explanation:
      'Every value in data set A is at least $30$, so the mean of A is greater than $30$. Adding $18$ (strictly below the mean) must strictly decrease the mean, so II must be true. However, both the 25th and 26th values of A fall in the $50\\text{–}60$ bin and could be equal (e.g., both $55$), in which case the median stays $55$ after adding $18$—so I does NOT have to be true.',
    desmos: {
      strategy: 'Counterexample Simulation with Lists',
      overview: 'Build a valid 50-player list matching the histogram in Desmos, add `18`, and compare `median` vs. `mean` directly!',
      bounds: { left: 10, right: 75, bottom: -2, top: 32 },
      steps: [
        {
          title: 'Build a counterexample dataset A matching the histogram',
          typeInDesmos: 'A = join(repeat(35,4), repeat(45,7), repeat(55,27), repeat(65,12))',
          instruction:
            'The histogram has 4 values in 30–40, 7 in 40–50, 27 in 50–60, and 12 in 60–70. In Desmos, use repeat(value, count) and join(...) to create a valid set A where all 27 values in the 50–60 bin are 55.',
          beginnerTip: 'For "must be true" statistics questions, testing ONE clever example in Desmos can instantly disprove a false statement!',
          expressions: [
            { id: 'A', latex: 'A=\\operatorname{join}([35,35,35,35],[45,45,45,45,45,45,45],\\operatorname{repeat}(55,27),\\operatorname{repeat}(65,12))' },
            { id: 'B', latex: 'B=\\operatorname{join}(A,[18])' },
          ],
        },
        {
          title: 'Compare median(A) vs median(B) and mean(A) vs mean(B)',
          typeInDesmos: 'median(A), median(B)   |   mean(A), mean(B)',
          instruction:
            'Look at Desmos’s outputs: median(A) = 55 AND median(B) = 55 (NOT strictly less — Statement I is FALSE!). Meanwhile mean(A) = 54.4 drops to mean(B) = 53.69 (Statement II MUST be true!). Answer: B.',
          expressions: [
            { id: 'A', latex: 'A=\\operatorname{join}([35,35,35,35],[45,45,45,45,45,45,45],\\operatorname{repeat}(55,27),\\operatorname{repeat}(65,12))' },
            { id: 'B', latex: 'B=\\operatorname{join}(A,[18])' },
            { id: 'medA', latex: '\\operatorname{median}(A)' },
            { id: 'medB', latex: '\\operatorname{median}(B)' },
            { id: 'meanA', latex: '\\operatorname{mean}(A)' },
            { id: 'meanB', latex: '\\operatorname{mean}(B)' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'A', latex: 'A=\\operatorname{join}([35,35,35,35],[45,45,45,45,45,45,45],\\operatorname{repeat}(55,27),\\operatorname{repeat}(65,12))' },
        { id: 'B', latex: 'B=\\operatorname{join}(A,[18])' },
        { id: 'medA', latex: '\\operatorname{median}(A)' },
        { id: 'medB', latex: '\\operatorname{median}(B)' },
        { id: 'meanA', latex: '\\operatorname{mean}(A)' },
        { id: 'meanB', latex: '\\operatorname{mean}(B)' },
      ],
    },
  },
  {
    id: 'math2-26',
    moduleId: 'math2',
    number: 26,
    section: 'math',
    type: 'mcq',
    domain: 'Geometry and Trigonometry',
    prompt:
      'In triangle $XYZ$, the measure of angle $X$ is $90^\\circ$. Point $W$ lies on segment $YZ$, and segment $WX$ is perpendicular to segment $YZ$. The length of segment $WY$ is $572$, and the length of segment $WX$ is $429$. What is the value of $\\tan Z$?',
    choices: [
      { letter: 'A', text: '$\\dfrac{3}{5}$' },
      { letter: 'B', text: '$\\dfrac{3}{4}$' },
      { letter: 'C', text: '$\\dfrac{4}{5}$' },
      { letter: 'D', text: '$\\dfrac{4}{3}$' },
    ],
    correctAnswer: 'D',
    explanation:
      'In right triangle $YWX$, $\\tan Y = \\frac{WX}{WY} = \\frac{429}{572} = \\frac{3}{4}$. Since $\\angle Y$ and $\\angle Z$ are the complementary acute angles of right triangle $XYZ$ ($Y + Z = 90^\\circ$), $\\tan Z = \\frac{1}{\\tan Y} = \\frac{4}{3}$.',
    desmos: {
      strategy: 'Degrees Trig + Fraction Button',
      overview: 'Find angle $Y$ with `arctan`, subtract from $90^\\circ$ to get angle $Z$, take `tan(Z)`, and click the **Fraction button**!',
      degreeMode: true,
      bounds: { left: -5, right: 5, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Find angle Y in right triangle YWX (Degrees mode!)',
          typeInDesmos: 'Y = arctan(429/572)',
          instruction:
            'Switch Desmos to Degrees (Wrench → Degrees). In right triangle YWX, WX = 429 is opposite Y and WY = 572 is adjacent to Y, so type Y = arctan(429/572) -> 36.87°.',
          beginnerTip: 'You don’t have to memorize fancy similar-triangle altitude theorems if you know basic SOH-CAH-TOA and Desmos Degrees mode!',
          expressions: [{ id: 'Y', latex: 'Y=\\arctan\\left(\\frac{429}{572}\\right)' }],
        },
        {
          title: 'Find angle Z = 90 - Y, then compute tan(Z)',
          typeInDesmos: 'Z = 90 - Y   |   tan(Z)',
          instruction:
            'Because angle X = 90° in triangle XYZ, type Z = 90 - Y (= 53.13°), then type tan(Z) -> 1.333333... Click the Fraction button on the left to see 4/3 (Choice D)!',
          expressions: [
            { id: 'Y', latex: 'Y=\\arctan\\left(\\frac{429}{572}\\right)' },
            { id: 'Z', latex: 'Z=90-Y' },
            { id: 'tZ', latex: '\\tan(Z)' },
            { id: 'frac', latex: '\\frac{572}{429}' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'Y', latex: 'Y=\\arctan\\left(\\frac{429}{572}\\right)' },
        { id: 'Z', latex: 'Z=90-Y' },
        { id: 'tZ', latex: '\\tan(Z)' },
        { id: 'frac', latex: '\\frac{572}{429}' },
      ],
    },
  },
  {
    id: 'math2-27',
    moduleId: 'math2',
    number: 27,
    section: 'math',
    type: 'spr',
    domain: 'Problem-Solving and Data Analysis',
    prompt:
      'An area of $46.00$ square nautical miles is equivalent to $k$ square kilometers. To the nearest tenth, what is the value of $k$? ($1\\text{ nautical mile} = 1.852\\text{ kilometers}$)',
    correctAnswer: '157.8',
    acceptedAnswers: ['157.8'],
    explanation:
      'Because this is a conversion of **area** (square units), square the conversion factor: $1\\text{ square nautical mile} = (1.852)^2\\text{ km}^2 = 3.429904\\text{ km}^2$. Thus $k = 46.00 \\times (1.852)^2 = 157.775584 \\approx 157.8$.',
    desmos: {
      strategy: 'Squared Unit Conversion',
      overview: 'Remember to SQUARE the linear conversion factor when converting areas—let Desmos handle the exact decimal multiplication!',
      bounds: { left: -5, right: 5, bottom: -5, top: 5 },
      steps: [
        {
          title: 'Multiply 46 by (1.852)^2',
          typeInDesmos: '46 * (1.852)^2',
          instruction:
            'Type 46 * (1.852)^2 in box 1. Desmos computes 157.775584. Rounding to the nearest tenth (1 decimal place) gives 157.8!',
          beginnerTip: 'Area conversion = square the factor (^2). Volume conversion = cube the factor (^3). You can even type round(46*(1.852)^2, 1) in Desmos to round to 1 decimal place automatically!',
          expressions: [
            { id: 'exact', latex: '46\\cdot(1.852)^2' },
            { id: 'rounded', latex: '\\operatorname{round}(46\\cdot(1.852)^2, 1)' },
          ],
        },
      ],
      fullExpressions: [
        { id: 'exact', latex: '46\\cdot(1.852)^2' },
        { id: 'rounded', latex: '\\operatorname{round}(46\\cdot(1.852)^2, 1)' },
      ],
    },
  },
];
