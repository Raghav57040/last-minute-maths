export function gcd(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

export function simplifyFraction(num, den) {
  if (den === 0) return { num: 0, den: 1 };
  const sign = den < 0 ? -1 : 1;
  const n = num * sign;
  const d = den * sign;
  const g = gcd(n, d);
  return { num: n / g, den: d / g };
}

export function fracTex(num, den) {
  const s = simplifyFraction(num, den);
  if (s.den === 1) return `${s.num}`;
  if (s.num < 0) return `-\\frac{${Math.abs(s.num)}}{${s.den}}`;
  return `\\frac{${s.num}}{${s.den}}`;
}

export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Formats ax^2 + bx + c cleanly as LaTeX with no "+ -" or "1x" artifacts.
 */
export function polyQuadTex(a, b, c, v = 'x') {
  const parts = [];
  if (a !== 0) {
    if (a === 1) parts.push(`${v}^2`);
    else if (a === -1) parts.push(`-${v}^2`);
    else parts.push(`${a}${v}^2`);
  }
  if (b !== 0) {
    const absB = Math.abs(b);
    const coeff = absB === 1 ? '' : `${absB}`;
    if (parts.length === 0) parts.push(b < 0 ? `-${coeff}${v}` : `${coeff}${v}`);
    else parts.push(b < 0 ? `- ${coeff}${v}` : `+ ${coeff}${v}`);
  }
  if (c !== 0) {
    const absC = Math.abs(c);
    if (parts.length === 0) parts.push(`${c}`);
    else parts.push(c < 0 ? `- ${absC}` : `+ ${absC}`);
  }
  return parts.length ? parts.join(' ') : '0';
}

export function signedTerm(coeff, variable = '') {
  if (coeff === 0) return '';
  const absC = Math.abs(coeff);
  const sign = coeff < 0 ? '- ' : '+ ';
  if (!variable) return `${sign}${absC}`;
  return `${sign}${absC === 1 ? '' : absC}${variable}`;
}

export function formatLinearExpr(coeff, constant, v = 'x') {
  if (constant === 0) return coeff === 1 ? v : `${coeff}${v}`;
  const first = coeff === 1 ? v : `${coeff}${v}`;
  return `${first} ${constant > 0 ? '+' : '-'} ${Math.abs(constant)}`;
}
