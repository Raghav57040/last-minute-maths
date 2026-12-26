export const CBSE_UNITS = [
  { id: 'number-systems', name: 'Number Systems', roman: 'I', marks: 6, color: '#0f5c5c' },
  { id: 'algebra', name: 'Algebra', roman: 'II', marks: 20, color: '#c86d25' },
  { id: 'coordinate-geometry', name: 'Coordinate Geometry', roman: 'III', marks: 6, color: '#2b5b84' },
  { id: 'geometry', name: 'Geometry', roman: 'IV', marks: 15, color: '#1a7a76' },
  { id: 'trigonometry', name: 'Trigonometry', roman: 'V', marks: 12, color: '#8f4f28' },
  { id: 'mensuration', name: 'Mensuration', roman: 'VI', marks: 10, color: '#3b6e5c' },
  { id: 'stats-prob', name: 'Statistics & Probability', roman: 'VII', marks: 11, color: '#46586e' },
];

export const CHAPTERS = [
  {
    id: 'real-numbers',
    number: 1,
    ncertLabel: 'Ch 1',
    unitId: 'number-systems',
    title: 'Real Numbers',
    shortDesc: 'Fundamental Theorem of Arithmetic, HCF–LCM relations, and irrationality proofs.',
    weightageTag: '6 marks (Unit I)',
    priority: 'High Yield',
    estimatedMins: 25,
    formulas: [
      {
        label: 'HCF × LCM Product Identity',
        tex: '\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b',
        note: 'Valid strictly for two positive integers a and b. Does NOT hold for three numbers.',
      },
      {
        label: 'HCF via Prime Factorization',
        tex: '\\text{HCF} = \\prod \\text{(common prime factors)}^{\\text{smallest power}}',
        note: 'Always express each integer in canonical prime power form first.',
      },
      {
        label: 'LCM via Prime Factorization',
        tex: '\\text{LCM} = \\prod \\text{(all prime factors)}^{\\text{greatest power}}',
        note: 'Used for bells tolling together, runners meeting at start, or minimum tile counts.',
      },
      {
        label: 'Fundamental Theorem of Arithmetic',
        tex: 'n = p_1^{a_1} p_2^{a_2} \\cdots p_k^{a_k}',
        note: 'Every composite number has a unique prime factorization (ignoring order).',
      },
    ],
    notes: [
      'A number ends with digit $0$ only if its prime factorization contains both $2$ and $5$ (i.e., $2^m \\times 5^n$). Since $6^n = (2 \\times 3)^n$ lacks factor $5$, it can never end with $0$.',
      'To prove $\\sqrt{p}$ (where $p$ is prime) is irrational: assume $\\sqrt{p} = \\frac{a}{b}$ with $\\gcd(a,b)=1$, show $p \\mid a$ and $p \\mid b$, contradicting coprimality.',
      'For expressions like $3 + 2\\sqrt{5}$, isolate the radical $\\sqrt{5} = \\frac{r - 3}{2}$ and argue that a rational cannot equal an irrational.',
      'Composite proof pattern: factor out a common prime, e.g. $7 \\times 11 \\times 13 + 13 = 13(77 + 1) = 13 \\times 78$, showing more than two distinct factors.',
    ],
    traps: [
      'Never apply $\\text{HCF}(a,b,c) \\times \\text{LCM}(a,b,c) = abc$ to three numbers — CBSE loves testing this misconception in MCQs.',
      'In irrationality proofs, explicitly state "where $a$ and $b$ are coprime integers and $b \\neq 0$" or you lose half a mark.',
    ],
  },
  {
    id: 'polynomials',
    number: 2,
    ncertLabel: 'Ch 2',
    unitId: 'algebra',
    title: 'Polynomials',
    shortDesc: 'Geometric zeroes of curves and Vieta relations for quadratic polynomials.',
    weightageTag: 'Unit II (20 marks total)',
    priority: 'High Yield',
    estimatedMins: 25,
    formulas: [
      {
        label: 'Sum of Zeroes (Quadratic)',
        tex: '\\alpha + \\beta = -\\frac{b}{a}',
        note: 'For $p(x) = ax^2 + bx + c$ with $a \\neq 0$.',
      },
      {
        label: 'Product of Zeroes (Quadratic)',
        tex: '\\alpha\\beta = \\frac{c}{a}',
        note: 'Remember: signs alternate ($-b/a$, $+c/a$).',
      },
      {
        label: 'Forming a Quadratic Polynomial',
        tex: 'p(x) = k\\left[x^2 - (\\alpha + \\beta)x + \\alpha\\beta\\right]',
        note: 'Write non-zero real constant $k$ to clear fractions if needed.',
      },
      {
        label: 'Symmetric Zeroes Identities',
        tex: '\\alpha^2 + \\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta, \\quad \\frac{1}{\\alpha}+\\frac{1}{\\beta} = \\frac{\\alpha+\\beta}{\\alpha\\beta}',
        note: 'Most common 2- and 3-mark board twist.',
      },
      {
        label: 'Sum of Cubes & Difference',
        tex: '\\alpha^3 + \\beta^3 = (\\alpha+\\beta)^3 - 3\\alpha\\beta(\\alpha+\\beta)',
        note: 'And $|\\alpha - \\beta| = \\sqrt{(\\alpha+\\beta)^2 - 4\\alpha\\beta}$.',
      },
    ],
    notes: [
      'The number of real zeroes of $y = p(x)$ equals the number of distinct points where its graph intersects (or touches) the $x$-axis.',
      'A quadratic graph is a parabola: opens upward if $a > 0$, downward if $a < 0$. It has at most 2 zeroes.',
      'If zeroes are reciprocals of each other ($\\beta = 1/\\alpha$), then $\\alpha\\beta = 1 \\implies c = a$.',
      'If zeroes are equal in magnitude and opposite in sign ($\\beta = -\\alpha$), then $\\alpha + \\beta = 0 \\implies b = 0$.',
    ],
    traps: [
      'Watch the missing $x$-term or constant sign! In $x^2 - 5$, $a=1, b=0, c=-5$, not $b=-5$.',
      'If the question says "sum of zeroes is $\\sqrt{2}$", substitute $S = \\sqrt{2}$ directly into $x^2 - Sx + P$ — do NOT mistakenly negate it twice.',
    ],
  },
  {
    id: 'linear-equations',
    number: 3,
    ncertLabel: 'Ch 3',
    unitId: 'algebra',
    title: 'Pair of Linear Equations',
    shortDesc: 'Consistency ratios, graphical intersections, elimination, substitution, and word problems.',
    weightageTag: 'Unit II (20 marks total)',
    priority: 'High Yield',
    estimatedMins: 35,
    formulas: [
      {
        label: 'Unique Solution (Intersecting)',
        tex: '\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}',
        note: 'Consistent & independent system; lines cross at exactly one point.',
      },
      {
        label: 'Infinite Solutions (Coincident)',
        tex: '\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}',
        note: 'Consistent & dependent system; one equation is a scalar multiple of the other.',
      },
      {
        label: 'No Solution (Parallel)',
        tex: '\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}',
        note: 'Inconsistent system; parallel lines never meet.',
      },
      {
        label: 'Two-Digit Number Setup',
        tex: 'N = 10x + y, \\quad \\text{Reversed} = 10y + x',
        note: 'Where $x$ is the tens digit and $y$ is the units digit.',
      },
    ],
    notes: [
      'Always rewrite both equations in standard form $a_1x + b_1y + c_1 = 0$ and $a_2x + b_2y + c_2 = 0$ (or both constants on RHS) before comparing ratios.',
      'For parameter-$k$ questions asking "no solution" or "unique solution", always verify the inequality condition $\\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$ to reject spurious roots of $k$.',
      'In graphical problems, find 3 integer points per line, label axes, plot accurately, and shade/write coordinates of vertices if asked for the triangle formed with the $x$- or $y$-axis.',
      'For "swapped coefficients" systems like $37x + 41y = 70$ and $41x + 37y = 86$, add both equations and subtract both equations to simplify instantly.',
    ],
    traps: [
      'Forgetting to check $\\neq c_1/c_2$ when solving quadratic equations in $k$ for "no solution" — one value of $k$ often gives infinite solutions instead.',
      'When solving age problems, add/subtract years from BOTH people\'s ages.',
    ],
  },
  {
    id: 'quadratic-equations',
    number: 4,
    ncertLabel: 'Ch 4',
    unitId: 'algebra',
    title: 'Quadratic Equations',
    shortDesc: 'Splitting middle term, quadratic formula, discriminant nature of roots, and rate problems.',
    weightageTag: 'Unit II (20 marks total)',
    priority: 'Very High',
    estimatedMins: 40,
    formulas: [
      {
        label: 'Standard Form & Discriminant',
        tex: 'ax^2 + bx + c = 0 \\; (a \\neq 0), \\quad D = b^2 - 4ac',
        note: 'Discriminant controls the nature and count of real roots.',
      },
      {
        label: 'Quadratic Formula',
        tex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
        note: 'Reliable when middle-term splitting is messy or roots involve surds.',
      },
      {
        label: 'Nature of Roots',
        tex: 'D > 0: \\text{2 distinct real} \\;|\\; D = 0: \\text{2 equal real} \\;|\\; D < 0: \\text{no real}',
        note: 'Equal roots imply $x = -b/(2a)$ repeated twice.',
      },
      {
        label: 'Time-Distance-Speed Template',
        tex: '\\text{Time} = \\frac{\\text{Distance}}{\\text{Speed}}',
        note: 'For upstream speed $(u - v)$ and downstream speed $(u + v)$ with $u > v$.',
      },
    ],
    notes: [
      'First simplify word-problem equations by dividing out common integer factors before factoring or applying the quadratic formula.',
      'If a quadratic has "real and equal roots", immediately set $b^2 - 4ac = 0$. Remember to exclude any value of $k$ that makes the leading coefficient $a = 0$.',
      'Always reject negative roots for length, age, speed, or number of objects, and state why in one sentence.',
      'Common 5-mark word problems: train speed delay, boat upstream/downstream, two water taps filling a tank ($\\frac{1}{x} + \\frac{1}{x-10} = \\frac{1}{t}$), and rectangular field diagonals.',
    ],
    traps: [
      'Writing $\\frac{1}{x} + \\frac{1}{x+10} = \\frac{8}{75}$ and forgetting to flip the total time $9\\frac{3}{8} = \\frac{75}{8}$ hours into work rate $\\frac{8}{75}$.',
      'Leaving a leading coefficient parameter $k$ that makes $kx^2$ vanish (then it is no longer quadratic!).',
    ],
  },
  {
    id: 'arithmetic-progressions',
    number: 5,
    ncertLabel: 'Ch 5',
    unitId: 'algebra',
    title: 'Arithmetic Progressions',
    shortDesc: 'General term, nth term from the end, sum of first n terms, and ratio problems.',
    weightageTag: 'Unit II (20 marks total)',
    priority: 'Very High',
    estimatedMins: 35,
    formulas: [
      {
        label: 'nth Term of an AP',
        tex: 'a_n = a + (n - 1)d',
        note: 'Common difference $d = a_2 - a_1$ can be positive, negative, or zero.',
      },
      {
        label: 'nth Term from the End',
        tex: 'a_{n\\text{ (end)}} = l - (n - 1)d',
        note: 'Where $l$ is the last term of the finite AP.',
      },
      {
        label: 'Sum of First n Terms',
        tex: 'S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)',
        note: 'Use the second form whenever the first and last terms are known.',
      },
      {
        label: 'Recovering Term from Sum',
        tex: 'a_n = S_n - S_{n-1}, \\quad a_1 = S_1, \\quad d = S_2 - 2S_1',
        note: 'Guaranteed shortcut when $S_n$ is given as a quadratic in $n$.',
      },
      {
        label: 'Ratio of Sums to Terms Trick',
        tex: '\\frac{S_n}{S\'_n} = f(n) \\implies \\frac{a_m}{a\'_m} = f(2m - 1)',
        note: 'Replace $n$ with $(2m - 1)$ to jump straight to the ratio of $m$-th terms!',
      },
    ],
    notes: [
      'Three consecutive terms in AP are conveniently written as $a - d,\\; a,\\; a + d$ (their sum immediately cancels $d$).',
      'Four consecutive terms in AP: $a - 3d,\\; a - d,\\; a + d,\\; a + 3d$.',
      'To test if a number $K$ belongs to an AP, solve $a_n = K$ for $n$. It belongs if and only if $n$ is a positive integer ($n \\in \\mathbb{N}$).',
      'Sum of first $n$ positive integers is $\\frac{n(n+1)}{2}$. Sum of first $n$ odd integers is $n^2$.',
    ],
    traps: [
      'Confusing $a_n$ (the value of the term) with $n$ (its position). Also remember $n$ can never be negative or fractional.',
      'For "how many terms give sum $S$?", sometimes BOTH positive integer roots of $n$ are valid (when $d < 0$ and extra terms sum to zero).',
    ],
  },
  {
    id: 'coordinate-geometry',
    number: 6,
    ncertLabel: 'Ch 7 (NCERT)',
    unitId: 'coordinate-geometry',
    title: 'Coordinate Geometry',
    shortDesc: 'Distance formula, collinearity checks, triangle/quadrilateral proofs, and section formula.',
    weightageTag: '6 marks (Unit III)',
    priority: 'High Yield',
    estimatedMins: 25,
    formulas: [
      {
        label: 'Distance Formula',
        tex: 'AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
        note: 'Distance from origin $(0,0)$ to $(x,y)$ is $\\sqrt{x^2 + y^2}$.',
      },
      {
        label: 'Section Formula (Internal m:n)',
        tex: 'P(x, y) = \\left(\\frac{mx_2 + nx_1}{m + n},\\; \\frac{my_2 + ny_1}{m + n}\\right)',
        note: 'For unknown ratio, assume $k : 1$ so you solve for only one variable $k$.',
      },
      {
        label: 'Midpoint Formula',
        tex: 'M = \\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)',
        note: 'Diagonal midpoints coincide in parallelograms, rectangles, rhombuses, and squares.',
      },
      {
        label: 'Centroid of a Triangle',
        tex: 'G = \\left(\\frac{x_1 + x_2 + x_3}{3},\\; \\frac{y_1 + y_2 + y_3}{3}\\right)',
        note: 'Helpful quick check in MCQs.',
      },
    ],
    notes: [
      'A point on the $x$-axis has form $(x, 0)$ (so set $y=0$ in section formula to find ratio cut by $x$-axis). A point on the $y$-axis has form $(0, y)$.',
      'To identify a quadrilateral from 4 vertices: check 4 sides AND 2 diagonals. Square: 4 equal sides & equal diagonals. Rhombus: 4 equal sides & unequal diagonals. Rectangle: opposite sides equal & equal diagonals.',
      'For circle diameter endpoints $A, B$ with center $O$: $O$ is the midpoint of $AB$.',
      'Note: Area of triangle formula is deleted from the rationalized CBSE Class 10 syllabus; collinearity is checked via $AB + BC = AC$.',
    ],
    traps: [
      'Mixing up the pairing in the section formula: $m$ multiplies $x_2$ (the farther point), NOT $x_1$.',
      'Stating a quadrilateral is a "square" without comparing diagonal lengths — equal sides alone only prove a rhombus.',
    ],
  },
  {
    id: 'triangles',
    number: 7,
    ncertLabel: 'Ch 6 (NCERT)',
    unitId: 'geometry',
    title: 'Triangles',
    shortDesc: 'Basic Proportionality Theorem (Thales), converse, and AAA/SAS/SSS similarity criteria.',
    weightageTag: 'Unit IV (15 marks total)',
    priority: 'Very High',
    estimatedMins: 35,
    formulas: [
      {
        label: 'Basic Proportionality Theorem (BPT)',
        tex: 'DE \\parallel BC \\implies \\frac{AD}{DB} = \\frac{AE}{EC}',
        note: 'Also implies corollaries $\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC}$.',
      },
      {
        label: 'Converse of BPT',
        tex: '\\frac{AD}{DB} = \\frac{AE}{EC} \\implies DE \\parallel BC',
        note: 'Used to prove lines are parallel from segment lengths.',
      },
      {
        label: 'Similarity Criteria',
        tex: '\\text{AA / AAA}, \\quad \\text{SSS}, \\quad \\text{SAS}',
        note: 'In SAS, the equal angle MUST be the angle included between the two proportional sides.',
      },
      {
        label: 'Corresponding Parts of Similar Triangles',
        tex: '\\triangle ABC \\sim \\triangle PQR \\implies \\frac{AB}{PQ} = \\frac{BC}{QR} = \\frac{CA}{RP} = \\frac{\\text{Perimeter}_1}{\\text{Perimeter}_2}',
        note: 'Also equals ratio of corresponding altitudes and medians.',
      },
    ],
    notes: [
      'BPT (Thales Theorem) is one of the highest-probability 5-mark proof questions in CBSE Class 10 board exams — practice drawing the diagram and writing all 4 steps cleanly.',
      'Vertex order matters! If $\\triangle ABC \\sim \\triangle EDF$, then $\\angle A = \\angle E$, $\\angle B = \\angle D$, $\\angle C = \\angle F$.',
      'Watch out for trapezium diagonal problems: if $AB \\parallel DC$ and diagonals meet at $O$, then $\\triangle AOB \\sim \\triangle COD$ by AA similarity (alternate interior angles), giving $\\frac{AO}{OC} = \\frac{BO}{OD}$.',
      'Shadow-pole problems use AA similarity (right angle + equal sun elevation angle).',
    ],
    traps: [
      'Using $\\frac{AD}{DB} = \\frac{DE}{BC}$! FALSE. The parallel base ratio requires the FULL side: $\\frac{AD}{AB} = \\frac{DE}{BC}$.',
      'Forgetting that in SAS, the equal angle must sit strictly between the two proportional sides.',
    ],
  },
  {
    id: 'circles',
    number: 8,
    ncertLabel: 'Ch 10 (NCERT)',
    unitId: 'geometry',
    title: 'Circles',
    shortDesc: 'Tangent perpendicularity, equal tangent lengths, and angle/perimeter deduction proofs.',
    weightageTag: 'Unit IV (15 marks total)',
    priority: 'Very High',
    estimatedMins: 30,
    formulas: [
      {
        label: 'Tangent–Radius Perpendicularity',
        tex: 'OP \\perp XY \\implies \\angle OPT = 90^\\circ',
        note: 'Tangent at any point of a circle is perpendicular to the radius through the point of contact.',
      },
      {
        label: 'Pythagoras for Tangent Length',
        tex: 'OT^2 = OP^2 + PT^2 \\implies PT = \\sqrt{d^2 - r^2}',
        note: 'Where $d = OT$ is distance from external point to center and $r = OP$ is radius.',
      },
      {
        label: 'Equal Tangents Theorem',
        tex: 'PA = PB',
        note: 'Lengths of two tangents drawn from an external point $P$ to a circle are equal.',
      },
      {
        label: 'Supplementary Angle Property',
        tex: '\\angle APB + \\angle AOB = 180^\\circ',
        note: 'Angle between tangents and angle subtended at center are always supplementary.',
      },
      {
        label: 'Circumscribed Quadrilateral',
        tex: 'AB + CD = AD + BC',
        note: 'Opposite sides of a quadrilateral circumscribing a circle have equal sums.',
      },
    ],
    notes: [
      'A circle can have infinitely many tangents, at most two parallel tangents at the ends of any diameter, and two tangents from any external point.',
      'A parallelogram circumscribing a circle is always a rhombus (combine opposite sides equal with $AB+CD = AD+BC$).',
      'In chord + tangent problems, draw the perpendicular from the center to the chord to bisect the chord, creating right triangles to apply similarity or Pythagoras.',
      'For a circle inscribed inside $\\triangle ABC$, use tangent lengths $x, y, z$ from each vertex: sides are $x+y$, $y+z$, $z+x$ and $r = \\frac{\\text{Area}}{s}$.',
    ],
    traps: [
      'Using $r$ as the hypotenuse instead of $d = OT$. The right angle is ALWAYS at the point of contact $P$, so $OT$ (center to external point) is the hypotenuse.',
      'Confusing a secant (intersects at 2 distinct points) with a tangent (touches at exactly 1 point).',
    ],
  },
  {
    id: 'trigonometry',
    number: 9,
    ncertLabel: 'Ch 8 (NCERT)',
    unitId: 'trigonometry',
    title: 'Introduction to Trigonometry',
    shortDesc: 'Six trigonometric ratios, exact standard angles, and the three Pythagorean identities.',
    weightageTag: 'Unit V (12 marks total)',
    priority: 'Very High',
    estimatedMins: 40,
    formulas: [
      {
        label: 'Basic Ratios (SOH CAH TOA)',
        tex: '\\sin\\theta = \\frac{P}{H},\\; \\cos\\theta = \\frac{B}{H},\\; \\tan\\theta = \\frac{P}{B} = \\frac{\\sin\\theta}{\\cos\\theta}',
        note: 'Reciprocals: $\\csc\\theta = 1/\\sin\\theta$, $\\sec\\theta = 1/\\cos\\theta$, $\\cot\\theta = 1/\\tan\\theta$.',
      },
      {
        label: 'Identity 1',
        tex: '\\sin^2\\theta + \\cos^2\\theta = 1',
        note: 'Rearrangements: $\\sin^2\\theta = 1-\\cos^2\\theta$, $\\cos^2\\theta = 1-\\sin^2\\theta$.',
      },
      {
        label: 'Identity 2',
        tex: '1 + \\tan^2\\theta = \\sec^2\\theta \\iff \\sec^2\\theta - \\tan^2\\theta = 1',
        note: 'Factors as $(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1$ (favorite board trick!).',
      },
      {
        label: 'Identity 3',
        tex: '1 + \\cot^2\\theta = \\csc^2\\theta \\iff \\csc^2\\theta - \\cot^2\\theta = 1',
        note: 'Factors as $(\\csc\\theta - \\cot\\theta)(\\csc\\theta + \\cot\\theta) = 1$.',
      },
    ],
    notes: [
      'Always identify which angle ($\\angle A$ or $\\angle C$) you are taking the ratio with respect to — the opposite side becomes $P$ (perpendicular) and adjacent becomes $B$ (base).',
      'Proof strategy for "Prove LHS = RHS": (1) Convert everything into $\\sin\\theta$ and $\\cos\\theta$ when stuck, (2) Take LCM or rationalize denominator, (3) Use $a^2 - b^2$ or $a^3 \\pm b^3$ factorizations.',
      'For the famous NCERT problem $\\frac{\\cos A - \\sin A + 1}{\\cos A + \\sin A - 1} = \\csc A + \\cot A$, divide numerator and denominator by $\\sin A$ and replace $1$ with $\\csc^2 A - \\cot^2 A$.',
      'As $\\theta$ increases from $0^\\circ$ to $90^\\circ$: $\\sin\\theta$ increases ($0\\to 1$), $\\cos\\theta$ decreases ($1\\to 0$), and $\\tan\\theta$ increases ($0\\to\\infty$).',
    ],
    traps: [
      'Writing $\\sin(A + B) = \\sin A + \\sin B$ — completely false! Test with $A=30^\\circ, B=60^\\circ$ to see.',
      'Writing $\\sin^2\\theta = (\\sin\\theta)^2$ correctly, but confusing $\\sin\\theta$ with $\\sin \\times \\theta$.',
    ],
  },
  {
    id: 'applications-trigonometry',
    number: 10,
    ncertLabel: 'Ch 9 (NCERT)',
    unitId: 'trigonometry',
    title: 'Applications of Trigonometry',
    shortDesc: 'Heights and distances using angles of elevation, depression, and two-triangle setups.',
    weightageTag: 'Unit V (12 marks total)',
    priority: 'Very High',
    estimatedMins: 30,
    formulas: [
      {
        label: 'Primary Setup Ratio',
        tex: '\\tan\\theta = \\frac{\\text{Opposite (Height)}}{\\text{Adjacent (Distance)}}',
        note: 'Used in ~90% of heights and distances problems.',
      },
      {
        label: 'Exact Values Needed',
        tex: '\\tan 30^\\circ = \\frac{1}{\\sqrt{3}},\\; \\tan 45^\\circ = 1,\\; \\tan 60^\\circ = \\sqrt{3}',
        note: 'Remember $\\sqrt{3} \\approx 1.732$ and $\\sqrt{2} \\approx 1.414$ for decimal answers.',
      },
      {
        label: 'Two-Angle Elevation Difference',
        tex: 'd = h\\left(\\cot\\alpha - \\cot\\beta\\right)',
        note: 'Shortcut check when moving from angle $\\alpha$ to steeper angle $\\beta$ toward a tower of height $h$.',
      },
    ],
    notes: [
      'Angle of elevation and angle of depression are ALWAYS measured from the horizontal line of sight — never from the vertical pole/building!',
      'Angle of depression from top $A$ to bottom $B$ equals the angle of elevation from $B$ to $A$ (alternate interior angles between parallel horizontals).',
      'Always draw a neat, labelled right-triangle diagram first — diagrams carry mandatory marks in 4/5-mark questions.',
      'Eliminate the common side (usually ground distance $x$ or height $h$) between the two right triangles to solve cleanly.',
    ],
    traps: [
      'Forgetting to add the observer\'s eye height (e.g. $1.5\\text{ m}$ tall boy) at the end when asked for the total building height.',
      'Rationalize the denominator before substituting $\\sqrt{3} = 1.732$; e.g. write $\\frac{20\\sqrt{3}}{3}$ instead of $\\frac{20}{\\sqrt{3}}$.',
    ],
  },
  {
    id: 'areas-related-to-circles',
    number: 11,
    ncertLabel: 'Ch 11 (NCERT)',
    unitId: 'mensuration',
    title: 'Areas Related to Circles',
    shortDesc: 'Sector area, arc length, minor & major segments, and clock-hand sweep calculations.',
    weightageTag: 'Unit VI (10 marks total)',
    priority: 'High Yield',
    estimatedMins: 25,
    formulas: [
      {
        label: 'Length of Arc',
        tex: 'l = \\frac{\\theta}{360^\\circ} \\times 2\\pi r',
        note: 'Perimeter of a sector equals $l + 2r$ (don\'t forget the two radii!).',
      },
      {
        label: 'Area of a Sector',
        tex: 'A_{\\text{sector}} = \\frac{\\theta}{360^\\circ} \\times \\pi r^2 = \\frac{1}{2} l r',
        note: 'Area of major sector = $\\pi r^2 - A_{\\text{minor sector}}$.',
      },
      {
        label: 'Area of Minor Segment',
        tex: 'A_{\\text{segment}} = \\frac{\\theta}{360^\\circ}\\pi r^2 - \\frac{1}{2}r^2\\sin\\theta',
        note: 'For $\\theta = 60^\\circ$, triangle area is $\\frac{\\sqrt{3}}{4}r^2$. For $90^\\circ$, it is $\\frac{1}{2}r^2$. For $120^\\circ$, it is $\\frac{\\sqrt{3}}{4}r^2$ too!',
      },
      {
        label: 'Clock Minute & Hour Hands',
        tex: '\\text{Minute hand: } 6^\\circ/\\text{min}, \\quad \\text{Hour hand: } 0.5^\\circ/\\text{min}',
        note: 'In $t$ minutes, minute hand sweeps $6t$ degrees.',
      },
    ],
    notes: [
      'Use $\\pi = \\frac{22}{7}$ if the radius is a multiple of $7$, or strictly follow whatever value the question specifies (e.g. $\\pi = 3.14$).',
      'For $\\theta = 120^\\circ$ segment, split the isosceles triangle with an altitude to get two $30^\\circ$-$60^\\circ$-$90^\\circ$ triangles; area equals $\\frac{\\sqrt{3}}{4}r^2$.',
      'Area of major segment = Area of circle $-$ Area of minor segment.',
    ],
    traps: [
      'Calculating perimeter of a sector or semicircle and forgetting to add $2r$ (the straight boundary edges).',
      'Substituting $\\pi = 22/7$ when the prompt explicitly states "Use $\\pi = 3.14$ and $\\sqrt{3} = 1.73$" — minor rounding discrepancies can lose marks.',
    ],
  },
  {
    id: 'surface-areas-volumes',
    number: 12,
    ncertLabel: 'Ch 12 (NCERT)',
    unitId: 'mensuration',
    title: 'Surface Areas & Volumes',
    shortDesc: 'Combined solids — cylinders, cones, spheres, hemispheres, and hollowed-out cavities.',
    weightageTag: 'Unit VI (10 marks total)',
    priority: 'Very High',
    estimatedMins: 35,
    formulas: [
      {
        label: 'Cylinder (r, h)',
        tex: '\\text{CSA} = 2\\pi rh, \\quad \\text{TSA} = 2\\pi r(h+r), \\quad V = \\pi r^2 h',
        note: 'Open cylinder adds only one base circle $\\pi r^2$.',
      },
      {
        label: 'Cone (r, h, l)',
        tex: 'l = \\sqrt{r^2 + h^2}, \\; \\text{CSA} = \\pi rl, \\; \\text{TSA} = \\pi r(l+r), \\; V = \\frac{1}{3}\\pi r^2 h',
        note: 'Always compute slant height $l$ before finding CSA!',
      },
      {
        label: 'Sphere (r)',
        tex: '\\text{SA} = 4\\pi r^2, \\quad V = \\frac{4}{3}\\pi r^3',
        note: 'No distinction between CSA and TSA.',
      },
      {
        label: 'Hemisphere (r)',
        tex: '\\text{CSA} = 2\\pi r^2, \\quad \\text{TSA} = 3\\pi r^2, \\quad V = \\frac{2}{3}\\pi r^3',
        note: 'Notice TSA includes the flat circular base $\\pi r^2$.',
      },
    ],
    notes: [
      'When two solids are JOINED (e.g. cone on hemisphere), volumes ADD, but surface area only counts EXPOSED faces (do NOT add the hidden circular base!).',
      'When a cavity is SCOOPED OUT (e.g. conical cavity cut from a cylinder), volume SUBTRACTS, while surface area ADDS the inner curved surface.',
      'Keep $\\pi$ symbolic until the very last line — factoring $\\pi r$ cuts arithmetic mistakes in half!',
      'Always convert mismatched units (cm vs m, mm vs cm) before plugging values into formulas.',
    ],
    traps: [
      'Subtracting the curved surface area when a hemisphere is scooped out of a cube! You subtract the flat circle $\\pi r^2$ and ADD the hollow bowl $2\\pi r^2$, giving net $+\\pi r^2$.',
      'Using diameter instead of radius, or vertical height $h$ instead of slant height $l$ in $\\pi rl$.',
    ],
  },
  {
    id: 'statistics',
    number: 13,
    ncertLabel: 'Ch 13 (NCERT)',
    unitId: 'stats-prob',
    title: 'Statistics',
    shortDesc: 'Grouped mean (direct, assumed mean, step-deviation), mode, median, and empirical relation.',
    weightageTag: 'Unit VII (11 marks total)',
    priority: 'Very High',
    estimatedMins: 35,
    formulas: [
      {
        label: 'Mean (Direct / Assumed Mean)',
        tex: '\\bar{x} = \\frac{\\sum f_i x_i}{\\sum f_i} = a + \\frac{\\sum f_i d_i}{\\sum f_i}',
        note: 'Where class mark $x_i = \\frac{\\text{UL}+\\text{LL}}{2}$ and $d_i = x_i - a$.',
      },
      {
        label: 'Mode of Grouped Data',
        tex: '\\text{Mode} = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) \\times h',
        note: 'Modal class has highest frequency $f_1$; $f_0$ precedes it, $f_2$ follows it.',
      },
      {
        label: 'Median of Grouped Data',
        tex: '\\text{Median} = l + \\left(\\frac{\\frac{N}{2} - cf}{f}\\right) \\times h',
        note: '$cf$ is cumulative frequency of the class BEFORE the median class.',
      },
      {
        label: 'Empirical Relationship',
        tex: '3\\,\\text{Median} = \\text{Mode} + 2\\,\\text{Mean}',
        note: 'Guaranteed 1-mark MCQ favorite — memorize the coefficients 3, 1, 2!',
      },
    ],
    notes: [
      'Always convert inclusive (discontinuous) class intervals like $118\\text{–}126, 127\\text{–}135$ into exclusive (continuous) intervals $117.5\\text{–}126.5, 126.5\\text{–}135.5$ before finding Mode or Median.',
      'For "less than" or "below" distributions, the given frequencies are ALREADY cumulative frequencies ($cf$); subtract consecutive values to recover ordinary frequencies $f_i$.',
      'Missing frequency problems (finding $x$ and $y$ from Median and Total $N$): pick the median class using the GIVEN median value, NOT from $N/2$!',
      'Sanity check: Mean, Mode, and Median must lie inside the data range (and Mode/Median MUST lie inside their chosen class interval!).',
    ],
    traps: [
      'Using the cumulative frequency of the median class itself instead of the preceding class in the median formula.',
      'Forgetting that step-deviation requires multiplying back by class size $h$: $\\bar{x} = a + h\\frac{\\sum f_i u_i}{\\sum f_i}$.',
    ],
  },
  {
    id: 'probability',
    number: 14,
    ncertLabel: 'Ch 14 (NCERT)',
    unitId: 'stats-prob',
    title: 'Probability',
    shortDesc: 'Classical probability, complementary events, coins, two dice, playing cards, and calendar traps.',
    weightageTag: 'Unit VII (11 marks total)',
    priority: 'High Yield',
    estimatedMins: 20,
    formulas: [
      {
        label: 'Classical Probability',
        tex: 'P(E) = \\frac{\\text{Number of favourable outcomes}}{\\text{Total possible outcomes}}',
        note: 'Always satisfies $0 \\le P(E) \\le 1$.',
      },
      {
        label: 'Complementary Event',
        tex: 'P(E) + P(\\bar{E}) = 1 \\implies P(\\text{not } E) = 1 - P(E)',
        note: 'Fastest way to handle "at least one" events.',
      },
      {
        label: 'Standard Sample Space Sizes',
        tex: '\\text{2 coins: } 4, \\quad \\text{3 coins: } 8, \\quad \\text{2 dice: } 36, \\quad \\text{Deck: } 52',
        note: 'Deck: 26 red (13♥, 13♦), 26 black (13♠, 13♣), 12 face cards (J, Q, K).',
      },
    ],
    notes: [
      'An Ace is NOT a face card! Face cards are strictly King, Queen, and Jack ($3 \\times 4 = 12$ total).',
      'Leap year has $366$ days $= 52$ weeks $+ 2$ extra days $\\implies P(53\\text{ Sundays}) = \\frac{2}{7}$. Non-leap year has $365$ days $= 52$ weeks $+ 1$ extra day $\\implies P(53\\text{ Sundays}) = \\frac{1}{7}$.',
      'Impossible event has $P(E) = 0$; sure (certain) event has $P(E) = 1$.',
      'For two dice sums, memorize the symmetric counts from sum 2 to 12: `1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1`.',
    ],
    traps: [
      'Counting Aces as face cards (gives $16/52$ instead of $12/52$).',
      'Writing a probability greater than $1$ or negative, or forgetting to reduce fractions like $6/36$ to $1/6$.',
    ],
  },
];

export function getUnitById(unitId) {
  return CBSE_UNITS.find((u) => u.id === unitId);
}

export function getChapterById(chapterId) {
  return CHAPTERS.find((c) => c.id === chapterId);
}
