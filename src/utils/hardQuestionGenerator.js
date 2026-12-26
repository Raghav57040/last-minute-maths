import {
  fracTex,
  gcd,
  lcm,
  pick,
  polyQuadTex,
  randInt,
  simplifyFraction,
} from './mathFormat.js';

let qCounter = 1;

function makeId(prefix) {
  qCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${qCounter}`;
}

// 1. Real Numbers
function genRealNumbers(difficulty) {
  if (difficulty === 'HOTS') {
    const d1 = pick([12, 15, 18, 20, 24, 28, 30]);
    const d2 = pick([18, 24, 30, 32, 36, 40].filter((x) => x !== d1));
    const d3 = pick([20, 27, 36, 45, 48].filter((x) => x !== d1 && x !== d2));
    const L = lcm(lcm(d1, d2), d3);
    const rem = randInt(3, Math.min(d1, d2, d3) - 2);
    const ans = L + rem;

    return {
      id: makeId('rn'),
      chapterId: 'real-numbers',
      chapterLabel: 'Real Numbers',
      difficulty,
      marks: '3 Marks',
      title: 'Smallest Number Leaving a Fixed Remainder',
      prompt: `Find the smallest positive integer which, when divided by $${d1}$, $${d2}$, and $${d3}$, leaves a remainder of $${rem}$ in each case.`,
      hint: `Find $\\text{LCM}(${d1}, ${d2}, ${d3})$ first — the required number is $\\text{LCM} + ${rem}$.`,
      answerTex: `${ans}`,
      answerPlain: String(ans),
      steps: [
        `The smallest number divisible exactly by $${d1}$, $${d2}$, and $${d3}$ is $\\text{LCM}(${d1}, ${d2}, ${d3})$.`,
        `Computing step-by-step: $\\text{LCM}(${d1}, ${d2}) = ${lcm(d1, d2)}$, and $\\text{LCM}(${lcm(d1, d2)}, ${d3}) = ${L}$.`,
        `To leave a remainder of $${rem}$ in every case, add $${rem}$ to the LCM: $${L} + ${rem} = ${ans}$.`,
        `Verify: $${ans} \\equiv ${rem} \\pmod{${d1}},\\; ${rem} \\pmod{${d2}},\\; ${rem} \\pmod{${d3}}$.`,
      ],
    };
  }

  // Standard / Tough: HCF + LCM word relation
  const h = pick([4, 6, 8, 9, 12, 15]);
  const m1 = pick([2, 3, 5, 7]);
  const m2 = pick([3, 4, 5, 7, 8].filter((x) => gcd(x, m1) === 1));
  const a = h * m1;
  const b = h * m2;
  const L = lcm(a, b);
  return {
    id: makeId('rn'),
    chapterId: 'real-numbers',
    chapterLabel: 'Real Numbers',
    difficulty,
    marks: difficulty === 'Tough' ? '3 Marks' : '2 Marks',
    title: 'Reverse HCF–LCM Product Problem',
    prompt: `Two positive integers are in the ratio $${m1} : ${m2}$. If their $\\text{HCF}$ is $${h}$, find their $\\text{LCM}$ and the larger of the two numbers.`,
    hint: `Write the two numbers as $${m1} \\times \\text{HCF}$ and $${m2} \\times \\text{HCF}$, then use $\\text{HCF} \\times \\text{LCM} = a \\times b$.`,
    answerTex: `\\text{LCM} = ${L},\\; \\text{larger} = ${Math.max(a, b)}`,
    answerPlain: String(L),
    steps: [
      `Since the ratio is $${m1} : ${m2}$ (coprime) and $\\text{HCF} = ${h}$, the two numbers are $a = ${m1} \\times ${h} = ${a}$ and $b = ${m2} \\times ${h} = ${b}$.`,
      `Apply $\\text{HCF}(a,b) \\times \\text{LCM}(a,b) = a \\times b$: $${h} \\times \\text{LCM} = ${a} \\times ${b} = ${a * b}$.`,
      `Therefore $\\text{LCM} = \\frac{${a * b}}{${h}} = ${L}$.`,
      `The larger of the two numbers is $${Math.max(a, b)}$.`,
    ],
  };
}

// 2. Polynomials
function genPolynomials(difficulty) {
  const a = pick([1, 2, 3]);
  const p = randInt(-4, 5) || 2;
  const q = randInt(-4, 5) || -3;
  // Form ax^2 + bx + c where b = -a(p+q), c = a*p*q so zeroes are nice!
  const b = -a * (p + q);
  const c = a * p * q;
  if (c === 0 || b === 0) return genPolynomials(difficulty);

  const S = p + q;
  const P = p * q;

  if (difficulty === 'HOTS') {
    const val = S * S * S - 3 * P * S;
    return {
      id: makeId('po'),
      chapterId: 'polynomials',
      chapterLabel: 'Polynomials',
      difficulty,
      marks: '3 Marks',
      title: 'Cubic Symmetric Identity of Zeroes',
      prompt: `If $\\alpha$ and $\\beta$ are the zeroes of the polynomial $p(x) = ${polyQuadTex(a, b, c)}$, find the value of $\\alpha^3 + \\beta^3$ without solving for $\\alpha$ and $\\beta$ directly.`,
      hint: `Rewrite $\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)$.`,
      answerTex: `${val}`,
      answerPlain: String(val),
      steps: [
        `Compare with $ax^2 + bx + c$: $a = ${a},\\; b = ${b},\\; c = ${c}$.`,
        `By Vieta's relations: $\\alpha + \\beta = -\\frac{b}{a} = ${S}$ and $\\alpha\\beta = \\frac{c}{a} = ${P}$.`,
        `Use the identity $\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta)$.`,
        `Substitute: $(${S})^3 - 3(${P})(${S}) = ${S ** 3} - (${3 * P * S}) = ${val}$.`,
      ],
    };
  }

  if (difficulty === 'Tough') {
    const sq = S * S - 2 * P;
    const simp = simplifyFraction(sq, P);
    const ansTex = fracTex(simp.num, simp.den);
    return {
      id: makeId('po'),
      chapterId: 'polynomials',
      chapterLabel: 'Polynomials',
      difficulty,
      marks: '3 Marks',
      title: 'Reciprocal Squares of Zeroes',
      prompt: `If $\\alpha$ and $\\beta$ are the zeroes of $p(x) = ${polyQuadTex(a, b, c)}$, evaluate $\\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha}$.`,
      hint: `Combine over common denominator $\\alpha\\beta$ to get $\\frac{(\\alpha+\\beta)^2 - 2\\alpha\\beta}{\\alpha\\beta}$.`,
      answerTex: ansTex,
      answerPlain: simp.den === 1 ? `${simp.num}` : `${simp.num}/${simp.den}`,
      steps: [
        `From $p(x) = ${polyQuadTex(a, b, c)}$: $\\alpha + \\beta = ${S}$ and $\\alpha\\beta = ${P}$.`,
        `Simplify the target expression: $\\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha} = \\frac{\\alpha^2 + \\beta^2}{\\alpha\\beta} = \\frac{(\\alpha + \\beta)^2 - 2\\alpha\\beta}{\\alpha\\beta}$.`,
        `Compute numerator: $(${S})^2 - 2(${P}) = ${S * S} - (${2 * P}) = ${sq}$.`,
        `Divide by $\\alpha\\beta = ${P}$: $\\frac{${sq}}{${P}} = ${ansTex}$.`,
      ],
    };
  }

  const val = S * S - 2 * P;
  return {
    id: makeId('po'),
    chapterId: 'polynomials',
    chapterLabel: 'Polynomials',
    difficulty,
    marks: '2 Marks',
    title: 'Sum of Squares of Zeroes',
    prompt: `If $\\alpha$ and $\\beta$ are the zeroes of $p(x) = ${polyQuadTex(a, b, c)}$, find the value of $\\alpha^2 + \\beta^2$.`,
    hint: `Use $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$.`,
    answerTex: `${val}`,
    answerPlain: String(val),
    steps: [
      `Sum of zeroes: $\\alpha + \\beta = -\\frac{${b}}{${a}} = ${S}$.`,
      `Product of zeroes: $\\alpha\\beta = \\frac{${c}}{${a}} = ${P}$.`,
      `Substitute into $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$:`,
      `$(${S})^2 - 2(${P}) = ${S * S} - (${2 * P}) = ${val}$.`,
    ],
  };
}

