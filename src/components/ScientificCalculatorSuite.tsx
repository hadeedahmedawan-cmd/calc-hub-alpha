import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  BarChart3,
  Binary,
  Calculator,
  Check,
  Copy,
  Delete,
  History,
  LayoutGrid,
  Play,
  Sigma,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  AngleMode,
  Complex,
  Matrix,
  PHYSICAL_CONSTANTS,
  cAbs,
  cAdd,
  cArg,
  cConj,
  cCos,
  cDiv,
  cExp,
  cLn,
  cMul,
  cPow,
  cSin,
  cSqrt,
  cSub,
  compileExpression,
  computeLinearRegression,
  computeStats,
  evalAst,
  evaluateExpression,
  findRoots,
  formatComplex,
  formatSciNumber,
  matAdd,
  matDet,
  matInverse,
  matMul,
  matRref,
  matSub,
  matTrace,
  matTranspose,
  numericalDerivative,
  numericalIntegral,
  numericalLimit,
  numericalSecondDerivative,
  solveCubic,
  solveLinearSystem,
  solveQuadratic,
  toFraction,
} from '@/lib/sciMathEngine';
import { SciGraphCanvas } from '@/components/SciGraphCanvas';

type WorkspaceTab =
  | 'scientific'
  | 'graphing'
  | 'calculus'
  | 'complex-matrix'
  | 'equations-stats'
  | 'programmer';

interface HistoryItem {
  id: string;
  expr: string;
  result: string;
  numeric: number;
  angleMode: AngleMode;
}

const DEFAULT_MAT_A: Matrix = [
  [2, 1, 0, 0],
  [1, 3, -1, 0],
  [0, -1, 4, 2],
  [0, 0, 1, 3],
];

const DEFAULT_MAT_B: Matrix = [
  [1, 0, 2, 0],
  [0, 2, 1, 0],
  [3, 1, 1, 1],
  [1, 0, 2, 1],
];

function parseNumberList(raw: string): number[] {
  return raw
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isFinite(n));
}

function formatMatCell(n: number): string {
  if (Math.abs(n) < 1e-11) return '0';
  return String(Number(n.toPrecision(6)));
}

