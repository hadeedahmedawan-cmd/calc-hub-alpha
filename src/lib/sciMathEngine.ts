export type AngleMode = 'DEG' | 'RAD' | 'GRAD';

export interface PhysicalConstant {
  symbol: string;
  key: string;
  name: string;
  value: number;
  unit: string;
  category: 'Math' | 'Physics' | 'Chemistry';
}

export const PHYSICAL_CONSTANTS: PhysicalConstant[] = [
  { symbol: 'π', key: 'pi', name: 'Pi', value: Math.PI, unit: 'dimensionless', category: 'Math' },
  { symbol: 'e', key: 'e', name: "Euler's Number", value: Math.E, unit: 'dimensionless', category: 'Math' },
  { symbol: 'τ', key: 'tau', name: 'Tau (2π)', value: Math.PI * 2, unit: 'dimensionless', category: 'Math' },
  { symbol: 'φ', key: 'phi', name: 'Golden Ratio', value: (1 + Math.sqrt(5)) / 2, unit: 'dimensionless', category: 'Math' },
  { symbol: 'c', key: 'c', name: 'Speed of Light', value: 299792458, unit: 'm/s', category: 'Physics' },
  { symbol: 'G', key: 'G', name: 'Gravitational Constant', value: 6.6743e-11, unit: 'm³/(kg·s²)', category: 'Physics' },
  { symbol: 'h', key: 'h', name: 'Planck Constant', value: 6.62607015e-34, unit: 'J·s', category: 'Physics' },
  { symbol: 'ħ', key: 'hbar', name: 'Reduced Planck Constant', value: 1.054571817e-34, unit: 'J·s', category: 'Physics' },
  { symbol: 'g₀', key: 'g0', name: 'Standard Gravity', value: 9.80665, unit: 'm/s²', category: 'Physics' },
  { symbol: 'qₑ', key: 'qe', name: 'Elementary Charge', value: 1.602176634e-19, unit: 'C', category: 'Physics' },
  { symbol: 'mₑ', key: 'me', name: 'Electron Mass', value: 9.1093837015e-31, unit: 'kg', category: 'Physics' },
  { symbol: 'mₚ', key: 'mp', name: 'Proton Mass', value: 1.67262192369e-27, unit: 'kg', category: 'Physics' },
  { symbol: 'ε₀', key: 'eps0', name: 'Vacuum Permittivity', value: 8.8541878128e-12, unit: 'F/m', category: 'Physics' },
  { symbol: 'μ₀', key: 'mu0', name: 'Vacuum Permeability', value: 1.25663706212e-6, unit: 'N/A²', category: 'Physics' },
  { symbol: 'Nₐ', key: 'NA', name: 'Avogadro Constant', value: 6.02214076e23, unit: 'mol⁻¹', category: 'Chemistry' },
  { symbol: 'kB', key: 'kB', name: 'Boltzmann Constant', value: 1.380649e-23, unit: 'J/K', category: 'Chemistry' },
  { symbol: 'R', key: 'R', name: 'Ideal Gas Constant', value: 8.314462618, unit: 'J/(mol·K)', category: 'Chemistry' },
];

const CONSTANT_MAP: Record<string, number> = Object.fromEntries(
  PHYSICAL_CONSTANTS.map((c) => [c.key, c.value])
);

const FUNCTION_NAMES = new Set([
  'sin', 'cos', 'tan', 'csc', 'sec', 'cot',
  'asin', 'acos', 'atan', 'acsc', 'asec', 'acot',
  'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh', 'csch', 'sech', 'coth',
  'ln', 'log', 'log10', 'log2', 'logb', 'exp',
  'sqrt', 'cbrt', 'nthroot', 'abs', 'sign', 'floor', 'ceil', 'round', 'trunc',
  'fact', 'gamma', 'nPr', 'nCr', 'gcd', 'lcm', 'mod',
  'min', 'max', 'mean', 'stdev', 'hypot', 'atan2', 'deg', 'rad',
]);

type Token =
  | { type: 'num'; value: number }
  | { type: 'id'; value: string }
  | { type: 'op'; value: string }
  | { type: 'lparen' }
  | { type: 'rparen' }
  | { type: 'comma' };

export type AstNode =
  | { kind: 'num'; value: number }
  | { kind: 'var'; name: string }
  | { kind: 'unary'; op: '+' | '-'; arg: AstNode }
  | { kind: 'postfix'; op: '!' | '%'; arg: AstNode }
  | { kind: 'binary'; op: '+' | '-' | '*' | '/' | '^'; left: AstNode; right: AstNode }
  | { kind: 'call'; name: string; args: AstNode[] };