// 3. Pair of Linear Equations
function genLinearEquations(difficulty) {
  if (difficulty === 'HOTS') {
    // Boat upstream / downstream guaranteed integer solution
    const u = pick([6, 8, 9, 10, 12]);
    const v = pick([2, 3, 4].filter((x) => x < u - 2));
    const downSpeed = u + v;
    const upSpeed = u - v;
    const t1Down = randInt(1, 3);
    const t1Up = randInt(1, 3);
    const d1Down = downSpeed * t1Down;
    const d1Up = upSpeed * t1Up;
    const t1 = t1Down + t1Up;

    const t2Down = randInt(2, 4);
    const t2Up = randInt(2, 4);
    const d2Down = downSpeed * t2Down;
    const d2Up = upSpeed * t2Up;
    const t2 = t2Down + t2Up;
    if (d1Down === d2Down && d1Up === d2Up) return genLinearEquations(difficulty);

    return {
      id: makeId('le'),
      chapterId: 'linear-equations',
      chapterLabel: 'Pair of Linear Equations',
      difficulty,
      marks: '5 Marks',
      title: 'Upstream–Downstream Speed System',
      prompt: `A motorboat goes $${d1Up}\\text{ km}$ upstream and $${d1Down}\\text{ km}$ downstream in $${t1}$ hours. It can go $${d2Up}\\text{ km}$ upstream and $${d2Down}\\text{ km}$ downstream in $${t2}$ hours. Find the speed of the boat in still water and the speed of the stream.`,
      hint: `Let boat speed $= u\\text{ km/h}$ and stream speed $= v\\text{ km/h}$. Substitute $p = \\frac{1}{u-v}$ and $q = \\frac{1}{u+v}$.`,
      answerTex: `u = ${u}\\text{ km/h},\\; v = ${v}\\text{ km/h}`,
      answerPlain: `${u}`,
      steps: [
        `Upstream speed $= (u - v)\\text{ km/h}$, downstream speed $= (u + v)\\text{ km/h}$.`,
        `Form the system: $\\frac{${d1Up}}{u-v} + \\frac{${d1Down}}{u+v} = ${t1}$ and $\\frac{${d2Up}}{u-v} + \\frac{${d2Down}}{u+v} = ${t2}$.`,
        `Put $p = \\frac{1}{u-v}$ and $q = \\frac{1}{u+v}$ and solve by elimination to get $p = \\frac{1}{${upSpeed}}$ and $q = \\frac{1}{${downSpeed}}$.`,
        `Thus $u - v = ${upSpeed}$ and $u + v = ${downSpeed}$.`,
        `Adding gives $2u = ${2 * u} \\implies u = ${u}\\text{ km/h}$; subtracting gives $2v = ${2 * v} \\implies v = ${v}\\text{ km/h}$.`,
      ],
    };
  }

  // Parameter k for NO solution (classic trap where k^2 = m^2 yields 2 roots)
  const root = pick([2, 3, 4, 5, 6]);
  const coeffA = 1;
  const coeffC = root * root;
  const c1 = -(root - 1);
  const c2 = -root;
  return {
    id: makeId('le'),
    chapterId: 'linear-equations',
    chapterLabel: 'Pair of Linear Equations',
    difficulty,
    marks: difficulty === 'Tough' ? '3 Marks' : '2 Marks',
    title: 'Parameter k for No Solution (Trap Check)',
    prompt: `Find the value(s) of $k$ for which the pair of linear equations $kx + ${coeffA}y = ${-c1}$ and $${coeffC}x + ky = ${-c2}$ has **no solution** (parallel lines).`,
    hint: `Set $\\frac{k}{${coeffC}} = \\frac{1}{k}$ to get two candidate values of $k$, then check $\\frac{1}{k} \\neq \\frac{c_1}{c_2}$!`,
    answerTex: `k = \\pm ${root}`,
    answerPlain: `${root}`,
    steps: [
      `For parallel lines (no solution): $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$.`,
      `Here $\\frac{k}{${coeffC}} = \\frac{1}{k} \\implies k^2 = ${coeffC} \\implies k = ${root}$ or $k = -${root}$.`,
      `Check $k = ${root}$: $\\frac{b_1}{b_2} = \\frac{1}{${root}}$ while $\\frac{c_1}{c_2} = \\frac{${-c1}}{${-c2}} = \\frac{${root - 1}}{${root}} \\neq \\frac{1}{${root}}$ — valid!`,
      `Check $k = -${root}$: $\\frac{b_1}{b_2} = -\\frac{1}{${root}} \\neq \\frac{${root - 1}}{${root}}$ — also valid! Both $k = \\pm ${root}$ give no solution.`,
    ],
  };
}