export const ScientificCalculatorSuite: React.FC = () => {
  const [tab, setTab] = useState<WorkspaceTab>('scientific');
  const [angleMode, setAngleMode] = useState<AngleMode>('DEG');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // ==================== SCIENTIFIC STATE ====================
  const [expr, setExpr] = useState('2*sin(45) + log(100) + sqrt(16)');
  const [ans, setAns] = useState<number>(0);
  const [memory, setMemory] = useState<number>(0);
  const [secondFn, setSecondFn] = useState(false);
  const [showFraction, setShowFraction] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [histCursor, setHistCursor] = useState<number>(-1);
  const [evalError, setEvalError] = useState<string | null>(null);
  const [graphSeed, setGraphSeed] = useState<string>('sin(x) + 0.3*x');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const liveEval = useMemo(() => {
    if (!expr.trim()) return { ok: false as const, value: 0, text: '' };
    try {
      const val = evaluateExpression(expr, { ans, M: memory }, angleMode);
      return { ok: true as const, value: val, text: formatSciNumber(val) };
    } catch {
      return { ok: false as const, value: 0, text: '' };
    }
  }, [expr, ans, memory, angleMode]);

  const fractionText = useMemo(() => {
    if (!showFraction || !liveEval.ok) return null;
    return toFraction(liveEval.value);
  }, [showFraction, liveEval]);

  const insertToken = (token: string, cursorOffset = 0) => {
    setEvalError(null);
    const el = inputRef.current;
    if (!el) {
      setExpr((prev) => prev + token);
      return;
    }
    const start = el.selectionStart ?? expr.length;
    const end = el.selectionEnd ?? expr.length;
    const next = expr.slice(0, start) + token + expr.slice(end);
    setExpr(next);
    const pos = start + token.length + cursorOffset;
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(pos, pos);
    }, 0);
  };

  const handleEvaluate = () => {
    try {
      const val = evaluateExpression(expr, { ans, M: memory }, angleMode);
      const formatted = formatSciNumber(val);
      setEvalError(null);
      if (Number.isFinite(val)) {
        setAns(val);
      }
      setHistory((prev) => [
        {
          id: `${Date.now()}-${Math.random()}`,
          expr,
          result: formatted,
          numeric: val,
          angleMode,
        },
        ...prev.slice(0, 24),
      ]);
      setHistCursor(-1);
    } catch (err) {
      setEvalError(err instanceof Error ? err.message : 'Invalid expression');
    }
  };

  const handleBackspace = () => {
    setEvalError(null);
    const el = inputRef.current;
    if (!el) {
      setExpr((p) => p.slice(0, -1));
      return;
    }
    const start = el.selectionStart ?? expr.length;
    const end = el.selectionEnd ?? expr.length;
    if (start !== end) {
      setExpr(expr.slice(0, start) + expr.slice(end));
      setTimeout(() => {
        el.focus();
        el.setSelectionRange(start, start);
      }, 0);
    } else if (start > 0) {
      setExpr(expr.slice(0, start - 1) + expr.slice(start));
      setTimeout(() => {
        el.focus();
        el.setSelectionRange(start - 1, start - 1);
      }, 0);
    }
  };

  const handleSciKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleEvaluate();
    } else if (e.key === 'ArrowUp' && history.length > 0) {
      e.preventDefault();
      const nextIdx = Math.min(history.length - 1, histCursor + 1);
      setHistCursor(nextIdx);
      setExpr(history[nextIdx].expr);
    } else if (e.key === 'ArrowDown' && histCursor >= 0) {
      e.preventDefault();
      const nextIdx = histCursor - 1;
      setHistCursor(nextIdx);
      if (nextIdx >= 0) setExpr(history[nextIdx].expr);
    }
  };

  const copyText = (text: string, id: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1400);
    }
  };

  // ==================== CALCULUS STATE ====================
  const [calcExpr, setCalcExpr] = useState('x^3 * sin(x) + 2*x');
  const [derivPoint, setDerivPoint] = useState('1.5');
  const [intLower, setIntLower] = useState('0');
  const [intUpper, setIntUpper] = useState('3.14159265359');
  const [limitPoint, setLimitPoint] = useState('0');
  const [limitExpr, setLimitExpr] = useState('sin(x)/x');
  const [seriesExpr, setSeriesExpr] = useState('1/k^2');
  const [seriesStart, setSeriesStart] = useState('1');
  const [seriesEnd, setSeriesEnd] = useState('100');
  const [rootA, setRootA] = useState('-5');
  const [rootB, setRootB] = useState('5');

  const calculusResults = useMemo(() => {
    let fn: ((x: number) => number) | null = null;
    let fnErr: string | null = null;
    try {
      const ast = compileExpression(calcExpr);
      fn = (x: number) => evalAst(ast, { x }, angleMode);
    } catch (e) {
      fnErr = e instanceof Error ? e.message : 'Invalid f(x)';
    }

    let deriv1 = NaN;
    let deriv2 = NaN;
    let fx0 = NaN;
    if (fn) {
      try {
        const x0 = evaluateExpression(derivPoint || '0', {}, angleMode);
        fx0 = fn(x0);
        deriv1 = numericalDerivative(fn, x0);
        deriv2 = numericalSecondDerivative(fn, x0);
      } catch {
        // leave NaN
      }
    }

    let integralVal = NaN;
    if (fn) {
      try {
        const a = evaluateExpression(intLower || '0', {}, angleMode);
        const b = evaluateExpression(intUpper || '1', {}, angleMode);
        integralVal = numericalIntegral(fn, a, b);
      } catch {
        // leave NaN
      }
    }

    let roots: number[] = [];
    if (fn) {
      try {
        const a = evaluateExpression(rootA || '-5', {}, angleMode);
        const b = evaluateExpression(rootB || '5', {}, angleMode);
        roots = findRoots(fn, a, b, 500);
      } catch {
        roots = [];
      }
    }

    let limRes: ReturnType<typeof numericalLimit> | null = null;
    let limErr: string | null = null;
    try {
      const lAst = compileExpression(limitExpr);
      const pt = evaluateExpression(limitPoint || '0', {}, angleMode);
      limRes = numericalLimit((x) => evalAst(lAst, { x }, angleMode), pt);
    } catch (e) {
      limErr = e instanceof Error ? e.message : 'Invalid limit expression';
    }

    let sumVal = NaN;
    let prodVal = NaN;
    let seriesErr: string | null = null;
    try {
      const sAst = compileExpression(seriesExpr);
      const lo = Math.round(Number(seriesStart));
      const hi = Math.round(Number(seriesEnd));
      if (hi - lo > 50000) {
        seriesErr = 'Max 50,000 terms supported';
      } else if (hi >= lo) {
        let s = 0;
        let p = 1;
        for (let k = lo; k <= hi; k++) {
          const val = evalAst(sAst, { k, n: k, x: k }, angleMode);
          s += val;
          p *= val;
        }
        sumVal = s;
        prodVal = p;
      }
    } catch (e) {
      seriesErr = e instanceof Error ? e.message : 'Invalid series expression';
    }

    return {
      fnErr,
      fx0,
      deriv1,
      deriv2,
      integralVal,
      roots,
      limRes,
      limErr,
      sumVal,
      prodVal,
      seriesErr,
    };
  }, [
    calcExpr,
    derivPoint,
    intLower,
    intUpper,
    rootA,
    rootB,
    limitExpr,
    limitPoint,
    seriesExpr,
    seriesStart,
    seriesEnd,
    angleMode,
  ]);

  // ==================== COMPLEX & MATRIX STATE ====================
  const [cmSubTab, setCmSubTab] = useState<'complex' | 'matrix'>('complex');
  const [z1Re, setZ1Re] = useState('3');
  const [z1Im, setZ1Im] = useState('4');
  const [z2Re, setZ2Re] = useState('1');
  const [z2Im, setZ2Im] = useState('-2');

  const complexOps = useMemo(() => {
    const z1: Complex = { re: Number(z1Re) || 0, im: Number(z1Im) || 0 };
    const z2: Complex = { re: Number(z2Re) || 0, im: Number(z2Im) || 0 };
    const r1 = cAbs(z1);
    const theta1 = (cArg(z1) * 180) / Math.PI;
    return {
      z1,
      z2,
      polar1: `${formatSciNumber(r1)} ∠ ${formatSciNumber(theta1)}°`,
      conj1: formatComplex(cConj(z1)),
      add: formatComplex(cAdd(z1, z2)),
      sub: formatComplex(cSub(z1, z2)),
      mul: formatComplex(cMul(z1, z2)),
      div: cAbs(z2) === 0 ? 'Undefined (÷0)' : formatComplex(cDiv(z1, z2)),
      pow: formatComplex(cPow(z1, z2)),
      sqrt1: formatComplex(cSqrt(z1)),
      exp1: formatComplex(cExp(z1)),
      ln1: r1 === 0 ? 'Undefined' : formatComplex(cLn(z1)),
      sin1: formatComplex(cSin(z1)),
      cos1: formatComplex(cCos(z1)),
    };
  }, [z1Re, z1Im, z2Re, z2Im]);

  const [matSize, setMatSize] = useState<2 | 3 | 4>(3);
  const [matA, setMatA] = useState<Matrix>(DEFAULT_MAT_A);
  const [matB, setMatB] = useState<Matrix>(DEFAULT_MAT_B);
  const [vecB, setVecB] = useState<number[]>([5, 4, 9, 2]);
  const [matOp, setMatOp] = useState<
    'add' | 'sub' | 'mul' | 'invA' | 'transA' | 'rrefA' | 'solveAxb'
  >('invA');

  const matrixResult = useMemo(() => {
    const A = matA.slice(0, matSize).map((row) => row.slice(0, matSize));
    const B = matB.slice(0, matSize).map((row) => row.slice(0, matSize));
    const b = vecB.slice(0, matSize);

    const detA = matDet(A);
    const traceA = matTrace(A);
    const rrefInfo = matRref(A);

    let resultMatrix: Matrix | null = null;
    let vectorSol: number[] | null = null;
    let msg: string | null = null;

    if (matOp === 'add') resultMatrix = matAdd(A, B);
    else if (matOp === 'sub') resultMatrix = matSub(A, B);
    else if (matOp === 'mul') resultMatrix = matMul(A, B);
    else if (matOp === 'transA') resultMatrix = matTranspose(A);
    else if (matOp === 'rrefA') resultMatrix = rrefInfo.rref;
    else if (matOp === 'invA') {
      resultMatrix = matInverse(A);
      if (!resultMatrix) msg = 'Matrix A is singular (det = 0), so A⁻¹ does not exist.';
    } else if (matOp === 'solveAxb') {
      vectorSol = solveLinearSystem(A, b);
      if (!vectorSol) msg = 'System Ax = b has no unique solution (det(A) = 0).';
    }

    return { detA, traceA, rankA: rrefInfo.rank, resultMatrix, vectorSol, msg };
  }, [matA, matB, vecB, matSize, matOp]);

  // ==================== EQUATIONS & STATS STATE ====================
  const [eqSubTab, setEqSubTab] = useState<'equations' | 'stats'>('equations');
  const [quadA, setQuadA] = useState('1');
  const [quadB, setQuadB] = useState('-5');
  const [quadC, setQuadC] = useState('6');

  const [cubA, setCubA] = useState('1');
  const [cubB, setCubB] = useState('-6');
  const [cubC, setCubC] = useState('11');
  const [cubD, setCubD] = useState('-6');

  const [sys, setSys] = useState({ a1: '2', b1: '3', c1: '8', a2: '5', b2: '-1', c2: '3' });

  const eqResults = useMemo(() => {
    const qa = Number(quadA) || 0;
    const qb = Number(quadB) || 0;
    const qc = Number(quadC) || 0;
    const qRoots = solveQuadratic(qa, qb, qc);
    const qDisc = qb * qb - 4 * qa * qc;
    const vx = qa !== 0 ? -qb / (2 * qa) : NaN;
    const vy = qa !== 0 ? qa * vx * vx + qb * vx + qc : NaN;

    const cRoots = solveCubic(
      Number(cubA) || 0,
      Number(cubB) || 0,
      Number(cubC) || 0,
      Number(cubD) || 0
    );

    const linSol = solveLinearSystem(
      [
        [Number(sys.a1) || 0, Number(sys.b1) || 0],
        [Number(sys.a2) || 0, Number(sys.b2) || 0],
      ],
      [Number(sys.c1) || 0, Number(sys.c2) || 0]
    );

    return { qRoots, qDisc, vx, vy, cRoots, linSol };
  }, [quadA, quadB, quadC, cubA, cubB, cubC, cubD, sys]);

  const [statsXRaw, setStatsXRaw] = useState('12, 15, 18, 22, 22, 25, 29, 34, 40');
  const [statsYRaw, setStatsYRaw] = useState('24, 31, 35, 42, 44, 51, 58, 69, 78');

  const statsResults = useMemo(() => {
    const xs = parseNumberList(statsXRaw);
    const ys = parseNumberList(statsYRaw);
    const summary = xs.length > 0 ? computeStats(xs) : null;
    const regression =
      xs.length >= 2 && ys.length >= 2 ? computeLinearRegression(xs, ys) : null;
    return { xs, ys, summary, regression };
  }, [statsXRaw, statsYRaw]);

  // ==================== PROGRAMMER / BASE-N STATE ====================
  const [baseInt, setBaseInt] = useState<bigint>(BigInt(255));
  const [baseErr, setBaseErr] = useState<string | null>(null);
  const [bitB, setBitB] = useState('15');
  const [constFilter, setConstFilter] = useState('');

  const updateBaseValue = (raw: string, radix: 10 | 16 | 2 | 8) => {
    const clean = raw.trim().replace(/^0[xbo]/i, '');
    if (!clean) {
      setBaseInt(BigInt(0));
      setBaseErr(null);
      return;
    }
    try {
      const prefix = radix === 16 ? '0x' : radix === 2 ? '0b' : radix === 8 ? '0o' : '';
      const neg = clean.startsWith('-');
      const body = neg ? clean.slice(1) : clean;
      if (!body) {
        setBaseInt(BigInt(0));
        return;
      }
      const val = prefix ? BigInt(prefix + body) : BigInt(body);
      setBaseInt(neg ? -val : val);
      setBaseErr(null);
    } catch {
      setBaseErr(`Invalid base-${radix} integer`);
    }
  };

  const bitwiseOps = useMemo(() => {
    let bVal = BigInt(0);
    try {
      bVal = BigInt(Math.trunc(Number(bitB) || 0));
    } catch {
      bVal = BigInt(0);
    }
    const mask32 = BigInt('0xFFFFFFFF');
    const a32 = BigInt.asUintN(32, baseInt);
    const b32 = BigInt.asUintN(32, bVal);
    return {
      and: (baseInt & bVal).toString(),
      or: (baseInt | bVal).toString(),
      xor: (baseInt ^ bVal).toString(),
      not32: ((~a32) & mask32).toString(),
      shl: (baseInt << BigInt(1)).toString(),
      shr: (baseInt >> BigInt(1)).toString(),
      hex32: a32.toString(16).toUpperCase(),
      bVal: b32.toString(),
    };
  }, [baseInt, bitB]);

  const filteredConstants = useMemo(() => {
    const q = constFilter.trim().toLowerCase();
    if (!q) return PHYSICAL_CONSTANTS;
    return PHYSICAL_CONSTANTS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.key.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [constFilter]);

  const tabs: { id: WorkspaceTab; label: string; icon: React.ReactNode }[] = [
    { id: 'scientific', label: 'Scientific', icon: <Calculator className="w-4 h-4" /> },
    { id: 'graphing', label: 'Graphing', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'calculus', label: 'Calculus', icon: <Sigma className="w-4 h-4" /> },
    { id: 'complex-matrix', label: 'Complex & Matrix', icon: <LayoutGrid className="w-4 h-4" /> },
    { id: 'equations-stats', label: 'Equations & Stats', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'programmer', label: 'Base-N & Constants', icon: <Binary className="w-4 h-4" /> },
  ];

  const keypadButtons: {
    label: string;
    altLabel?: string;
    insert: string;
    altInsert?: string;
    offset?: number;
    altOffset?: number;
    variant?: 'num' | 'op' | 'fn' | 'accent';
  }[] = [
    { label: 'sin', altLabel: 'asin', insert: 'sin()', altInsert: 'asin()', offset: -1, altOffset: -1, variant: 'fn' },
    { label: 'cos', altLabel: 'acos', insert: 'cos()', altInsert: 'acos()', offset: -1, altOffset: -1, variant: 'fn' },
    { label: 'tan', altLabel: 'atan', insert: 'tan()', altInsert: 'atan()', offset: -1, altOffset: -1, variant: 'fn' },
    { label: 'ln', altLabel: 'eˣ', insert: 'ln()', altInsert: 'exp()', offset: -1, altOffset: -1, variant: 'fn' },
    { label: 'log', altLabel: '10ˣ', insert: 'log()', altInsert: '10^', offset: -1, altOffset: 0, variant: 'fn' },
    { label: 'x²', altLabel: 'sinh', insert: '^2', altInsert: 'sinh()', offset: 0, altOffset: -1, variant: 'fn' },
    { label: 'x³', altLabel: 'cosh', insert: '^3', altInsert: 'cosh()', offset: 0, altOffset: -1, variant: 'fn' },
    { label: 'xʸ', altLabel: 'tanh', insert: '^', altInsert: 'tanh()', offset: 0, altOffset: -1, variant: 'fn' },
    { label: '√', altLabel: '∛', insert: 'sqrt()', altInsert: 'cbrt()', offset: -1, altOffset: -1, variant: 'fn' },
    { label: 'n!', altLabel: 'Γ(x)', insert: '!', altInsert: 'gamma()', offset: 0, altOffset: -1, variant: 'fn' },

    { label: 'π', altLabel: 'τ', insert: 'pi', altInsert: 'tau', variant: 'fn' },
    { label: 'e', altLabel: 'φ', insert: 'e', altInsert: 'phi', variant: 'fn' },
    { label: '(', altLabel: 'nCr', insert: '(', altInsert: 'nCr(,)', offset: 0, altOffset: -2, variant: 'fn' },
    { label: ')', altLabel: 'nPr', insert: ')', altInsert: 'nPr(,)', offset: 0, altOffset: -2, variant: 'fn' },
    { label: '|x|', altLabel: 'mod', insert: 'abs()', altInsert: 'mod(,)', offset: -1, altOffset: -2, variant: 'fn' },

    { label: '7', insert: '7', variant: 'num' },
    { label: '8', insert: '8', variant: 'num' },
    { label: '9', insert: '9', variant: 'num' },
    { label: '÷', insert: '/', variant: 'op' },
    { label: '%', altLabel: '1/x', insert: '%', altInsert: '1/()', offset: 0, altOffset: -1, variant: 'op' },

    { label: '4', insert: '4', variant: 'num' },
    { label: '5', insert: '5', variant: 'num' },
    { label: '6', insert: '6', variant: 'num' },
    { label: '×', insert: '*', variant: 'op' },
    { label: 'EE', altLabel: 'log₂', insert: 'e', altInsert: 'log2()', offset: 0, altOffset: -1, variant: 'op' },

    { label: '1', insert: '1', variant: 'num' },
    { label: '2', insert: '2', variant: 'num' },
    { label: '3', insert: '3', variant: 'num' },
    { label: '−', insert: '-', variant: 'op' },
    { label: 'ANS', insert: 'ans', variant: 'op' },

    { label: '0', insert: '0', variant: 'num' },
    { label: '.', insert: '.', variant: 'num' },
    { label: 'x', altLabel: 'y', insert: 'x', altInsert: 'y', variant: 'fn' },
    { label: '+', insert: '+', variant: 'op' },
    { label: '=', insert: '=', variant: 'accent' },
  ];

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Top Mode Navigation & Global Angle Mode */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 sm:p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60">
        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                tab === item.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="inline-flex items-center gap-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 p-1">
          {(['DEG', 'RAD', 'GRAD'] as AngleMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setAngleMode(mode)}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-colors ${
                angleMode === mode
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {/* ==================== TAB 1: SCIENTIFIC ==================== */}
        {tab === 'scientific' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 space-y-4">
              {/* Dual-Line Display */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-950 text-slate-100 p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                      {angleMode}
                    </span>
                    {memory !== 0 && (
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                        M = {formatSciNumber(memory)}
                      </span>
                    )}
                    <span>ANS = {formatSciNumber(ans)}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setShowFraction((f) => !f)}
                      className={`px-2 py-0.5 rounded border text-[11px] inline-flex items-center gap-1 transition-colors ${
                        showFraction
                          ? 'border-emerald-400 text-emerald-300 bg-emerald-500/15'
                          : 'border-slate-700 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <ArrowLeftRight className="w-3 h-3" /> S↔D
                    </button>
                    {/\bx\b/.test(expr) && (
                      <button
                        type="button"
                        onClick={() => {
                          setGraphSeed(expr);
                          setTab('graphing');
                        }}
                        className="px-2 py-0.5 rounded border border-blue-500/60 text-blue-300 hover:bg-blue-500/20 inline-flex items-center gap-1"
                      >
                        <TrendingUp className="w-3 h-3" /> Plot f(x)
                      </button>
                    )}
                    {liveEval.ok && (
                      <button
                        type="button"
                        onClick={() => copyText(liveEval.text, 'sci-ans')}
                        className="px-2 py-0.5 rounded border border-slate-700 text-slate-300 hover:border-slate-500 inline-flex items-center gap-1"
                      >
                        {copiedId === 'sci-ans' ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        Copy
                      </button>
                    )}
                  </div>
                </div>

                <input
                  ref={inputRef}
                  type="text"
                  value={expr}
                  onChange={(e) => {
                    setExpr(e.target.value);
                    setEvalError(null);
                  }}
                  onKeyDown={handleSciKeyDown}
                  placeholder="Type any expression, e.g. 2*sin(45) + ln(10)..."
                  aria-label="Scientific expression input"
                  className="w-full bg-transparent text-lg sm:text-xl font-mono text-slate-100 placeholder:text-slate-600 focus:outline-none"
                />

                <div className="pt-2 border-t border-slate-800 flex items-baseline justify-between gap-2 min-h-[2.25rem]">
                  {evalError ? (
                    <span className="text-sm font-mono text-rose-400">{evalError}</span>
                  ) : liveEval.ok ? (
                    <>
                      <span className="text-xs font-mono text-slate-500">=</span>
                      <div className="text-right">
                        <span className="text-2xl sm:text-3xl font-mono font-bold text-emerald-400 break-all">
                          {fractionText ?? liveEval.text}
                        </span>
                        {fractionText && (
                          <span className="block text-xs font-mono text-slate-400">
                            Decimal: {liveEval.text}
                          </span>
                        )}
                      </div>
                    </>
                  ) : (
                    <span className="text-xs font-mono text-slate-500">
                      Press Enter or = to evaluate (supports x for Graphing)
                    </span>
                  )}
                </div>
              </div>

              {/* Control & Memory Strip */}
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                <button
                  type="button"
                  onClick={() => setSecondFn((s) => !s)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                    secondFn
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  2nd
                </button>
                <button
                  type="button"
                  onClick={() => setMemory(0)}
                  className="py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  MC
                </button>
                <button
                  type="button"
                  onClick={() => insertToken('M')}
                  className="py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  MR
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (liveEval.ok && Number.isFinite(liveEval.value)) {
                      setMemory((m) => m + liveEval.value);
                    }
                  }}
                  className="py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  M+
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (liveEval.ok && Number.isFinite(liveEval.value)) {
                      setMemory((m) => m - liveEval.value);
                    }
                  }}
                  className="py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  M−
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (liveEval.ok && Number.isFinite(liveEval.value)) {
                      setMemory(liveEval.value);
                    }
                  }}
                  className="py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  MS
                </button>
                <button
                  type="button"
                  onClick={handleBackspace}
                  aria-label="Backspace"
                  className="py-2 rounded-xl text-xs font-semibold bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 inline-flex items-center justify-center"
                >
                  <Delete className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExpr('');
                    setEvalError(null);
                  }}
                  className="py-2 rounded-xl text-xs font-bold bg-rose-500 text-white hover:bg-rose-600"
                >
                  AC
                </button>
              </div>

              {/* Main Scientific Keypad */}
              <div className="grid grid-cols-5 gap-2">
                {keypadButtons.map((btn, i) => {
                  const text = secondFn && btn.altLabel ? btn.altLabel : btn.label;
                  const ins = secondFn && btn.altInsert !== undefined ? btn.altInsert : btn.insert;
                  const off = secondFn && btn.altOffset !== undefined ? btn.altOffset : btn.offset ?? 0;

                  const baseCls =
                    btn.variant === 'accent'
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm'
                      : btn.variant === 'num'
                        ? 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold'
                        : btn.variant === 'op'
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-bold'
                          : 'bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-200/70 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 font-medium border border-slate-200/70 dark:border-slate-700/60';

                  return (
                    <button
                      key={`${btn.label}-${i}`}
                      type="button"
                      onClick={() => {
                        if (btn.insert === '=') handleEvaluate();
                        else insertToken(ins, off);
                      }}
                      className={`py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-mono transition-colors ${baseCls}`}
                    >
                      {text}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* History Tape */}
            <div className="lg:col-span-4 flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold flex items-center gap-1.5">
                  <History className="w-4 h-4 text-emerald-500" /> Calculation Tape
                </h3>
                {history.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setHistory([])}
                    className="text-xs text-slate-500 hover:text-rose-500 inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-8 text-xs text-slate-500 dark:text-slate-400 space-y-2">
                  <p>Press <strong>Enter</strong> or <strong>=</strong> to save calculations to your tape.</p>
                  <p className="font-mono text-[11px] bg-white dark:bg-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
                    Try: nCr(10, 3) · 2*pi*5 · 5!
                  </p>
                </div>
              ) : (
                <div className="space-y-2 overflow-y-auto max-h-[420px] pr-1">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1"
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <span>{item.angleMode}</span>
                        <button
                          type="button"
                          onClick={() => setExpr(item.expr)}
                          className="text-emerald-600 dark:text-emerald-400 hover:underline"
                        >
                          Reuse expr
                        </button>
                      </div>
                      <p className="text-xs font-mono text-slate-600 dark:text-slate-300 break-all">
                        {item.expr}
                      </p>
                      <button
                        type="button"
                        onClick={() => insertToken(item.result)}
                        className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400 hover:underline break-all text-left"
                      >
                        = {item.result}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: GRAPHING ==================== */}
        {tab === 'graphing' && (
          <SciGraphCanvas angleMode={angleMode} initialExpr={graphSeed} />
        )}

        {/* ==================== TAB 3: CALCULUS ==================== */}
        {tab === 'calculus' && (
          <div className="space-y-5">
            {/* Shared f(x) input */}
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-bold">
                  Function f(x) for Derivative, Integral &amp; Root Finder
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setGraphSeed(calcExpr);
                    setTab('graphing');
                  }}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 inline-flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5" /> Plot f(x) in Grapher
                </button>
              </div>
              <input
                type="text"
                value={calcExpr}
                onChange={(e) => setCalcExpr(e.target.value)}
                className="w-full px-3 py-2 text-base font-mono rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
              {calculusResults.fnErr && (
                <p className="text-xs text-rose-500 font-medium">{calculusResults.fnErr}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Derivatives & Tangent */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-bold text-sm">Derivatives (5-Point High Precision)</h3>
                <div>
                  <label className="text-xs text-slate-500">Evaluate at x =</label>
                  <input
                    type="text"
                    value={derivPoint}
                    onChange={(e) => setDerivPoint(e.target.value)}
                    className="w-full mt-1 px-3 py-1.5 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                    <span className="block text-slate-400 text-[10px]">f(x)</span>
                    <span className="font-bold text-sm">
                      {formatSciNumber(calculusResults.fx0)}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">
                    <span className="block text-emerald-600 dark:text-emerald-400 text-[10px]">
                      f&prime;(x)
                    </span>
                    <span className="font-bold text-sm text-emerald-700 dark:text-emerald-300">
                      {formatSciNumber(calculusResults.deriv1)}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/40">
                    <span className="block text-purple-600 dark:text-purple-400 text-[10px]">
                      f&Prime;(x)
                    </span>
                    <span className="font-bold text-sm text-purple-700 dark:text-purple-300">
                      {formatSciNumber(calculusResults.deriv2)}
                    </span>
                  </div>
                </div>
                {Number.isFinite(calculusResults.fx0) &&
                  Number.isFinite(calculusResults.deriv1) && (
                    <div className="text-xs font-mono p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300">
                      Tangent line: y = {formatSciNumber(calculusResults.deriv1)}·(x −{' '}
                      {derivPoint}) + {formatSciNumber(calculusResults.fx0)}
                    </div>
                  )}
              </div>

              {/* Definite Integral */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-bold text-sm">Definite Integral ∫ₐᵇ f(x) dx (Adaptive Simpson)</h3>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-xs text-slate-500">Lower bound a</label>
                    <input
                      type="text"
                      value={intLower}
                      onChange={(e) => setIntLower(e.target.value)}
                      className="w-full mt-1 px-3 py-1.5 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">Upper bound b</label>
                    <input
                      type="text"
                      value={intUpper}
                      onChange={(e) => setIntUpper(e.target.value)}
                      className="w-full mt-1 px-3 py-1.5 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 font-mono">
                  <span className="block text-[11px] text-emerald-600 dark:text-emerald-400">
                    Definite Integral Result
                  </span>
                  <span className="text-xl font-bold text-emerald-700 dark:text-emerald-300">
                    {formatSciNumber(calculusResults.integralVal)}
                  </span>
                </div>
              </div>

              {/* Limit Estimator */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-bold text-sm">Limit Estimator lim (x → a)</h3>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="text-xs text-slate-500">Expression</label>
                    <input
                      type="text"
                      value={limitExpr}
                      onChange={(e) => setLimitExpr(e.target.value)}
                      className="w-full mt-1 px-2.5 py-1.5 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">x → a</label>
                    <input
                      type="text"
                      value={limitPoint}
                      onChange={(e) => setLimitPoint(e.target.value)}
                      className="w-full mt-1 px-2.5 py-1.5 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                </div>
                {calculusResults.limErr ? (
                  <p className="text-xs text-rose-500">{calculusResults.limErr}</p>
                ) : (
                  calculusResults.limRes && (
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 font-mono text-xs space-y-1">
                      <div>
                        <span className="text-slate-400">Limit: </span>
                        <strong className="text-base text-emerald-600 dark:text-emerald-400">
                          {calculusResults.limRes.status === 'finite' &&
                          calculusResults.limRes.value !== null
                            ? formatSciNumber(calculusResults.limRes.value)
                            : calculusResults.limRes.status === 'diverges'
                              ? 'Diverges (±∞)'
                              : 'Does not exist (L⁻ ≠ L⁺)'}
                        </strong>
                      </div>
                      <div className="text-slate-500">
                        Left L⁻ = {formatSciNumber(calculusResults.limRes.left)} · Right L⁺ ={' '}
                        {formatSciNumber(calculusResults.limRes.right)}
                      </div>
                    </div>
                  )
                )}
              </div>

              {/* Summation, Product & Root Finder */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                <h3 className="font-bold text-sm">Summation Σ, Product Π &amp; Root Finder</h3>
                <div className="grid grid-cols-4 gap-2">
                  <div className="col-span-2">
                    <label className="text-xs text-slate-500">Term f(k)</label>
                    <input
                      type="text"
                      value={seriesExpr}
                      onChange={(e) => setSeriesExpr(e.target.value)}
                      className="w-full mt-1 px-2.5 py-1.5 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">k from</label>
                    <input
                      type="number"
                      value={seriesStart}
                      onChange={(e) => setSeriesStart(e.target.value)}
                      className="w-full mt-1 px-2 py-1.5 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500">k to</label>
                    <input
                      type="number"
                      value={seriesEnd}
                      onChange={(e) => setSeriesEnd(e.target.value)}
                      className="w-full mt-1 px-2 py-1.5 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                </div>
                {calculusResults.seriesErr ? (
                  <p className="text-xs text-rose-500">{calculusResults.seriesErr}</p>
                ) : (
                  <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                      <span className="text-slate-400 block">Σ Sum</span>
                      <strong>{formatSciNumber(calculusResults.sumVal)}</strong>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70">
                      <span className="text-slate-400 block">Π Product</span>
                      <strong>{formatSciNumber(calculusResults.prodVal)}</strong>
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold">Roots of f(x) = 0 on:</span>
                    <input
                      type="text"
                      value={rootA}
                      onChange={(e) => setRootA(e.target.value)}
                      className="w-16 px-2 py-1 font-mono rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                    <span>to</span>
                    <input
                      type="text"
                      value={rootB}
                      onChange={(e) => setRootB(e.target.value)}
                      className="w-16 px-2 py-1 font-mono rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                    {calculusResults.roots.length > 0
                      ? calculusResults.roots.map((r) => formatSciNumber(r)).join(', ')
                      : 'No roots detected in this interval'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 4: COMPLEX & MATRIX ==================== */}
        {tab === 'complex-matrix' && (
          <div className="space-y-4">
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
              <button
                type="button"
                onClick={() => setCmSubTab('complex')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${
                  cmSubTab === 'complex'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Complex Numbers (a + bi)
              </button>
              <button
                type="button"
                onClick={() => setCmSubTab('matrix')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${
                  cmSubTab === 'matrix'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Matrix Algebra (2×2 to 4×4)
              </button>
            </div>

            {cmSubTab === 'complex' ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <h3 className="font-bold text-sm">z₁ = a + bi</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-xs text-slate-500">Real (a)</label>
                        <input
                          type="number"
                          value={z1Re}
                          onChange={(e) => setZ1Re(e.target.value)}
                          className="w-full mt-1 px-2.5 py-1.5 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-500">Imaginary (b)</label>
                        <input
                          type="number"
                          value={z1Im}
                          onChange={(e) => setZ1Im(e.target.value)}
                          className="w-full mt-1 px-2.5 py-1.5 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                        />
                      </div>
                    </div>
                    <p className="text-xs font-mono text-slate-500">Polar: {complexOps.polar1}</p>
                  </div>

                  <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <h3 className="font-bold text-sm">z₂ = c + di</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-xs text-slate-500">Real (c)</label>
                        <input
                          type="number"
                          value={z2Re}
                          onChange={(e) => setZ2Re(e.target.value)}
                          className="w-full mt-1 px-2.5 py-1.5 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-500">Imaginary (d)</label>
                        <input
                          type="number"
                          value={z2Im}
                          onChange={(e) => setZ2Im(e.target.value)}
                          className="w-full mt-1 px-2.5 py-1.5 font-mono text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 font-mono text-xs">
                  {[
                    ['z₁ + z₂', complexOps.add],
                    ['z₁ − z₂', complexOps.sub],
                    ['z₁ × z₂', complexOps.mul],
                    ['z₁ ÷ z₂', complexOps.div],
                    ['z₁^(z₂)', complexOps.pow],
                    ['√z₁', complexOps.sqrt1],
                    ['e^(z₁)', complexOps.exp1],
                    ['ln(z₁)', complexOps.ln1],
                    ['sin(z₁)', complexOps.sin1],
                    ['cos(z₁)', complexOps.cos1],
                    ['Conjugate z̄₁', complexOps.conj1],
                    ['|z₁| Magnitude', formatSciNumber(cAbs(complexOps.z1))],
                  ].map(([label, val]) => (
                    <div
                      key={label}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50"
                    >
                      <span className="block text-slate-500 text-[11px] mb-1">{label}</span>
                      <strong className="text-sm text-emerald-600 dark:text-emerald-400 break-all">
                        {val}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs">
                    {([2, 3, 4] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setMatSize(sz)}
                        className={`px-3 py-1 rounded-lg font-semibold ${
                          matSize === sz ? 'bg-emerald-600 text-white' : ''
                        }`}
                      >
                        {sz}×{sz}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 text-xs">
                    {(
                      [
                        ['invA', 'Inverse A⁻¹'],
                        ['rrefA', 'RREF(A)'],
                        ['transA', 'Transpose Aᵀ'],
                        ['add', 'A + B'],
                        ['sub', 'A − B'],
                        ['mul', 'A × B'],
                        ['solveAxb', 'Solve Ax = b'],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setMatOp(id)}
                        className={`px-2.5 py-1.5 rounded-lg font-semibold border ${
                          matOp === id
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                            : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                    <h4 className="font-bold text-xs text-slate-500">Matrix A</h4>
                    <div
                      className="grid gap-1.5"
                      style={{ gridTemplateColumns: `repeat(${matSize}, minmax(0, 1fr))` }}
                    >
                      {Array.from({ length: matSize }).map((_, r) =>
                        Array.from({ length: matSize }).map((__, c) => (
                          <input
                            key={`A-${r}-${c}`}
                            type="number"
                            value={matA[r][c]}
                            onChange={(e) => {
                              const val = Number(e.target.value) || 0;
                              setMatA((prev) =>
                                prev.map((row, ri) =>
                                  ri === r ? row.map((v, ci) => (ci === c ? val : v)) : row
                                )
                              );
                            }}
                            className="w-full px-2 py-1.5 text-center font-mono text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                          />
                        ))
                      )}
                    </div>
                  </div>

                  {matOp === 'solveAxb' ? (
                    <div className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                      <h4 className="font-bold text-xs text-slate-500">Vector b (for Ax = b)</h4>
                      <div className="space-y-1.5 max-w-[140px]">
                        {Array.from({ length: matSize }).map((_, r) => (
                          <input
                            key={`b-${r}`}
                            type="number"
                            value={vecB[r]}
                            onChange={(e) => {
                              const val = Number(e.target.value) || 0;
                              setVecB((prev) => prev.map((v, ri) => (ri === r ? val : v)));
                            }}
                            className="w-full px-2 py-1.5 text-center font-mono text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                          />
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                      <h4 className="font-bold text-xs text-slate-500">Matrix B</h4>
                      <div
                        className="grid gap-1.5"
                        style={{ gridTemplateColumns: `repeat(${matSize}, minmax(0, 1fr))` }}
                      >
                        {Array.from({ length: matSize }).map((_, r) =>
                          Array.from({ length: matSize }).map((__, c) => (
                            <input
                              key={`B-${r}-${c}`}
                              type="number"
                              value={matB[r][c]}
                              onChange={(e) => {
                                const val = Number(e.target.value) || 0;
                                setMatB((prev) =>
                                  prev.map((row, ri) =>
                                    ri === r ? row.map((v, ci) => (ci === c ? val : v)) : row
                                  )
                                );
                              }}
                              className="w-full px-2 py-1.5 text-center font-mono text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                            />
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Matrix Result */}
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-3">
                  <div className="flex flex-wrap gap-4 text-xs font-mono">
                    <span>
                      det(A) = <strong>{formatMatCell(matrixResult.detA)}</strong>
                    </span>
                    <span>
                      tr(A) = <strong>{formatMatCell(matrixResult.traceA)}</strong>
                    </span>
                    <span>
                      rank(A) = <strong>{matrixResult.rankA}</strong>
                    </span>
                  </div>

                  {matrixResult.msg && (
                    <p className="text-xs text-rose-500 font-medium">{matrixResult.msg}</p>
                  )}

                  {matrixResult.resultMatrix && (
                    <div
                      className="grid gap-1.5 max-w-md"
                      style={{ gridTemplateColumns: `repeat(${matSize}, minmax(0, 1fr))` }}
                    >
                      {matrixResult.resultMatrix.map((row, r) =>
                        row.map((v, c) => (
                          <div
                            key={`R-${r}-${c}`}
                            className="p-2 text-center font-mono text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold text-emerald-600 dark:text-emerald-400"
                          >
                            {formatMatCell(v)}
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {matrixResult.vectorSol && (
                    <div className="flex flex-wrap gap-2 font-mono text-xs">
                      {matrixResult.vectorSol.map((val, i) => (
                        <div
                          key={`sol-${i}`}
                          className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold text-emerald-600 dark:text-emerald-400"
                        >
                          x{i + 1} = {formatMatCell(val)}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 5: EQUATIONS & STATS ==================== */}
        {tab === 'equations-stats' && (
          <div className="space-y-4">
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
              <button
                type="button"
                onClick={() => setEqSubTab('equations')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${
                  eqSubTab === 'equations'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Polynomial &amp; System Solver
              </button>
              <button
                type="button"
                onClick={() => setEqSubTab('stats')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${
                  eqSubTab === 'stats'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Statistics &amp; Linear Regression
              </button>
            </div>

            {eqSubTab === 'equations' ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <h3 className="font-bold text-sm">Quadratic: ax² + bx + c = 0</h3>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {[
                      ['a', quadA, setQuadA],
                      ['b', quadB, setQuadB],
                      ['c', quadC, setQuadC],
                    ].map(([lbl, val, setFn]) => (
                      <div key={String(lbl)}>
                        <label className="text-slate-500">{String(lbl)}</label>
                        <input
                          type="number"
                          value={String(val)}
                          onChange={(e) => (setFn as (v: string) => void)(e.target.value)}
                          className="w-full mt-1 px-2 py-1.5 font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 font-mono text-xs space-y-1">
                    {eqResults.qRoots.map((r, i) => (
                      <div key={i} className="text-emerald-600 dark:text-emerald-400 font-bold">
                        x{i + 1} = {formatComplex(r)}
                      </div>
                    ))}
                    <div className="text-slate-500">Δ = {formatSciNumber(eqResults.qDisc)}</div>
                    {Number.isFinite(eqResults.vx) && (
                      <div className="text-slate-500">
                        Vertex: ({formatSciNumber(eqResults.vx)}, {formatSciNumber(eqResults.vy)})
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <h3 className="font-bold text-sm">Cubic: ax³ + bx² + cx + d = 0</h3>
                  <div className="grid grid-cols-4 gap-1.5 text-xs">
                    {[
                      ['a', cubA, setCubA],
                      ['b', cubB, setCubB],
                      ['c', cubC, setCubC],
                      ['d', cubD, setCubD],
                    ].map(([lbl, val, setFn]) => (
                      <div key={String(lbl)}>
                        <label className="text-slate-500">{String(lbl)}</label>
                        <input
                          type="number"
                          value={String(val)}
                          onChange={(e) => (setFn as (v: string) => void)(e.target.value)}
                          className="w-full mt-1 px-1.5 py-1.5 font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 font-mono text-xs space-y-1">
                    {eqResults.cRoots.map((r, i) => (
                      <div key={i} className="text-emerald-600 dark:text-emerald-400 font-bold">
                        x{i + 1} = {formatComplex(r)}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <h3 className="font-bold text-sm">2×2 Linear System</h3>
                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        value={sys.a1}
                        onChange={(e) => setSys({ ...sys, a1: e.target.value })}
                        className="w-14 px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                      />
                      <span>x +</span>
                      <input
                        type="number"
                        value={sys.b1}
                        onChange={(e) => setSys({ ...sys, b1: e.target.value })}
                        className="w-14 px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                      />
                      <span>y =</span>
                      <input
                        type="number"
                        value={sys.c1}
                        onChange={(e) => setSys({ ...sys, c1: e.target.value })}
                        className="w-14 px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                      />
                    </div>
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        value={sys.a2}
                        onChange={(e) => setSys({ ...sys, a2: e.target.value })}
                        className="w-14 px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                      />
                      <span>x +</span>
                      <input
                        type="number"
                        value={sys.b2}
                        onChange={(e) => setSys({ ...sys, b2: e.target.value })}
                        className="w-14 px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                      />
                      <span>y =</span>
                      <input
                        type="number"
                        value={sys.c2}
                        onChange={(e) => setSys({ ...sys, c2: e.target.value })}
                        className="w-14 px-1.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                      />
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 font-mono text-xs">
                    {eqResults.linSol ? (
                      <div className="space-y-1 text-emerald-600 dark:text-emerald-400 font-bold">
                        <div>x = {formatSciNumber(eqResults.linSol[0])}</div>
                        <div>y = {formatSciNumber(eqResults.linSol[1])}</div>
                      </div>
                    ) : (
                      <span className="text-rose-500">Parallel or identical lines (det = 0)</span>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Dataset X (comma or space separated)
                    </label>
                    <textarea
                      rows={2}
                      value={statsXRaw}
                      onChange={(e) => setStatsXRaw(e.target.value)}
                      className="w-full p-2.5 font-mono text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Dataset Y (optional, for Linear Regression y = mx + b)
                    </label>
                    <textarea
                      rows={2}
                      value={statsYRaw}
                      onChange={(e) => setStatsYRaw(e.target.value)}
                      className="w-full p-2.5 font-mono text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                </div>

                {statsResults.summary && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 font-mono text-xs">
                    {[
                      ['Count (n)', String(statsResults.summary.n)],
                      ['Mean (x̄)', formatSciNumber(statsResults.summary.mean)],
                      ['Median', formatSciNumber(statsResults.summary.median)],
                      ['Sample SD (s)', formatSciNumber(statsResults.summary.sampleStd)],
                      ['Pop SD (σ)', formatSciNumber(statsResults.summary.popStd)],
                      ['Sum (Σx)', formatSciNumber(statsResults.summary.sum)],
                      ['Min', formatSciNumber(statsResults.summary.min)],
                      ['Q1', formatSciNumber(statsResults.summary.q1)],
                      ['Q3', formatSciNumber(statsResults.summary.q3)],
                      ['IQR', formatSciNumber(statsResults.summary.iqr)],
                      ['Max', formatSciNumber(statsResults.summary.max)],
                      ['Mode', statsResults.summary.mode],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50"
                      >
                        <span className="block text-slate-400 text-[10px]">{k}</span>
                        <strong className="text-slate-900 dark:text-white break-all">{v}</strong>
                      </div>
                    ))}
                  </div>
                )}

                {statsResults.regression && (
                  <div className="p-4 rounded-2xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 font-mono text-xs space-y-1">
                    <div className="font-bold text-sm text-emerald-700 dark:text-emerald-300">
                      Linear Regression: y = {formatSciNumber(statsResults.regression.slope)}·x +{' '}
                      {formatSciNumber(statsResults.regression.intercept)}
                    </div>
                    <div className="text-slate-600 dark:text-slate-300">
                      Correlation r = {formatSciNumber(statsResults.regression.r)} · Determination R²
                      = {formatSciNumber(statsResults.regression.rSquared)}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 6: BASE-N & CONSTANTS ==================== */}
        {tab === 'programmer' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 space-y-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-sm">Base-N Converter &amp; Bitwise Calculator</h3>
              {baseErr && <p className="text-xs text-rose-500">{baseErr}</p>}
              <div className="space-y-2.5 font-mono text-xs">
                {(
                  [
                    ['DEC (Base 10)', baseInt.toString(10), 10],
                    ['HEX (Base 16)', baseInt.toString(16).toUpperCase(), 16],
                    ['BIN (Base 2)', baseInt.toString(2), 2],
                    ['OCT (Base 8)', baseInt.toString(8), 8],
                  ] as const
                ).map(([label, val, radix]) => (
                  <div key={radix}>
                    <label className="text-slate-500 block mb-1">{label}</label>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => updateBaseValue(e.target.value, radix)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold">Operand B (DEC):</span>
                  <input
                    type="number"
                    value={bitB}
                    onChange={(e) => setBitB(e.target.value)}
                    className="w-28 px-2.5 py-1 font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs">
                  {[
                    ['A AND B', bitwiseOps.and],
                    ['A OR B', bitwiseOps.or],
                    ['A XOR B', bitwiseOps.xor],
                    ['NOT A (32-bit)', bitwiseOps.not32],
                    ['A << 1', bitwiseOps.shl],
                    ['A >> 1', bitwiseOps.shr],
                  ].map(([lbl, out]) => (
                    <div
                      key={lbl}
                      className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60"
                    >
                      <span className="block text-[10px] text-slate-400">{lbl}</span>
                      <strong className="break-all">{out}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-sm">Physical &amp; Mathematical Constants</h3>
                <input
                  type="search"
                  value={constFilter}
                  onChange={(e) => setConstFilter(e.target.value)}
                  placeholder="Filter constants..."
                  className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <div className="max-h-96 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                {filteredConstants.map((c) => (
                  <div
                    key={c.key}
                    className="py-2 flex items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <div className="font-semibold">
                        <span className="font-mono text-emerald-600 dark:text-emerald-400 mr-1.5">
                          {c.symbol} ({c.key})
                        </span>
                        {c.name}
                      </div>
                      <div className="font-mono text-[11px] text-slate-500">
                        {c.value} {c.unit}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setTab('scientific');
                        setExpr((prev) => (prev ? `${prev} + ${c.key}` : c.key));
                      }}
                      className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 font-semibold hover:bg-emerald-100 shrink-0"
                    >
                      Use
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