export function gammaFn(z: number): number {
  if (z < 0.5) {
    return Math.PI / (Math.sin(Math.PI * z) * gammaFn(1 - z));
  }
  const x = z - 1;
  const p = [
    676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012,
    9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  let acc = 0.99999999999980993;
  for (let i = 0; i < p.length; i++) {
    acc += p[i] / (x + i + 1);
  }
  const t = x + p.length - 0.5;
  return Math.sqrt(2 * Math.PI) * Math.pow(t, x + 0.5) * Math.exp(-t) * acc;
}

export function factorial(n: number): number {
  if (!Number.isFinite(n)) return NaN;
  if (n < 0 && Number.isInteger(n)) return NaN;
  if (n > 170) return Infinity;
  if (Number.isInteger(n) && n >= 0) {
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
  }
  return gammaFn(n + 1);
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

export function lcm(a: number, b: number): number {
  const g = gcd(a, b);
  return g === 0 ? 0 : Math.abs(Math.round(a) * Math.round(b)) / g;
}

function normalizeInput(raw: string): string {
  return raw
    .replace(/×/g, '*')
    .replace(/·/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\*\*/g, '^')
    .replace(/π/g, 'pi')
    .replace(/θ/g, 'theta')
    .replace(/τ/g, 'tau')
    .replace(/φ/g, 'phi')
    .replace(/√\s*\(/g, 'sqrt(')
    .replace(/√([0-9a-zA-Z.]+)/g, 'sqrt($1)')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .trim();
}

function tokenize(raw: string): Token[] {
  const s = normalizeInput(raw);
  if (!s) throw new Error('Enter an expression');

  const rawTokens: Token[] = [];
  let i = 0;

  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      let hasDot = false;
      while (i < s.length && (/[0-9]/.test(s[i]) || (s[i] === '.' && !hasDot))) {
        if (s[i] === '.') hasDot = true;
        numStr += s[i++];
      }
      if (numStr === '.') throw new Error('Invalid decimal point');

      // Scientific notation only when e/E is followed by optional +/- and digits
      if (i < s.length && (s[i] === 'e' || s[i] === 'E')) {
        const rest = s.slice(i + 1);
        const match = rest.match(/^([+-]?\d+)/);
        if (match) {
          numStr += s[i] + match[1];
          i += 1 + match[1].length;
        }
      }

      const value = Number(numStr);
      if (Number.isNaN(value)) throw new Error(`Invalid number: ${numStr}`);
      rawTokens.push({ type: 'num', value });
      continue;
    }

    if (/[a-zA-Z_]/.test(ch)) {
      let id = '';
      while (i < s.length && /[a-zA-Z0-9_]/.test(s[i])) {
        id += s[i++];
      }
      rawTokens.push({ type: 'id', value: id });
      continue;
    }

    if (ch === '(') {
      rawTokens.push({ type: 'lparen' });
      i++;
      continue;
    }
    if (ch === ')') {
      rawTokens.push({ type: 'rparen' });
      i++;
      continue;
    }
    if (ch === ',') {
      rawTokens.push({ type: 'comma' });
      i++;
      continue;
    }
    if ('+-*/^!%'.includes(ch)) {
      rawTokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }

    throw new Error(`Unexpected character "${ch}"`);
  }

  // Insert implicit multiplication where mathematically unambiguous
  const tokens: Token[] = [];
  for (let idx = 0; idx < rawTokens.length; idx++) {
    const cur = rawTokens[idx];
    const prev = tokens.length > 0 ? tokens[tokens.length - 1] : null;

    if (prev) {
      const prevEndsValue =
        prev.type === 'num' ||
        prev.type === 'rparen' ||
        (prev.type === 'op' && (prev.value === '!' || prev.value === '%')) ||
        (prev.type === 'id' && !(FUNCTION_NAMES.has(prev.value) && cur.type === 'lparen'));

      const curStartsValue =
        cur.type === 'num' || cur.type === 'lparen' || cur.type === 'id';

      if (prevEndsValue && curStartsValue) {
        tokens.push({ type: 'op', value: '*' });
      }
    }

    tokens.push(cur);
  }

  return tokens;
}

export function compileExpression(raw: string): AstNode {
  const tokens = tokenize(raw);
  let pos = 0;

  const peek = (): Token | undefined => tokens[pos];
  const consume = (): Token => tokens[pos++];

  function parseAddSub(): AstNode {
    let node = parseMulDiv();
    while (true) {
      const t = peek();
      if (t && t.type === 'op' && (t.value === '+' || t.value === '-')) {
        consume();
        node = { kind: 'binary', op: t.value, left: node, right: parseMulDiv() };
      } else {
        break;
      }
    }
    return node;
  }

  function parseMulDiv(): AstNode {
    let node = parseUnary();
    while (true) {
      const t = peek();
      if (t && t.type === 'op' && (t.value === '*' || t.value === '/')) {
        consume();
        node = { kind: 'binary', op: t.value, left: node, right: parseUnary() };
      } else {
        break;
      }
    }
    return node;
  }

  // Unary binds looser than ^ so -x^2 === -(x^2)
  function parseUnary(): AstNode {
    const t = peek();
    if (t && t.type === 'op' && (t.value === '+' || t.value === '-')) {
      consume();
      return { kind: 'unary', op: t.value, arg: parseUnary() };
    }
    return parsePow();
  }

  function parsePow(): AstNode {
    const base = parsePostfix();
    const t = peek();
    if (t && t.type === 'op' && t.value === '^') {
      consume();
      return { kind: 'binary', op: '^', left: base, right: parseUnary() };
    }
    return base;
  }

  function parsePostfix(): AstNode {
    let node = parsePrimary();
    while (true) {
      const t = peek();
      if (t && t.type === 'op' && (t.value === '!' || t.value === '%')) {
        consume();
        node = { kind: 'postfix', op: t.value, arg: node };
      } else {
        break;
      }
    }
    return node;
  }

  function parsePrimary(): AstNode {
    const t = peek();
    if (!t) throw new Error('Unexpected end of expression');

    if (t.type === 'num') {
      consume();
      return { kind: 'num', value: t.value };
    }

    if (t.type === 'lparen') {
      consume();
      const inner = parseAddSub();
      const close = peek();
      if (!close || close.type !== 'rparen') {
        throw new Error('Missing closing parenthesis ")"');
      }
      consume();
      return inner;
    }

    if (t.type === 'id') {
      consume();
      const next = peek();
      if (next && next.type === 'lparen') {
        consume();
        const args: AstNode[] = [];
        const maybeClose = peek();
        if (maybeClose && maybeClose.type === 'rparen') {
          consume();
        } else {
          while (true) {
            args.push(parseAddSub());
            const sep = peek();
            if (sep && sep.type === 'comma') {
              consume();
            } else if (sep && sep.type === 'rparen') {
              consume();
              break;
            } else {
              throw new Error(`Expected "," or ")" in ${t.value}(...)`);
            }
          }
        }
        return { kind: 'call', name: t.value, args };
      }
      return { kind: 'var', name: t.value };
    }

    throw new Error('Invalid syntax near operator');
  }

  const ast = parseAddSub();
  if (pos < tokens.length) {
    throw new Error('Unexpected trailing input or unmatched ")"');
  }
  return ast;
}

function toRadians(val: number, mode: AngleMode): number {
  if (mode === 'DEG') return (val * Math.PI) / 180;
  if (mode === 'GRAD') return (val * Math.PI) / 200;
  return val;
}

function fromRadians(rad: number, mode: AngleMode): number {
  if (mode === 'DEG') return (rad * 180) / Math.PI;
  if (mode === 'GRAD') return (rad * 200) / Math.PI;
  return rad;
}

export function evalAst(
  node: AstNode,
  vars: Record<string, number> = {},
  angleMode: AngleMode = 'RAD'
): number {
  switch (node.kind) {
    case 'num':
      return node.value;

    case 'var': {
      if (Object.prototype.hasOwnProperty.call(vars, node.name)) {
        return vars[node.name];
      }
      if (Object.prototype.hasOwnProperty.call(CONSTANT_MAP, node.name)) {
        return CONSTANT_MAP[node.name];
      }
      throw new Error(`Unknown variable or constant "${node.name}"`);
    }

    case 'unary': {
      const v = evalAst(node.arg, vars, angleMode);
      return node.op === '-' ? -v : v;
    }

    case 'postfix': {
      const v = evalAst(node.arg, vars, angleMode);
      return node.op === '!' ? factorial(v) : v / 100;
    }

    case 'binary': {
      const l = evalAst(node.left, vars, angleMode);
      const r = evalAst(node.right, vars, angleMode);
      switch (node.op) {
        case '+': return l + r;
        case '-': return l - r;
        case '*': return l * r;
        case '/': return l / r;
        case '^': return Math.pow(l, r);
      }
    }

    case 'call': {
      const a = node.args.map((arg) => evalAst(arg, vars, angleMode));
      const fn = node.name;
      const need = (n: number) => {
        if (a.length !== n) throw new Error(`${fn}() expects ${n} argument(s)`);
      };
      const needMin = (n: number) => {
        if (a.length < n) throw new Error(`${fn}() expects at least ${n} argument(s)`);
      };

      switch (fn) {
        case 'sin': need(1); return Math.sin(toRadians(a[0], angleMode));
        case 'cos': need(1); return Math.cos(toRadians(a[0], angleMode));
        case 'tan': need(1); return Math.tan(toRadians(a[0], angleMode));
        case 'csc': need(1); return 1 / Math.sin(toRadians(a[0], angleMode));
        case 'sec': need(1); return 1 / Math.cos(toRadians(a[0], angleMode));
        case 'cot': need(1); return 1 / Math.tan(toRadians(a[0], angleMode));

        case 'asin': need(1); return fromRadians(Math.asin(a[0]), angleMode);
        case 'acos': need(1); return fromRadians(Math.acos(a[0]), angleMode);
        case 'atan': need(1); return fromRadians(Math.atan(a[0]), angleMode);
        case 'acsc': need(1); return fromRadians(Math.asin(1 / a[0]), angleMode);
        case 'asec': need(1); return fromRadians(Math.acos(1 / a[0]), angleMode);
        case 'acot': need(1); return fromRadians(Math.atan(1 / a[0]), angleMode);
        case 'atan2': need(2); return fromRadians(Math.atan2(a[0], a[1]), angleMode);

        case 'sinh': need(1); return Math.sinh(a[0]);
        case 'cosh': need(1); return Math.cosh(a[0]);
        case 'tanh': need(1); return Math.tanh(a[0]);
        case 'asinh': need(1); return Math.asinh(a[0]);
        case 'acosh': need(1); return Math.acosh(a[0]);
        case 'atanh': need(1); return Math.atanh(a[0]);
        case 'csch': need(1); return 1 / Math.sinh(a[0]);
        case 'sech': need(1); return 1 / Math.cosh(a[0]);
        case 'coth': need(1); return 1 / Math.tanh(a[0]);

        case 'ln': need(1); return Math.log(a[0]);
        case 'log':
        case 'log10': need(1); return Math.log10(a[0]);
        case 'log2': need(1); return Math.log2(a[0]);
        case 'logb': need(2); return Math.log(a[0]) / Math.log(a[1]);
        case 'exp': need(1); return Math.exp(a[0]);

        case 'sqrt': need(1); return Math.sqrt(a[0]);
        case 'cbrt': need(1); return Math.cbrt(a[0]);
        case 'nthroot': {
          need(2);
          const x = a[0];
          const n = a[1];
          if (x < 0 && Math.abs(n % 2) === 1) return -Math.pow(-x, 1 / n);
          return Math.pow(x, 1 / n);
        }

        case 'abs': need(1); return Math.abs(a[0]);
        case 'sign': need(1); return Math.sign(a[0]);
        case 'floor': need(1); return Math.floor(a[0]);
        case 'ceil': need(1); return Math.ceil(a[0]);
        case 'round': need(1); return Math.round(a[0]);
        case 'trunc': need(1); return Math.trunc(a[0]);

        case 'fact': need(1); return factorial(a[0]);
        case 'gamma': need(1); return gammaFn(a[0]);
        case 'nPr': need(2); return factorial(a[0]) / factorial(a[0] - a[1]);
        case 'nCr': need(2); return factorial(a[0]) / (factorial(a[1]) * factorial(a[0] - a[1]));
        case 'gcd': need(2); return gcd(a[0], a[1]);
        case 'lcm': need(2); return lcm(a[0], a[1]);
        case 'mod': need(2); return ((a[0] % a[1]) + a[1]) % a[1];

        case 'min': needMin(1); return Math.min(...a);
        case 'max': needMin(1); return Math.max(...a);
        case 'hypot': needMin(2); return Math.hypot(...a);
        case 'mean': needMin(1); return a.reduce((s, v) => s + v, 0) / a.length;
        case 'stdev': {
          needMin(2);
          const m = a.reduce((s, v) => s + v, 0) / a.length;
          return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1));
        }

        case 'deg': need(1); return (a[0] * 180) / Math.PI;
        case 'rad': need(1); return (a[0] * Math.PI) / 180;

        default:
          throw new Error(`Unknown function "${fn}()"`);
      }
    }
  }
}