// 4. Quadratic Equations
function genQuadraticEquations(difficulty) {
  if (difficulty === 'HOTS') {
    // Classic train speed problem with exact integer speed!
    const v = pick([30, 40, 45, 50, 60]);
    const dv = pick([5, 10, 15].filter((x) => x < v));
    const dt = 1; // 1 hour difference
    const d = v * (v + dv) * dt / dv; // exact integer distance!
    if (!Number.isInteger(d) || d > 720) return genQuadraticEquations(difficulty);
    const fastT = d / (v + dv);
    const slowT = d / v;

    return {
      id: makeId('qe'),
      chapterId: 'quadratic-equations',
      chapterLabel: 'Quadratic Equations',
      difficulty,
      marks: '5 Marks',
      title: 'Train Speed & Time-Delay Word Problem',
      prompt: `A train travels a distance of $${d}\\text{ km}$ at a uniform speed. If the speed had been $${dv}\\text{ km/h}$ more, it would have taken $1$ hour less for the same journey. Find the original speed of the train.`,
      hint: `Set up $\\frac{${d}}{x} - \\frac{${d}}{x + ${dv}} = 1$, clear fractions, and solve the quadratic for $x > 0$.`,
      answerTex: `${v}\\text{ km/h}`,
      answerPlain: String(v),
      steps: [
        `Let the original speed be $x\\text{ km/h}$. Time taken $= \\frac{${d}}{x}$ hrs; faster time $= \\frac{${d}}{x + ${dv}}$ hrs.`,
        `By the condition: $\\frac{${d}}{x} - \\frac{${d}}{x + ${dv}} = 1$.`,
        `Multiply by $x(x + ${dv})$: $${d}(x + ${dv}) - ${d}x = x(x + ${dv}) \\implies x^2 + ${dv}x - ${d * dv} = 0$.`,
        `Factoring: $(x - ${v})(x + ${v + dv}) = 0 \\implies x = ${v}$ or $x = -${v + dv}$.`,
        `Reject the negative speed. Hence the original speed is $${v}\\text{ km/h}$ (check: $${slowT}\\text{ h} - ${fastT}\\text{ h} = 1\\text{ h}$).`,
      ],
    };
  }

  // Equal roots parameter k: (k)x^2 + bx + c = 0
  const m = pick([2, 3, 4, 5, 6]);
  const aCoeff = 1;
  // Want (2*m)^2 - 4*k*c = 0 => k = m^2 / c (pick c dividing m^2)
  const validC = [1, 2, 3, 4, 9].filter((x) => (m * m) % x === 0);
  const c = pick(validC);
  const kAns = (m * m) / c;
  const b = 2 * m;
  return {
    id: makeId('qe'),
    chapterId: 'quadratic-equations',
    chapterLabel: 'Quadratic Equations',
    difficulty,
    marks: difficulty === 'Tough' ? '3 Marks' : '2 Marks',
    title: 'Condition for Real and Equal Roots',
    prompt: `Find the value of $k$ for which the quadratic equation $${aCoeff === 1 ? 'k' : kAns}x^2 - ${b}x + ${c} = 0$ has real and equal roots. Also find the repeated root.`,
    hint: `Set discriminant $D = b^2 - 4ac = 0$, then compute $x = -b/(2a)$.`,
    answerTex: `k = ${kAns},\\; x = ${fracTex(b, 2 * kAns)}`,
    answerPlain: String(kAns),
    steps: [
      `Here $a = k$, $b = -${b}$, $c = ${c}$ (with $k \\neq 0$).`,
      `For real and equal roots: $D = b^2 - 4ac = 0$.`,
      `$(-${b})^2 - 4(k)(${c}) = 0 \\implies ${b * b} - ${4 * c}k = 0 \\implies k = ${kAns}$.`,
      `The repeated equal root is $x = \\frac{-b}{2a} = \\frac{${b}}{${2 * kAns}} = ${fracTex(b, 2 * kAns)}$.`,
    ],
  };
}

