export const THEOREMS = [
  {
    id: 'bpt-thales',
    chapterId: 'triangles',
    chapterLabel: 'Triangles',
    title: 'Basic Proportionality Theorem (Thales Theorem)',
    marks: '5 Marks',
    frequency: 'Asked almost every year',
    statement:
      'If a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.',
    given:
      'A triangle $ABC$ in which a line segment $DE$ is drawn parallel to side $BC$, intersecting $AB$ at $D$ and $AC$ at $E$.',
    toProve: '$\\frac{AD}{DB} = \\frac{AE}{EC}$',
    construction:
      'Join $BE$ and $CD$. Draw $DM \\perp AC$ and $EN \\perp AB$.',
    steps: [
      'Find area of $\\triangle ADE$ taking $AD$ as base and $EN$ as height: $\\text{ar}(\\triangle ADE) = \\frac{1}{2} \\times AD \\times EN$.',
      'Find area of $\\triangle BDE$ taking $DB$ as base and the same perpendicular $EN$ as height: $\\text{ar}(\\triangle BDE) = \\frac{1}{2} \\times DB \\times EN$.',
      'Divide the two areas: $\\frac{\\text{ar}(\\triangle ADE)}{\\text{ar}(\\triangle BDE)} = \\frac{AD}{DB} \\quad \\text{(Eq. 1)}$.',
      'Similarly, using height $DM \\perp AC$: $\\frac{\\text{ar}(\\triangle ADE)}{\\text{ar}(\\triangle DEC)} = \\frac{AE}{EC} \\quad \\text{(Eq. 2)}$.',
      'Now $\\triangle BDE$ and $\\triangle DEC$ lie on the same base $DE$ and between the same parallel lines $DE$ and $BC$. Therefore, $\\text{ar}(\\triangle BDE) = \\text{ar}(\\triangle DEC)$.',
      'Comparing Eq. 1 and Eq. 2 gives $\\frac{AD}{DB} = \\frac{AE}{EC}$. Hence proved.',
    ],
    markingTip:
      'CBSE awards 1 mark for Given/To Prove/Construction, 1 mark for the neat labelled figure, 2 marks for the area ratio steps, and 1 mark for equating the triangles between the same parallels.',
  },
  {
    id: 'equal-tangents',
    chapterId: 'circles',
    chapterLabel: 'Circles',
    title: 'Equal Tangents from an External Point (Theorem 10.2)',
    marks: '3–4 Marks',
    frequency: 'Very High Frequency',
    statement:
      'The lengths of tangents drawn from an external point to a circle are equal.',
    given:
      'A circle with centre $O$, an external point $P$ outside the circle, and two tangents $PQ$ and $PR$ drawn from $P$ touching the circle at $Q$ and $R$ respectively.',
    toProve: '$PQ = PR$',
    construction: 'Join $OP$, $OQ$, and $OR$.',
    steps: [
      'Since a tangent is perpendicular to the radius at the point of contact, $\\angle OQP = 90^\\circ$ and $\\angle ORP = 90^\\circ$.',
      'In right triangles $\\triangle OQP$ and $\\triangle ORP$: $OQ = OR$ (radii of the same circle).',
      '$OP = OP$ (common hypotenuse).',
      '$\\angle OQP = \\angle ORP = 90^\\circ$.',
      'Therefore, by RHS congruence rule, $\\triangle OQP \\cong \\triangle ORP$.',
      'Hence, by CPCT, $PQ = PR$. Also note $\\angle QPO = \\angle RPO$ (the line to the centre bisects the angle between tangents).',
    ],
    markingTip:
      'Mention "RHS congruence rule" and "CPCT" explicitly; also keep in mind that examiners often add a 1-line rider using $\\triangle OQP \\cong \\triangle ORP$ right after the proof.',
  },
  {
    id: 'tangent-perpendicular-radius',
    chapterId: 'circles',
    chapterLabel: 'Circles',
    title: 'Tangent is Perpendicular to Radius (Theorem 10.1)',
    marks: '3 Marks',
    frequency: 'High Frequency',
    statement:
      'The tangent at any point of a circle is perpendicular to the radius through the point of contact.',
    given:
      'A circle with centre $O$ and a tangent $XY$ touching the circle at point $P$.',
    toProve: '$OP \\perp XY$',
    construction:
      'Take any point $Q$ on $XY$ other than $P$, and join $OQ$.',
    steps: [
      'Since $XY$ touches the circle only at $P$, any other point $Q$ on $XY$ must lie outside the circle.',
      'Therefore, the segment $OQ$ must intersect the circle at some point (say $R$) between $O$ and $Q$, so $OQ > OR$.',
      'Since $OR$ and $OP$ are both radii of the same circle, $OR = OP$.',
      'Hence $OQ > OP$. This holds for every point $Q$ on $XY$ other than $P$.',
      'Therefore, $OP$ is the shortest distance from centre $O$ to line $XY$.',
      'Since the shortest segment from a point to a line is perpendicular to it, $OP \\perp XY$. Hence proved.',
    ],
    markingTip:
      'Don\'t skip stating "point $Q$ must lie outside the circle because if it lay inside, $XY$ would be a secant, not a tangent."',
  },
  {
    id: 'irrational-root-2',
    chapterId: 'real-numbers',
    chapterLabel: 'Real Numbers',
    title: 'Proof that √2 (or √3, √5) is Irrational',
    marks: '3 Marks',
    frequency: 'Guaranteed in almost every set',
    statement: 'Prove that $\\sqrt{2}$ is an irrational number.',
    given: 'None (proof by contradiction).',
    toProve: '$\\sqrt{2}$ is irrational.',
    construction: 'Assume to the contrary that $\\sqrt{2}$ is rational.',
    steps: [
      'Suppose $\\sqrt{2} = \\frac{a}{b}$, where $a$ and $b$ are coprime integers ($\\gcd(a,b)=1$) and $b \\neq 0$.',
      'Squaring both sides gives $2 = \\frac{a^2}{b^2} \\implies a^2 = 2b^2$.',
      'Since $2$ divides $a^2$ and $2$ is prime, $2$ divides $a$ (by Theorem: if prime $p \\mid a^2$, then $p \\mid a$).',
      'Let $a = 2c$ for some integer $c$. Substituting into $a^2 = 2b^2$ gives $4c^2 = 2b^2 \\implies b^2 = 2c^2$.',
      'Thus $2$ divides $b^2$, so $2$ also divides $b$.',
      'Hence $a$ and $b$ have a common factor $2$, contradicting our assumption that they are coprime. Therefore, $\\sqrt{2}$ is irrational.',
    ],
    markingTip:
      'To prove $\\sqrt{3}$ or $\\sqrt{5}$ irrational, simply swap every $2$ with $3$ or $5$ (and $4c^2$ with $9c^2$ or $25c^2$). Keep the coprime statement crystal clear!',
  },
  {
    id: 'irrational-combo',
    chapterId: 'real-numbers',
    chapterLabel: 'Real Numbers',
    title: 'Proof that 3 + 2√5 is Irrational',
    marks: '2–3 Marks',
    frequency: 'High Frequency',
    statement:
      'Given that $\\sqrt{5}$ is irrational, prove that $3 + 2\\sqrt{5}$ is irrational.',
    given: '$\\sqrt{5}$ is an irrational number.',
    toProve: '$3 + 2\\sqrt{5}$ is irrational.',
    construction: 'Assume to the contrary that $3 + 2\\sqrt{5}$ is rational.',
    steps: [
      'Let $3 + 2\\sqrt{5} = \\frac{a}{b}$, where $a, b$ are integers and $b \\neq 0$.',
      'Isolate the radical term: $2\\sqrt{5} = \\frac{a}{b} - 3 = \\frac{a - 3b}{b}$.',
      'Divide both sides by $2$: $\\sqrt{5} = \\frac{a - 3b}{2b}$.',
      'Since $a$ and $b$ are integers, $\\frac{a - 3b}{2b}$ is a rational number.',
      'This implies $\\sqrt{5}$ is rational, which contradicts the given fact that $\\sqrt{5}$ is irrational.',
      'Hence our assumption is wrong, and $3 + 2\\sqrt{5}$ is irrational.',
    ],
    markingTip:
      'Watch the phrasing: if the question does NOT say "given that $\\sqrt{5}$ is irrational" in a 3-mark prompt, quickly prove $\\sqrt{5}$ is irrational too just to be 100% safe.',
  },
  {
    id: 'converse-bpt',
    chapterId: 'triangles',
    chapterLabel: 'Triangles',
    title: 'Converse of Basic Proportionality Theorem',
    marks: '4–5 Marks',
    frequency: 'Moderate–High Frequency',
    statement:
      'If a line divides any two sides of a triangle in the same ratio, then the line is parallel to the third side.',
    given:
      'A triangle $ABC$ and a line $DE$ intersecting $AB$ at $D$ and $AC$ at $E$ such that $\\frac{AD}{DB} = \\frac{AE}{EC}$.',
    toProve: '$DE \\parallel BC$',
    construction:
      'Assume $DE$ is not parallel to $BC$, and draw $DE\' \\parallel BC$ meeting $AC$ at $E\'$.',
    steps: [
      'By construction, $DE\' \\parallel BC$, so by BPT: $\\frac{AD}{DB} = \\frac{AE\'}{E\'C} \\quad \\text{(Eq. 1)}$.',
      'It is given that $\\frac{AD}{DB} = \\frac{AE}{EC} \\quad \\text{(Eq. 2)}$.',
      'Equating Eq. 1 and Eq. 2: $\\frac{AE\'}{E\'C} = \\frac{AE}{EC}$.',
      'Add $1$ to both sides: $\\frac{AE\' + E\'C}{E\'C} = \\frac{AE + EC}{EC} \\implies \\frac{AC}{E\'C} = \\frac{AC}{EC}$.',
      'Thus $E\'C = EC$, which is possible only if points $E\'$ and $E$ coincide.',
      'Therefore, $DE$ coincides with $DE\'$, so $DE \\parallel BC$. Hence proved.',
    ],
    markingTip:
      'Adding $1$ to both sides is the signature step — it turns both numerators into the complete side $AC$ instantly.',
  },
  {
    id: 'circumscribed-quad',
    chapterId: 'circles',
    chapterLabel: 'Circles',
    title: 'Opposite Sides of a Circumscribed Quadrilateral',
    marks: '3 Marks',
    frequency: 'Frequent Board Question',
    statement:
      'A quadrilateral $ABCD$ is drawn to circumscribe a circle. Prove that $AB + CD = AD + BC$.',
    given:
      'A quadrilateral $ABCD$ whose sides $AB, BC, CD, DA$ touch a circle at points $P, Q, R, S$ respectively.',
    toProve: '$AB + CD = AD + BC$',
    construction: 'No extra construction required.',
    steps: [
      'By Theorem 10.2, tangents drawn from an external point to a circle are equal in length.',
      'From $A$: $AP = AS$. From $B$: $BP = BQ$.',
      'From $C$: $CR = CQ$. From $D$: $DR = DS$.',
      'Add all four equations carefully (keeping $AP+BP$ on LHS and $AS+DS$ on RHS): $(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)$.',
      'Simplify: $AB + CD = AD + BC$. Hence proved.',
    ],
    markingTip:
      'A classic mistake is putting $BQ$ on the LHS and $BP$ on the RHS — double-check that segments forming $AB$ and $CD$ both sit on the left!',
  },
  {
    id: 'tangent-angle-supplementary',
    chapterId: 'circles',
    chapterLabel: 'Circles',
    title: 'Tangents & Centre Subtend Supplementary Angles',
    marks: '3 Marks',
    frequency: 'High Frequency',
    statement:
      'The angle between the two tangents drawn from an external point to a circle is supplementary to the angle subtended by the line-segment joining the points of contact at the centre.',
    given:
      'Circle with centre $O$, external point $P$, tangents $PA$ and $PB$ touching at $A$ and $B$.',
    toProve: '$\\angle APB + \\angle AOB = 180^\\circ$',
    construction: 'Join radii $OA$ and $OB$.',
    steps: [
      'Since radius is perpendicular to tangent at point of contact, $\\angle OAP = 90^\\circ$ and $\\angle OBP = 90^\\circ$.',
      'In quadrilateral $OAPB$, the sum of all four interior angles is $360^\\circ$.',
      'Thus $\\angle OAP + \\angle APB + \\angle OBP + \\angle AOB = 360^\\circ$.',
      'Substitute $90^\\circ$ for $\\angle OAP$ and $\\angle OBP$: $180^\\circ + \\angle APB + \\angle AOB = 360^\\circ$.',
      'Therefore $\\angle APB + \\angle AOB = 180^\\circ$. Hence proved.',
    ],
    markingTip:
      'Notice this also proves quadrilateral $OAPB$ is cyclic!',
  },
];