export function evaluateExpression(
  expr: string,
  vars: Record<string, number> = {},
  angleMode: AngleMode = 'DEG'
): number {
  const ast = compileExpression(expr);
  return evalAst(ast, vars, angleMode);
}

export function formatSciNumber(n: number): string {
  if (Number.isNaN(n)) return 'Undefined (NaN)';
  if (!Number.isFinite(n)) return n > 0 ? '∞' : '-∞';
  if (Math.abs(n) < 1e-13) return '0';
  if (Math.abs(n) >= 1e12 || (Math.abs(n) > 0 && Math.abs(n) < 1e-6)) {
    return n.toExponential(8).replace(/\.?0+e/, 'e');
  }
  const rounded = Number(n.toPrecision(12));
  return String(rounded);
}

export function toFraction(val: number, maxDenom = 10000): string | null {
  if (!Number.isFinite(val) || Math.abs(val) > 1e6) return null;
  if (Math.abs(val - Math.round(val)) < 1e-11) return String(Math.round(val));
  const sign = val < 0 ? -1 : 1;
  const x = Math.abs(val);
  let h1 = 1;
  let h2 = 0;
  let k1 = 0;
  let k2 = 1;
  let b = x;
  for (let i = 0; i < 32; i++) {
    const a = Math.floor(b);
    const h = a * h1 + h2;
    const k = a * k1 + k2;
    if (k > maxDenom) break;
    h2 = h1;
    h1 = h;
    k2 = k1;
    k1 = k;
    if (Math.abs(x - h1 / k1) < 1e-10) break;
    const rem = b - a;
    if (rem < 1e-12) break;
    b = 1 / rem;
  }
  if (k1 <= 1 || Math.abs(x - h1 / k1) > 1e-8) return null;
  return `${sign * h1}/${k1}`;
}