// 5. Arithmetic Progressions
function genAP(difficulty) {
  if (difficulty === 'HOTS') {
    // Classic ratio of sums to ratio of m-th terms!
    const p1 = randInt(2, 5);
    const q1 = randInt(1, 9);
    const p2 = randInt(2, 6);
    const q2 = randInt(1, 9);
    if (p1 === p2 && q1 === q2) return genAP(difficulty);
    const m = randInt(6, 14);
    const nSub = 2 * m - 1;
    const num = p1 * nSub + q1;
    const den = p2 * nSub + q2;
    const simp = simplifyFraction(num, den);
    const ansTex = fracTex(simp.num, simp.den);

    return {
      id: makeId('ap'),
      chapterId: 'arithmetic-progressions',
      chapterLabel: 'Arithmetic Progressions',
      difficulty,
      marks: '4 Marks',
      title: 'Ratio of Sums to Ratio of m-th Terms',
      prompt: `The ratio of the sums of the first $n$ terms of two APs is $(${p1}n + ${q1}) : (${p2}n + ${q2})$. Find the ratio of their $${m}$-th terms.`,
      hint: `Compare $\\frac{S_n}{S'_n} = \\frac{a + \\frac{n-1}{2}d}{a' + \\frac{n-1}{2}d'}$ with $\\frac{a + (${m-1})d}{a' + (${m-1})d'}$ by substituting $n = 2(${m}) - 1 = ${nSub}$.`,
      answerTex: `${simp.num} : ${simp.den}`,
      answerPlain: `${simp.num}:${simp.den}`,
      steps: [
        `We know $\\frac{S_n}{S'_n} = \\frac{\\frac{n}{2}[2a + (n-1)d]}{\\frac{n}{2}[2a' + (n-1)d']} = \\frac{a + \\frac{n-1}{2}d}{a' + \\frac{n-1}{2}d'}$.`,
        `To match the ratio of the $${m}$-th terms $\\frac{a + ${m - 1}d}{a' + ${m - 1}d'}$, set $\\frac{n-1}{2} = ${m - 1} \\implies n = ${nSub}$.`,
        `Substitute $n = ${nSub}$ into the given ratio: $\\frac{${p1}(${nSub}) + ${q1}}{${p2}(${nSub}) + ${q2}} = \\frac{${num}}{${den}}$.`,
        `Simplify: ${ansTex}, so the ratio is $${simp.num} : ${simp.den}$.`,
      ],
    };
  }

  // Given Sn = An^2 + Bn, find n-th term and specific term
  const A = randInt(2, 5);
  const B = randInt(-3, 7);
  const m = randInt(12, 22);
  const a1 = A + B;
  const d = 2 * A;
  const am = a1 + (m - 1) * d;
  return {
    id: makeId('ap'),
    chapterId: 'arithmetic-progressions',
    chapterLabel: 'Arithmetic Progressions',
    difficulty,
    marks: difficulty === 'Tough' ? '3 Marks' : '2 Marks',
    title: 'Recovering Terms from Sum Formula Sₙ',
    prompt: `If the sum of the first $n$ terms of an AP is given by $S_n = ${A}n^2 ${B >= 0 ? '+' : '-'} ${Math.abs(B)}n$, find its common difference and its $${m}$-th term.`,
    hint: `Use $a_n = S_n - S_{n-1}$, or find $a_1 = S_1$ and $a_2 = S_2 - S_1$.`,
    answerTex: `d = ${d},\\; a_{${m}} = ${am}`,
    answerPlain: String(am),
    steps: [
      `Put $n = 1$: $a_1 = S_1 = ${A}(1)^2 ${B >= 0 ? '+' : '-'} ${Math.abs(B)}(1) = ${a1}$.`,
      `Put $n = 2$: $S_2 = ${A}(4) ${B >= 0 ? '+' : '-'} ${Math.abs(2 * B)} = ${4 * A + 2 * B}$. Thus $a_2 = S_2 - S_1 = ${a1 + d}$.`,
      `Common difference $d = a_2 - a_1 = ${d}$ (shortcut: twice the coefficient of $n^2$).`,
      `Now $a_{${m}} = a_1 + ${m - 1}d = ${a1} + ${m - 1}(${d}) = ${am}$.`,
    ],
  };
}

// 6. Coordinate Geometry
function genCoordinateGeometry(difficulty) {
  // Section formula ratio cut by x-axis with guaranteed clean integer ratio!
  const kNum = randInt(1, 4);
  const kDen = randInt(1, 4);
  const x1 = randInt(-6, 4);
  const x2 = randInt(-4, 8);
  const y1 = -kNum * pick([1, 2, 3]);
  const y2 = kDen * (Math.abs(y1) / kNum);
  const simp = simplifyFraction(kNum, kDen);
  const px = fracTex(kNum * x2 + kDen * x1, kNum + kDen);

  return {
    id: makeId('cg'),
    chapterId: 'coordinate-geometry',
    chapterLabel: 'Coordinate Geometry',
    difficulty,
    marks: difficulty === 'HOTS' ? '4 Marks' : '3 Marks',
    title: 'Ratio in Which x-Axis Divides a Segment',
    prompt: `Find the ratio in which the $x$-axis divides the line segment joining $A(${x1}, ${y1})$ and $B(${x2}, ${y2})$. Also find the exact coordinates of the point of division.`,
    hint: `Assume the ratio is $k : 1$ and the point on the $x$-axis is $(x, 0)$. Set the $y$-coordinate formula equal to $0$.`,
    answerTex: `${simp.num} : ${simp.den},\\; P\\!\\left(${px},\\; 0\\right)`,
    answerPlain: `${simp.num}:${simp.den}`,
    steps: [
      `Let the $x$-axis divide $AB$ in the ratio $k : 1$ at point $P(x, 0)$.`,
      `By section formula for $y$: $0 = \\frac{k(${y2}) + 1(${y1})}{k + 1}$.`,
      `Solving: $${y2}k + (${y1}) = 0 \\implies k = \\frac{${-y1}}{${y2}} = ${fracTex(simp.num, simp.den)}$. Hence ratio $= ${simp.num} : ${simp.den}$.`,
      `Now compute $x$-coordinate: $x = \\frac{${simp.num}(${x2}) + ${simp.den}(${x1})}{${simp.num} + ${simp.den}} = ${px}$.`,
      `Point of division is $P\\!\\left(${px},\\; 0\\right)$.`,
    ],
  };
}

// 7. Triangles
function genTriangles(difficulty) {
  const presets = [
    { ad: 'x', db: 'x - 2', ae: 'x + 2', ec: 'x - 1', ans: 4, adV: 4, dbV: 2, aeV: 6, ecV: 3 },
    { ad: 'x + 1', db: 'x - 1', ae: 'x + 4', ec: 'x + 1', ans: 5, adV: 6, dbV: 4, aeV: 9, ecV: 6 },
    { ad: '2x', db: 'x + 3', ae: '2x + 1', ec: 'x + 4', ans: 3, adV: 6, dbV: 6, aeV: 7, ecV: 7 },
    { ad: 'x + 2', db: '3x + 4', ae: 'x', ec: '3x + 1', ans: 2, adV: 4, dbV: 10, aeV: 2, ecV: 7 },
    { ad: '4x - 3', db: '3x - 1', ae: '8x - 7', ec: '5x - 3', ans: 1, adV: 1, dbV: 2, aeV: 1, ecV: 2 },
  ];
  const chosen = pick(presets);
  if (difficulty === 'Standard' && chosen.ans === 1) {
    return genTriangles('Tough');
  }
  const ans = chosen.ans;
  const check = `\\frac{${chosen.adV}}{${chosen.dbV}} = \\frac{${chosen.aeV}}{${chosen.ecV}}`;

  return {
    id: makeId('tr'),
    chapterId: 'triangles',
    chapterLabel: 'Triangles',
    difficulty,
    marks: difficulty === 'HOTS' ? '4 Marks' : '3 Marks',
    title: 'Algebraic Application of BPT (Thales)',
    prompt: `In $\\triangle ABC$, points $D$ and $E$ lie on sides $AB$ and $AC$ respectively such that $DE \\parallel BC$. If $AD = ${chosen.ad}$, $DB = ${chosen.db}$, $AE = ${chosen.ae}$, and $EC = ${chosen.ec}$, find the value of $x$ and the total length of $AB$.`,
    hint: `By BPT, $\\frac{AD}{DB} = \\frac{AE}{EC}$. Cross-multiply carefully — the $x^2$ terms will cancel cleanly (or factor)!`,
    answerTex: `x = ${ans},\\; AB = ${chosen.adV + chosen.dbV}`,
    answerPlain: String(ans),
    steps: [
      `Since $DE \\parallel BC$, by Basic Proportionality Theorem: $\\frac{AD}{DB} = \\frac{AE}{EC}$.`,
      `Substitute the expressions: $\\frac{${chosen.ad}}{${chosen.db}} = \\frac{${chosen.ae}}{${chosen.ec}}$.`,
      `Cross-multiply: $(${chosen.ad})(${chosen.ec}) = (${chosen.ae})(${chosen.db})$.`,
      `Solving the resulting equation yields $x = ${ans}$ (all segment lengths remain positive).`,
      `Verify: ${check}. Total side $AB = AD + DB = ${chosen.adV} + ${chosen.dbV} = ${chosen.adV + chosen.dbV}$ units.`,
    ],
  };
}