/* ==================== NUMERICAL CALCULUS ==================== */

export function numericalDerivative(
  fn: (x: number) => number,
  x: number
): number {
  const h = 1e-5 * Math.max(1, Math.abs(x));
  const f1 = fn(x + h);
  const f2 = fn(x - h);
  const f3 = fn(x + 2 * h);
  const f4 = fn(x - 2 * h);
  return (-f3 + 8 * f1 - 8 * f2 + f4) / (12 * h);
}

export function numericalSecondDerivative(
  fn: (x: number) => number,
  x: number
): number {
  const h = 1e-4 * Math.max(1, Math.abs(x));
  const f0 = fn(x);
  const f1 = fn(x + h);
  const f2 = fn(x - h);
  const f3 = fn(x + 2 * h);
  const f4 = fn(x - 2 * h);
  return (-f3 + 16 * f1 - 30 * f0 + 16 * f2 - f4) / (12 * h * h);
}

function simpsonStep(fn: (x: number) => number, a: number, b: number): number {
  const m = (a + b) / 2;
  return ((b - a) / 6) * (fn(a) + 4 * fn(m) + fn(b));
}

function adaptiveSimpson(
  fn: (x: number) => number,
  a: number,
  b: number,
  eps: number,
  whole: number,
  fa: number,
  fm: number,
  fb: number,
  depth: number
): number {
  const m = (a + b) / 2;
  const lm = (a + m) / 2;
  const rm = (m + b) / 2;
  const flm = fn(lm);
  const frm = fn(rm);
  const left = ((m - a) / 6) * (fa + 4 * flm + fm);
  const right = ((b - m) / 6) * (fm + 4 * frm + fb);
  const delta = left + right - whole;
  if (depth <= 0 || Math.abs(delta) <= 15 * eps) {
    return left + right + delta / 15;
  }
  return (
    adaptiveSimpson(fn, a, m, eps / 2, left, fa, flm, fm, depth - 1) +
    adaptiveSimpson(fn, m, b, eps / 2, right, fm, frm, fb, depth - 1)
  );
}

export function numericalIntegral(
  fn: (x: number) => number,
  a: number,
  b: number
): number {
  if (a === b) return 0;
  const sign = a > b ? -1 : 1;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  // Split into 8 panels first to avoid symmetric cancellation blind spots
  const panels = 8;
  const step = (hi - lo) / panels;
  let total = 0;
  for (let i = 0; i < panels; i++) {
    const x0 = lo + i * step;
    const x1 = x0 + step;
    const xm = (x0 + x1) / 2;
    const fa = fn(x0);
    const fm = fn(xm);
    const fb = fn(x1);
    const whole = simpsonStep(fn, x0, x1);
    total += adaptiveSimpson(fn, x0, x1, 1e-9, whole, fa, fm, fb, 12);
  }
  return sign * total;
}

export interface LimitResult {
  left: number;
  right: number;
  value: number | null;
  status: 'finite' | 'one-sided-mismatch' | 'diverges';
}

export function numericalLimit(
  fn: (x: number) => number,
  a: number
): LimitResult {
  const offsets = [1e-3, 1e-5, 1e-7, 1e-9];
  const leftSamples = offsets.map((d) => fn(a - d));
  const rightSamples = offsets.map((d) => fn(a + d));
  const left = leftSamples[leftSamples.length - 1];
  const right = rightSamples[rightSamples.length - 1];

  const leftGrowing =
    Math.abs(leftSamples[3]) > 1e6 &&
    Math.abs(leftSamples[3]) > Math.abs(leftSamples[1]) * 10;
  const rightGrowing =
    Math.abs(rightSamples[3]) > 1e6 &&
    Math.abs(rightSamples[3]) > Math.abs(rightSamples[1]) * 10;

  if (leftGrowing || rightGrowing || !Number.isFinite(left) || !Number.isFinite(right)) {
    return { left, right, value: null, status: 'diverges' };
  }
  if (Math.abs(left - right) <= 1e-4 * Math.max(1, Math.abs(left))) {
    return { left, right, value: (left + right) / 2, status: 'finite' };
  }
  return { left, right, value: null, status: 'one-sided-mismatch' };
}