// 8. Circles
function genCircles(difficulty) {
  const triples = [
    [3, 4, 5],
    [5, 12, 13],
    [6, 8, 10],
    [7, 24, 25],
    [8, 15, 17],
    [9, 12, 15],
  ];
  if (difficulty === 'HOTS') {
    // Classic tangent + chord length problem (NCERT Ex 10.2 style!)
    // Chord PQ of length 2*a, radius r = 5 or 10 or 13, find tangent TP
    const [r, a, b] = pick([
      [5, 4, 3],
      [10, 8, 6],
      [13, 12, 5],
      [15, 12, 9],
    ]);
    // TP = (a * r) / b
    const tp = simplifyFraction(a * r, b);
    const tpTex = fracTex(tp.num, tp.den);
    return {
      id: makeId('ci'),
      chapterId: 'circles',
      chapterLabel: 'Circles',
      difficulty,
      marks: '4 Marks',
      title: 'Chord & External Tangents Length (Classic HOTS)',
      prompt: `$PQ$ is a chord of length $${2 * a}\\text{ cm}$ of a circle of radius $${r}\\text{ cm}$. The tangents at $P$ and $Q$ intersect at an external point $T$. Find the length $TP$.`,
      hint: `Join $OT$ intersecting chord $PQ$ perpendicularly at midpoint $R$. Find $OR$ by Pythagoras, then use $\\triangle TRP \\sim \\triangle PRO$.`,
      answerTex: `${tpTex}\\text{ cm}`,
      answerPlain: tp.den === 1 ? `${tp.num}` : `${tp.num}/${tp.den}`,
      steps: [
        `The line $OT$ bisects chord $PQ$ at right angles at $R$, so $PR = RQ = ${a}\\text{ cm}$.`,
        `In right $\\triangle ORP$: $OR = \\sqrt{OP^2 - PR^2} = \\sqrt{${r}^2 - ${a}^2} = ${b}\\text{ cm}$.`,
        `By AA similarity, $\\triangle TRP \\sim \\triangle PRO$ (both right-angled and sharing angle complements at $P$).`,
        `Thus $\\frac{TP}{PO} = \\frac{RP}{RO} \\implies \\frac{TP}{${r}} = \\frac{${a}}{${b}} \\implies TP = ${tpTex}\\text{ cm}$.`,
      ],
    };
  }

  const [r, t, d] = pick(triples);
  const angle = pick([50, 60, 70, 80, 100]);
  const aob = 180 - angle;
  return {
    id: makeId('ci'),
    chapterId: 'circles',
    chapterLabel: 'Circles',
    difficulty,
    marks: '3 Marks',
    title: 'Tangent Length & Centre Angle',
    prompt: `Two tangents $PA$ and $PB$ are drawn from an external point $P$ to a circle with centre $O$ and radius $${r}\\text{ cm}$. If $OP = ${d}\\text{ cm}$ and $\\angle APB = ${angle}^\\circ$, find the length of $PA$ and $\\angle POA$.`,
    hint: `Use $\\angle OAP = 90^\\circ$, Pythagoras in $\\triangle OAP$, and $\\angle APB + \\angle AOB = 180^\\circ$.`,
    answerTex: `PA = ${t}\\text{ cm},\\; \\angle POA = ${aob / 2}^\\circ`,
    answerPlain: `${t}`,
    steps: [
      `By Theorem 10.1, $\\angle OAP = 90^\\circ$.`,
      `By Pythagoras: $PA = \\sqrt{OP^2 - OA^2} = \\sqrt{${d}^2 - ${r}^2} = \\sqrt{${d * d - r * r}} = ${t}\\text{ cm}$.`,
      `In quadrilateral $OAPB$, $\\angle AOB = 180^\\circ - \\angle APB = 180^\\circ - ${angle}^\\circ = ${aob}^\\circ$.`,
      `Since $\\triangle OAP \\cong \\triangle OBP$, $\\angle POA = \\frac{${aob}^\\circ}{2} = ${aob / 2}^\\circ$.`,
    ],
  };
}