export function findRoots(
  fn: (x: number) => number,
  a: number,
  b: number,
  samples = 400
): number[] {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const step = (hi - lo) / samples;
  const roots: number[] = [];

  const refine = (x0: number, x1: number): number | null => {
    let l = x0;
    let r = x1;
    let fl = fn(l);
    let fr = fn(r);
    if (!Number.isFinite(fl) || !Number.isFinite(fr)) return null;
    if (Math.abs(fl) < 1e-12) return l;
    if (Math.abs(fr) < 1e-12) return r;
    if (fl * fr > 0) return null;

    for (let i = 0; i < 60; i++) {
      const m = (l + r) / 2;
      const fm = fn(m);
      if (!Number.isFinite(fm)) return null;
      if (Math.abs(fm) < 1e-12 || Math.abs(r - l) < 1e-12) return m;
      if (fl * fm <= 0) {
        r = m;
        fr = fm;
      } else {
        l = m;
        fl = fm;
      }
    }
    const mid = (l + r) / 2;
    return Math.abs(fn(mid)) < 1e-4 ? mid : null;
  };

  for (let i = 0; i < samples; i++) {
    const x0 = lo + i * step;
    const x1 = x0 + step;
    const y0 = fn(x0);
    const y1 = fn(x1);
    if (!Number.isFinite(y0) || !Number.isFinite(y1)) continue;

    if (y0 * y1 <= 0 && Math.abs(y1 - y0) < 1e4) {
      const root = refine(x0, x1);
      if (root !== null && !roots.some((r) => Math.abs(r - root) < 1e-5)) {
        roots.push(root);
      }
    }
  }
  return roots;
}

/* ==================== COMPLEX NUMBERS ==================== */

export interface Complex {
  re: number;
  im: number;
}

export const cAdd = (a: Complex, b: Complex): Complex => ({ re: a.re + b.re, im: a.im + b.im });
export const cSub = (a: Complex, b: Complex): Complex => ({ re: a.re - b.re, im: a.im - b.im });
export const cMul = (a: Complex, b: Complex): Complex => ({
  re: a.re * b.re - a.im * b.im,
  im: a.re * b.im + a.im * b.re,
});
export const cDiv = (a: Complex, b: Complex): Complex => {
  const denom = b.re * b.re + b.im * b.im;
  return {
    re: (a.re * b.re + a.im * b.im) / denom,
    im: (a.im * b.re - a.re * b.im) / denom,
  };
};
export const cAbs = (z: Complex): number => Math.hypot(z.re, z.im);
export const cArg = (z: Complex): number => Math.atan2(z.im, z.re);
export const cConj = (z: Complex): Complex => ({ re: z.re, im: -z.im });
export const cExp = (z: Complex): Complex => {
  const r = Math.exp(z.re);
  return { re: r * Math.cos(z.im), im: r * Math.sin(z.im) };
};
export const cLn = (z: Complex): Complex => ({
  re: Math.log(cAbs(z)),
  im: cArg(z),
});
export const cPow = (z: Complex, w: Complex): Complex => {
  if (z.re === 0 && z.im === 0) return { re: 0, im: 0 };
  return cExp(cMul(w, cLn(z)));
};
export const cSqrt = (z: Complex): Complex => cPow(z, { re: 0.5, im: 0 });
export const cSin = (z: Complex): Complex => ({
  re: Math.sin(z.re) * Math.cosh(z.im),
  im: Math.cos(z.re) * Math.sinh(z.im),
});
export const cCos = (z: Complex): Complex => ({
  re: Math.cos(z.re) * Math.cosh(z.im),
  im: -Math.sin(z.re) * Math.sinh(z.im),
});

export function formatComplex(z: Complex): string {
  const re = Math.abs(z.re) < 1e-12 ? 0 : Number(z.re.toPrecision(8));
  const im = Math.abs(z.im) < 1e-12 ? 0 : Number(z.im.toPrecision(8));
  if (im === 0) return String(re);
  if (re === 0) return `${im}i`;
  const sign = im >= 0 ? '+' : '-';
  return `${re} ${sign} ${Math.abs(im)}i`;
}

/* ==================== MATRIX ALGEBRA ==================== */

export type Matrix = number[][];

export function matAdd(A: Matrix, B: Matrix): Matrix {
  return A.map((row, r) => row.map((v, c) => v + B[r][c]));
}

export function matSub(A: Matrix, B: Matrix): Matrix {
  return A.map((row, r) => row.map((v, c) => v - B[r][c]));
}

export function matMul(A: Matrix, B: Matrix): Matrix {
  const rows = A.length;
  const cols = B[0].length;
  const inner = B.length;
  const out: Matrix = Array.from({ length: rows }, () => Array(cols).fill(0));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let sum = 0;
      for (let k = 0; k < inner; k++) sum += A[r][k] * B[k][c];
      out[r][c] = sum;
    }
  }
  return out;
}

export function matTranspose(A: Matrix): Matrix {
  return A[0].map((_, c) => A.map((row) => row[c]));
}

export function matTrace(A: Matrix): number {
  let sum = 0;
  for (let i = 0; i < Math.min(A.length, A[0].length); i++) sum += A[i][i];
  return sum;
}

export function matDet(A: Matrix): number {
  const n = A.length;
  const M = A.map((r) => [...r]);
  let det = 1;
  for (let i = 0; i < n; i++) {
    let pivot = i;
    for (let r = i + 1; r < n; r++) {
      if (Math.abs(M[r][i]) > Math.abs(M[pivot][i])) pivot = r;
    }
    if (Math.abs(M[pivot][i]) < 1e-12) return 0;
    if (pivot !== i) {
      [M[i], M[pivot]] = [M[pivot], M[i]];
      det = -det;
    }
    det *= M[i][i];
    for (let r = i + 1; r < n; r++) {
      const f = M[r][i] / M[i][i];
      for (let c = i; c < n; c++) M[r][c] -= f * M[i][c];
    }
  }
  return det;
}

export function matInverse(A: Matrix): Matrix | null {
  const n = A.length;
  const aug = A.map((row, i) => [
    ...row,
    ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)),
  ]);
  for (let i = 0; i < n; i++) {
    let pivot = i;
    for (let r = i + 1; r < n; r++) {
      if (Math.abs(aug[r][i]) > Math.abs(aug[pivot][i])) pivot = r;
    }
    if (Math.abs(aug[pivot][i]) < 1e-12) return null;
    if (pivot !== i) [aug[i], aug[pivot]] = [aug[pivot], aug[i]];
    const div = aug[i][i];
    for (let c = 0; c < 2 * n; c++) aug[i][c] /= div;
    for (let r = 0; r < n; r++) {
      if (r === i) continue;
      const f = aug[r][i];
      for (let c = 0; c < 2 * n; c++) aug[r][c] -= f * aug[i][c];
    }
  }
  return aug.map((row) => row.slice(n));
}

export function matRref(A: Matrix): { rref: Matrix; rank: number } {
  const M = A.map((r) => [...r]);
  const rows = M.length;
  const cols = M[0].length;
  let lead = 0;
  let rank = 0;
  for (let r = 0; r < rows && lead < cols; r++) {
    let i = r;
    while (Math.abs(M[i][lead]) < 1e-12) {
      i++;
      if (i === rows) {
        i = r;
        lead++;
        if (lead === cols) return { rref: M, rank };
      }
    }
    [M[i], M[r]] = [M[r], M[i]];
    const lv = M[r][lead];
    for (let c = 0; c < cols; c++) M[r][c] /= lv;
    for (let j = 0; j < rows; j++) {
      if (j === r) continue;
      const f = M[j][lead];
      for (let c = 0; c < cols; c++) M[j][c] -= f * M[r][c];
    }
    rank++;
    lead++;
  }
  return { rref: M, rank };
}

export function solveLinearSystem(A: Matrix, b: number[]): number[] | null {
  const inv = matInverse(A);
  if (!inv) return null;
  return inv.map((row) => row.reduce((sum, val, c) => sum + val * b[c], 0));
}

/* ==================== EQUATIONS & STATISTICS ==================== */

export function solveQuadratic(a: number, b: number, c: number): Complex[] {
  if (Math.abs(a) < 1e-14) {
    if (Math.abs(b) < 1e-14) return [];
    return [{ re: -c / b, im: 0 }];
  }
  const disc = b * b - 4 * a * c;
  if (disc >= 0) {
    const s = Math.sqrt(disc);
    return [
      { re: (-b + s) / (2 * a), im: 0 },
      { re: (-b - s) / (2 * a), im: 0 },
    ];
  }
  const s = Math.sqrt(-disc);
  return [
    { re: -b / (2 * a), im: s / (2 * a) },
    { re: -b / (2 * a), im: -s / (2 * a) },
  ];
}