// 9. Introduction to Trigonometry
function genTrigonometry(difficulty) {
  if (difficulty === 'HOTS') {
    const p = pick([2, 3, 4, 5, 6]);
    // sec θ + tan θ = p => sec θ - tan θ = 1/p
    // sec θ = (p^2 + 1)/(2p), tan θ = (p^2 - 1)/(2p), sin θ = (p^2 - 1)/(p^2 + 1)
    const sinNum = p * p - 1;
    const sinDen = p * p + 1;
    const simp = simplifyFraction(sinNum, sinDen);
    const ansTex = fracTex(simp.num, simp.den);

    return {
      id: makeId('tg'),
      chapterId: 'trigonometry',
      chapterLabel: 'Introduction to Trigonometry',
      difficulty,
      marks: '3 Marks',
      title: 'Reciprocal Identity Trick (sec θ + tan θ)',
      prompt: `If $\\sec\\theta + \\tan\\theta = ${p}$ (for acute angle $\\theta$), find the exact value of $\\sin\\theta$.`,
      hint: `Use $\\sec^2\\theta - \\tan^2\\theta = 1 \\implies \\sec\\theta - \\tan\\theta = \\frac{1}{${p}}$. Add and subtract the two equations!`,
      answerTex: ansTex,
      answerPlain: `${simp.num}/${simp.den}`,
      steps: [
        `Given $\\sec\\theta + \\tan\\theta = ${p} \\quad \\text{(1)}$.`,
        `From $\\sec^2\\theta - \\tan^2\\theta = 1$: $(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1 \\implies \\sec\\theta - \\tan\\theta = \\frac{1}{${p}} \\quad \\text{(2)}$.`,
        `Adding (1) and (2): $2\\sec\\theta = ${p} + \\frac{1}{${p}} = \\frac{${p * p + 1}}{${p}} \\implies \\sec\\theta = \\frac{${p * p + 1}}{${2 * p}}$.`,
        `Subtracting (2) from (1): $2\\tan\\theta = \\frac{${p * p - 1}}{${p}} \\implies \\tan\\theta = \\frac{${p * p - 1}}{${2 * p}}$.`,
        `Therefore $\\sin\\theta = \\frac{\\tan\\theta}{\\sec\\theta} = \\frac{${p * p - 1}}{${p * p + 1}} = ${ansTex}$.`,
      ],
    };
  }

  // Find acute A, B from sin(A-B) and cos(A+B)
  const combos = [
    { A: 45, B: 15, sText: '\\frac{1}{2}', cText: '\\frac{1}{2}', diff: 30, sum: 60 },
    { A: 60, B: 30, sText: '\\frac{1}{2}', cText: '0', diff: 30, sum: 90 },
    { A: 45, B: 45, sText: '0', cText: '0', diff: 0, sum: 90 },
    { A: 37.5, B: 7.5 },
  ].filter((c) => Number.isInteger(c.B));
  const c = pick(combos);
  return {
    id: makeId('tg'),
    chapterId: 'trigonometry',
    chapterLabel: 'Introduction to Trigonometry',
    difficulty,
    marks: '3 Marks',
    title: 'Solving Acute Angles A and B',
    prompt: `If $\\sin(A - B) = ${c.sText}$ and $\\cos(A + B) = ${c.cText}$, where $0^\\circ < A + B \\le 90^\\circ$ and $A \\ge B$, find $A$ and $B$.`,
    hint: `Match each ratio to its standard acute angle ($0^\\circ, 30^\\circ, 45^\\circ, 60^\\circ, 90^\\circ$) to form two linear equations.`,
    answerTex: `A = ${c.A}^\\circ,\\; B = ${c.B}^\\circ`,
    answerPlain: `${c.A}`,
    steps: [
      `$\\sin(A - B) = ${c.sText} \\implies A - B = ${c.diff}^\\circ \\quad \\text{(1)}$.`,
      `$\\cos(A + B) = ${c.cText} \\implies A + B = ${c.sum}^\\circ \\quad \\text{(2)}$.`,
      `Adding (1) and (2): $2A = ${c.diff + c.sum}^\\circ \\implies A = ${c.A}^\\circ$.`,
      `Substituting back into (2): $B = ${c.sum}^\\circ - ${c.A}^\\circ = ${c.B}^\\circ$.`,
    ],
  };
}

// 10. Applications of Trigonometry
function genAppTrig(difficulty) {
  const k = pick([10, 15, 20, 25, 30, 40]);
  // Two-angle elevation problem: angles 30° and 60°!
  // Distance walked d = 2k, tower height h = k*sqrt(3)
  const d = 2 * k;
  return {
    id: makeId('at'),
    chapterId: 'applications-trigonometry',
    chapterLabel: 'Applications of Trigonometry',
    difficulty,
    marks: difficulty === 'HOTS' ? '5 Marks' : '4 Marks',
    title: 'Two-Point Elevation Toward a Tower',
    prompt: `The angle of elevation of the top of a vertical tower from a point $A$ on the level ground is $30^\\circ$. On walking $${d}\\text{ m}$ towards the foot of the tower to a point $B$, the angle of elevation increases to $60^\\circ$. Find the exact height of the tower and the remaining distance from $B$ to the tower.`,
    hint: `Let height $= h$ and remaining distance $= x$. Use $\\tan 60^\\circ = h/x$ and $\\tan 30^\\circ = h/(x + ${d})$.`,
    answerTex: `h = ${k}\\sqrt{3}\\text{ m},\\; x = ${k}\\text{ m}`,
    answerPlain: `${k}`,
    steps: [
      `In the closer right triangle: $\\tan 60^\\circ = \\frac{h}{x} \\implies h = x\\sqrt{3} \\quad \\text{(1)}$.`,
      `In the outer right triangle: $\\tan 30^\\circ = \\frac{h}{x + ${d}} \\implies \\frac{1}{\\sqrt{3}} = \\frac{h}{x + ${d}} \\implies h\\sqrt{3} = x + ${d} \\quad \\text{(2)}$.`,
      `Substitute (1) into (2): $(x\\sqrt{3})\\sqrt{3} = x + ${d} \\implies 3x = x + ${d} \\implies 2x = ${d} \\implies x = ${k}\\text{ m}$.`,
      `Therefore height $h = ${k}\\sqrt{3}\\text{ m}$ (approx. $${(k * 1.732).toFixed(1)}\\text{ m}$).`,
    ],
  };
}