export function solveCubic(a: number, b: number, c: number, d: number): Complex[] {
  if (Math.abs(a) < 1e-14) return solveQuadratic(b, c, d);
  const A = b / a;
  const B = c / a;
  const C = d / a;
  const p = B - (A * A) / 3;
  const q = (2 * A * A * A) / 27 - (A * B) / 3 + C;
  const disc = (q * q) / 4 + (p * p * p) / 27;
  const shift = -A / 3;

  if (disc > 1e-12) {
    const s = Math.sqrt(disc);
    const u = Math.cbrt(-q / 2 + s);
    const v = Math.cbrt(-q / 2 - s);
    const r1 = u + v + shift;
    const realPart = -(u + v) / 2 + shift;
    const imagPart = ((u - v) * Math.sqrt(3)) / 2;
    return [
      { re: r1, im: 0 },
      { re: realPart, im: imagPart },
      { re: realPart, im: -imagPart },
    ];
  }

  if (Math.abs(p) < 1e-14 && Math.abs(q) < 1e-14) {
    return [{ re: shift, im: 0 }, { re: shift, im: 0 }, { re: shift, im: 0 }];
  }

  const rho = Math.sqrt((-p * p * p) / 27);
  const phi = Math.acos(Math.max(-1, Math.min(1, -q / (2 * rho))));
  const m = 2 * Math.cbrt(rho);
  return [
    { re: m * Math.cos(phi / 3) + shift, im: 0 },
    { re: m * Math.cos((phi + 2 * Math.PI) / 3) + shift, im: 0 },
    { re: m * Math.cos((phi + 4 * Math.PI) / 3) + shift, im: 0 },
  ];
}

export interface StatsSummary {
  n: number;
  sum: number;
  sumSq: number;
  mean: number;
  median: number;
  mode: string;
  min: number;
  q1: number;
  q3: number;
  iqr: number;
  max: number;
  sampleStd: number;
  popStd: number;
  sampleVar: number;
  popVar: number;
}

function medianSorted(arr: number[]): number {
  const m = Math.floor(arr.length / 2);
  return arr.length % 2 === 0 ? (arr[m - 1] + arr[m]) / 2 : arr[m];
}

export function computeStats(values: number[]): StatsSummary {
  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;
  const sum = sorted.reduce((s, v) => s + v, 0);
  const sumSq = sorted.reduce((s, v) => s + v * v, 0);
  const mean = sum / n;
  const median = medianSorted(sorted);
  const mid = Math.floor(n / 2);
  const lower = sorted.slice(0, mid);
  const upper = n % 2 === 0 ? sorted.slice(mid) : sorted.slice(mid + 1);
  const q1 = lower.length > 0 ? medianSorted(lower) : sorted[0];
  const q3 = upper.length > 0 ? medianSorted(upper) : sorted[n - 1];
  const popVar = sorted.reduce((s, v) => s + (v - mean) ** 2, 0) / n;
  const sampleVar = n > 1 ? sorted.reduce((s, v) => s + (v - mean) ** 2, 0) / (n - 1) : 0;

  const counts = new Map<number, number>();
  let maxCount = 0;
  for (const v of sorted) {
    const c = (counts.get(v) ?? 0) + 1;
    counts.set(v, c);
    if (c > maxCount) maxCount = c;
  }
  const modes = maxCount > 1
    ? [...counts.entries()].filter(([, c]) => c === maxCount).map(([v]) => String(v))
    : [];

  return {
    n,
    sum,
    sumSq,
    mean,
    median,
    mode: modes.length > 0 ? modes.join(', ') : 'None (all unique)',
    min: sorted[0],
    q1,
    q3,
    iqr: q3 - q1,
    max: sorted[n - 1],
    popVar,
    sampleVar,
    popStd: Math.sqrt(popVar),
    sampleStd: Math.sqrt(sampleVar),
  };
}

export interface LinearRegressionResult {
  slope: number;
  intercept: number;
  r: number;
  rSquared: number;
}

export function computeLinearRegression(
  xs: number[],
  ys: number[]
): LinearRegressionResult {
  const n = Math.min(xs.length, ys.length);
  const mx = xs.slice(0, n).reduce((s, v) => s + v, 0) / n;
  const my = ys.slice(0, n).reduce((s, v) => s + v, 0) / n;
  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  for (let i = 0; i < n; i++) {
    const dx = xs[i] - mx;
    const dy = ys[i] - my;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
  }
  const slope = sxx === 0 ? 0 : sxy / sxx;
  const intercept = my - slope * mx;
  const r = sxx === 0 || syy === 0 ? 0 : sxy / Math.sqrt(sxx * syy);
  return { slope, intercept, r, rSquared: r * r };
}