// 11. Areas Related to Circles
function genAreasCircles(difficulty) {
  const r = pick([7, 14, 21]);
  const angle = pick([60, 90, 120]);
  const sectorNum = angle * 22 * r * r;
  const sectorDen = 360 * 7;
  const sector = sectorNum / sectorDen;

  if (angle === 90) {
    const tri = (r * r) / 2;
    const seg = sector - tri;
    return {
      id: makeId('ar'),
      chapterId: 'areas-related-to-circles',
      chapterLabel: 'Areas Related to Circles',
      difficulty,
      marks: '3 Marks',
      title: 'Area of Minor & Major Segment (90°)',
      prompt: `A chord of a circle of radius $${r}\\text{ cm}$ subtends a right angle ($90^\\circ$) at the centre. Find the area of the minor segment. (Use $\\pi = \\frac{22}{7}$.)`,
      hint: `Minor segment area $= \\text{Sector area} - \\text{Right triangle area} = \\frac{1}{4}\\pi r^2 - \\frac{1}{2}r^2$.`,
      answerTex: `${Number.isInteger(seg) ? seg : seg.toFixed(1)}\\text{ cm}^2`,
      answerPlain: String(seg),
      steps: [
        `Area of minor sector $= \\frac{90^\\circ}{360^\\circ} \\times \\frac{22}{7} \\times ${r} \\times ${r} = ${sector}\\text{ cm}^2$.`,
        `Area of right triangle $= \\frac{1}{2} \\times ${r} \\times ${r} = ${tri}\\text{ cm}^2$.`,
        `Area of minor segment $= ${sector} - ${tri} = ${seg}\\text{ cm}^2$.`,
      ],
    };
  }

  return {
    id: makeId('ar'),
    chapterId: 'areas-related-to-circles',
    chapterLabel: 'Areas Related to Circles',
    difficulty,
    marks: difficulty === 'HOTS' ? '4 Marks' : '3 Marks',
    title: `Exact Minor Segment Area (${angle}°)`,
    prompt: `A chord of a circle of radius $${r}\\text{ cm}$ subtends an angle of $${angle}^\\circ$ at the centre. Express the area of the minor segment using $\\pi = \\frac{22}{7}$ and $\\sqrt{3}$ in exact form.`,
    hint: `For both $60^\\circ$ and $120^\\circ$, the area of the central isosceles triangle is $\\frac{\\sqrt{3}}{4}r^2$!`,
    answerTex: `\\left(${fracTex(sectorNum, sectorDen)} - \\frac{${r * r}\\sqrt{3}}{4}\\right)\\text{ cm}^2`,
    answerPlain: `${(sector - (Math.sqrt(3) / 4) * r * r).toFixed(1)}`,
    steps: [
      `Sector area $= \\frac{${angle}^\\circ}{360^\\circ} \\times \\frac{22}{7} \\times ${r}^2 = ${fracTex(sectorNum, sectorDen)}\\text{ cm}^2$.`,
      `Triangle area $= \\frac{1}{2}r^2\\sin ${angle}^\\circ = \\frac{1}{2}(${r}^2)\\left(\\frac{\\sqrt{3}}{2}\\right) = \\frac{${r * r}\\sqrt{3}}{4}\\text{ cm}^2$.`,
      `Minor segment area $= \\left(${fracTex(sectorNum, sectorDen)} - \\frac{${r * r}\\sqrt{3}}{4}\\right)\\text{ cm}^2$.`,
    ],
  };
}

// 12. Surface Areas & Volumes
function genSAV(difficulty) {
  const triples = [
    [3, 4, 5],
    [6, 8, 10],
    [5, 12, 13],
    [7, 24, 25],
  ];
  const [r, h, l] = pick(triples);

  if (difficulty === 'HOTS') {
    // Cylinder with conical cavity scooped out!
    const tsaCoeff = r * r + 2 * r * h + r * l;
    return {
      id: makeId('sv'),
      chapterId: 'surface-areas-volumes',
      chapterLabel: 'Surface Areas & Volumes',
      difficulty,
      marks: '5 Marks',
      title: 'Hollowed Cylinder with Conical Cavity',
      prompt: `From a solid cylinder whose height is $${h}\\text{ cm}$ and base radius is $${r}\\text{ cm}$, a conical cavity of the same height and same radius is hollowed out. Find the total surface area of the remaining solid in terms of $\\pi$.`,
      hint: `Exposed faces = cylinder's bottom base ($\\pi r^2$) + cylinder's CSA ($2\\pi rh$) + inner cone's CSA ($\\pi rl$).`,
      answerTex: `${tsaCoeff}\\pi\\text{ cm}^2`,
      answerPlain: `${tsaCoeff}pi`,
      steps: [
        `Slant height of the conical cavity: $l = \\sqrt{r^2 + h^2} = \\sqrt{${r}^2 + ${h}^2} = ${l}\\text{ cm}$.`,
        `Total exposed surface area $= \\pi r^2 + 2\\pi rh + \\pi rl = \\pi r(r + 2h + l)$.`,
        `Substitute $r = ${r}, h = ${h}, l = ${l}$: $\\pi(${r})(${r} + ${2 * h} + ${l}) = \\pi(${r})(${r + 2 * h + l}) = ${tsaCoeff}\\pi\\text{ cm}^2$.`,
      ],
    };
  }

  // Toy: cone mounted on hemisphere!
  const coeff = r * l + 2 * r * r;
  return {
    id: makeId('sv'),
    chapterId: 'surface-areas-volumes',
    chapterLabel: 'Surface Areas & Volumes',
    difficulty,
    marks: '4 Marks',
    title: 'Cone Mounted on a Hemisphere',
    prompt: `A decorative toy is in the form of a cone of radius $${r}\\text{ cm}$ and height $${h}\\text{ cm}$ mounted on a hemisphere of the same radius. Find the total surface area of the toy in terms of $\\pi$.`,
    hint: `The flat base is hidden inside the join — add only the curved surface area of the cone and the hemisphere!`,
    answerTex: `${coeff}\\pi\\text{ cm}^2`,
    answerPlain: `${coeff}pi`,
    steps: [
      `Slant height of the cone: $l = \\sqrt{r^2 + h^2} = \\sqrt{${r}^2 + ${h}^2} = ${l}\\text{ cm}$.`,
      `TSA $= \\text{CSA}_{\\text{cone}} + \\text{CSA}_{\\text{hemisphere}} = \\pi rl + 2\\pi r^2 = \\pi r(l + 2r)$.`,
      `Substitute values: $\\pi(${r})(${l} + ${2 * r}) = ${coeff}\\pi\\text{ cm}^2$.`,
    ],
  };
}

// 13. Statistics
function genStatistics(difficulty) {
  // Mode of grouped data with guaranteed clean integer answer!
  const l = pick([20, 30, 40, 50, 60]);
  const h = pick([10, 20]);
  const f0 = randInt(6, 14);
  const f1 = f0 + randInt(4, 12);
  const f2 = randInt(4, f1 - 2);
  const denom = 2 * f1 - f0 - f2;
  const frac = simplifyFraction((f1 - f0) * h, denom);
  const modeVal = l + ((f1 - f0) * h) / denom;
  const modeTex = Number.isInteger(modeVal) ? `${modeVal}` : modeVal.toFixed(2);

  return {
    id: makeId('st'),
    chapterId: 'statistics',
    chapterLabel: 'Statistics',
    difficulty,
    marks: difficulty === 'HOTS' ? '4 Marks' : '3 Marks',
    title: 'Grouped Mode Calculation',
    prompt: `In a frequency distribution with class width $h = ${h}$, the modal class is $${l}\\text{–}${l + h}$ with frequency $f_1 = ${f1}$. The preceding class frequency is $f_0 = ${f0}$ and the succeeding class frequency is $f_2 = ${f2}$. Find the exact mode.`,
    hint: `Plug into $\\text{Mode} = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) \\times h$.`,
    answerTex: modeTex,
    answerPlain: modeTex,
    steps: [
      `Formula: $\\text{Mode} = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) \\times h$.`,
      `Numerator: $f_1 - f_0 = ${f1} - ${f0} = ${f1 - f0}$. Denominator: $2(${f1}) - ${f0} - ${f2} = ${denom}$.`,
      `Compute fraction: $\\frac{${f1 - f0}}{${denom}} \\times ${h} = ${fracTex(frac.num, frac.den)}$.`,
      `Add lower limit $l = ${l}$: $\\text{Mode} = ${l} + ${( ((f1 - f0) * h) / denom ).toFixed(2)} \\approx ${modeTex}$.`,
    ],
  };
}

// 14. Probability
function genProbability(difficulty) {
  if (difficulty === 'HOTS') {
    const type = pick(['at-least-9', 'doublet-or-sum-7', 'neither-red-nor-face']);
    if (type === 'neither-red-nor-face') {
      return {
        id: makeId('pr'),
        chapterId: 'probability',
        chapterLabel: 'Probability',
        difficulty,
        marks: '3 Marks',
        title: 'Card Exclusion Trap (No Double Counting)',
        prompt: `A card is drawn at random from a well-shuffled deck of $52$ playing cards. Find the probability that the card is **neither a red card nor a face card**.`,
        hint: `Total excluded = $26$ red cards + remaining BLACK face cards ($6$: J, Q, K of ♠ and ♣).`,
        answerTex: `\\frac{5}{13}`,
        answerPlain: '5/13',
        steps: [
          `Red cards $= 26$ (already contains $6$ red face cards!).`,
          `Remaining black face cards $= 3$ (spades) $+ 3$ (clubs) $= 6$.`,
          `Cards that are red OR face cards $= 26 + 6 = 32$.`,
          `Favourable cards $= 52 - 32 = 20$. Probability $= \\frac{20}{52} = \\frac{5}{13}$.`,
        ],
      };
    }
    return {
      id: makeId('pr'),
      chapterId: 'probability',
      chapterLabel: 'Probability',
      difficulty,
      marks: '3 Marks',
      title: 'Two Dice: Sum Divisible by 3 or 5',
      prompt: `Two fair dice are thrown simultaneously. Find the probability that the **sum of the two numbers** appearing on top is divisible by $3$ or $5$.`,
      hint: `Count outcomes with sum in $\\{3, 5, 6, 9, 10, 12\\}$ out of $36$ total pairs.`,
      answerTex: `\\frac{19}{36}`,
      answerPlain: '19/36',
      steps: [
        `Total possible outcomes $= 6 \\times 6 = 36$.`,
        `Favourable sums (multiples of $3$ or $5$): $3, 5, 6, 9, 10, 12$.`,
        `Counts for each sum: sum $3 \\to 2$, sum $5 \\to 4$, sum $6 \\to 5$, sum $9 \\to 4$, sum $10 \\to 3$, sum $12 \\to 1$.`,
        `Total favourable outcomes $= 2 + 4 + 5 + 4 + 3 + 1 = 19$. Probability $= \\frac{19}{36}$.`,
      ],
    };
  }

  const red = randInt(3, 8);
  const black = randInt(4, 9);
  const white = randInt(2, 6);
  const total = red + black + white;
  const simp = simplifyFraction(red + black, total);
  return {
    id: makeId('pr'),
    chapterId: 'probability',
    chapterLabel: 'Probability',
    difficulty,
    marks: '2 Marks',
    title: 'Bag of Balls — Complementary Probability',
    prompt: `A bag contains $${red}$ red balls, $${black}$ black balls, and $${white}$ white balls. One ball is drawn at random. Find the probability that it is **not white**.`,
    hint: `Use $P(\\text{not white}) = 1 - P(\\text{white})$.`,
    answerTex: fracTex(simp.num, simp.den),
    answerPlain: simp.den === 1 ? `${simp.num}` : `${simp.num}/${simp.den}`,
    steps: [
      `Total balls $= ${red} + ${black} + ${white} = ${total}$.`,
      `$P(\\text{white}) = \\frac{${white}}{${total}}$.`,
      `$P(\\text{not white}) = 1 - \\frac{${white}}{${total}} = \\frac{${red + black}}{${total}} = ${fracTex(simp.num, simp.den)}$.`,
    ],
  };
}

const GENERATORS = {
  'real-numbers': genRealNumbers,
  polynomials: genPolynomials,
  'linear-equations': genLinearEquations,
  'quadratic-equations': genQuadraticEquations,
  'arithmetic-progressions': genAP,
  'coordinate-geometry': genCoordinateGeometry,
  triangles: genTriangles,
  circles: genCircles,
  trigonometry: genTrigonometry,
  'applications-trigonometry': genAppTrig,
  'areas-related-to-circles': genAreasCircles,
  'surface-areas-volumes': genSAV,
  statistics: genStatistics,
  probability: genProbability,
};

export function generateHardQuestion({ chapterId = 'all', difficulty = 'Tough' } = {}) {
  const keys = Object.keys(GENERATORS);
  const chosenKey = chapterId === 'all' ? pick(keys) : chapterId;
  const fn = GENERATORS[chosenKey] || genQuadraticEquations;
  return fn(difficulty);
}

export function generateBoardSheet({ chapterId = 'all', difficulty = 'Tough', count = 5 } = {}) {
  const keys = Object.keys(GENERATORS);
  const sheet = [];
  if (chapterId !== 'all') {
    for (let i = 0; i < count; i += 1) {
      sheet.push(generateHardQuestion({ chapterId, difficulty }));
    }
    return sheet;
  }

  // Spread across distinct chapters for realistic board exam mix!
  const shuffled = [...keys].sort(() => Math.random() - 0.5);
  for (let i = 0; i < count; i += 1) {
    sheet.push(generateHardQuestion({ chapterId: shuffled[i % shuffled.length], difficulty }));
  }
  return sheet;
}
