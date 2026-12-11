import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
  Sparkles,
  Table as TableIcon,
  Trash2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  AngleMode,
  AstNode,
  compileExpression,
  evalAst,
  findRoots,
  formatSciNumber,
  numericalDerivative,
  numericalIntegral,
} from '@/lib/sciMathEngine';

export type PlotMode = 'cartesian' | 'polar' | 'parametric';

export interface GraphEquation {
  id: string;
  expr: string;
  color: string;
  visible: boolean;
}

interface CompiledEq {
  id: string;
  expr: string;
  color: string;
  visible: boolean;
  ast: AstNode | null;
  error: string | null;
}

interface Props {
  angleMode: AngleMode;
  initialExpr?: string;
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'];

function niceStep(range: number, targetTicks = 8): number {
  const rough = range / targetTicks;
  const pow10 = Math.pow(10, Math.floor(Math.log10(rough)));
  const frac = rough / pow10;
  let nice = 1;
  if (frac < 1.5) nice = 1;
  else if (frac < 3.5) nice = 2;
  else if (frac < 7.5) nice = 5;
  else nice = 10;
  return nice * pow10;
}

function formatAxisTick(n: number): string {
  if (Math.abs(n) < 1e-11) return '0';
  if (Math.abs(n) >= 1e5 || Math.abs(n) < 1e-3) return n.toExponential(1);
  return String(Number(n.toPrecision(4)));
}

export const SciGraphCanvas: React.FC<Props> = ({ angleMode, initialExpr }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [plotMode, setPlotMode] = useState<PlotMode>('cartesian');
  const [equations, setEquations] = useState<GraphEquation[]>([
    { id: 'f1', expr: initialExpr || 'sin(x) + 0.3*x', color: COLORS[0], visible: true },
    { id: 'f2', expr: '0.2*x^2 - 2', color: COLORS[1], visible: true },
  ]);

  const [polarExpr, setPolarExpr] = useState('3*cos(4*theta)');
  const [paramXExpr, setParamXExpr] = useState('4*sin(3*t)');
  const [paramYExpr, setParamYExpr] = useState('4*cos(2*t)');
  const [tMinStr, setTMinStr] = useState('0');
  const [tMaxStr, setTMaxStr] = useState('2*pi');

  const [xMin, setXMin] = useState(-10);
  const [xMax, setXMax] = useState(10);
  const [yMin, setYMin] = useState(-6.5);
  const [yMax, setYMax] = useState(6.5);

  const [showDeriv, setShowDeriv] = useState(false);
  const [showIntegral, setShowIntegral] = useState(false);
  const [intA, setIntA] = useState('0');
  const [intB, setIntB] = useState('3');
  const [showRoots, setShowRoots] = useState(true);
  const [showTable, setShowTable] = useState(false);
  const [tableStep, setTableStep] = useState('1');

  const [isDark, setIsDark] = useState(false);
  const [canvasSize, setCanvasSize] = useState({ width: 720, height: 430 });
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number } | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    xMin: number;
    xMax: number;
    yMin: number;
    yMax: number;
  } | null>(null);

  // Sync with website dark/light mode class
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const checkDark = () =>
      setIsDark(document.documentElement.classList.contains('dark'));
    checkDark();
    const obs = new MutationObserver(checkDark);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => obs.disconnect();
  }, []);

  // Responsive canvas sizing
  useEffect(() => {
    if (!containerRef.current || typeof ResizeObserver === 'undefined') return;
    const updateSize = () => {
      if (!containerRef.current) return;
      const w = Math.max(300, Math.floor(containerRef.current.clientWidth));
      const h = w < 520 ? 330 : 440;
      setCanvasSize({ width: w, height: h });
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  // Compile equations once per edit
  const compiledEqs: CompiledEq[] = useMemo(() => {
    return equations.map((eq) => {
      if (!eq.expr.trim()) {
        return { ...eq, ast: null, error: null };
      }
      try {
        return { ...eq, ast: compileExpression(eq.expr), error: null };
      } catch (err) {
        return {
          ...eq,
          ast: null,
          error: err instanceof Error ? err.message : 'Invalid expression',
        };
      }
    });
  }, [equations]);

  const compiledPolar = useMemo(() => {
    try {
      return { ast: compileExpression(polarExpr), error: null as string | null };
    } catch (err) {
      return {
        ast: null as AstNode | null,
        error: err instanceof Error ? err.message : 'Invalid polar formula',
      };
    }
  }, [polarExpr]);

  const compiledParam = useMemo(() => {
    try {
      return {
        xAst: compileExpression(paramXExpr),
        yAst: compileExpression(paramYExpr),
        error: null as string | null,
      };
    } catch (err) {
      return {
        xAst: null as AstNode | null,
        yAst: null as AstNode | null,
        error: err instanceof Error ? err.message : 'Invalid parametric formula',
      };
    }
  }, [paramXExpr, paramYExpr]);

  const tBounds = useMemo(() => {
    try {
      const lo = evalAst(compileExpression(tMinStr || '0'), {}, angleMode);
      const hi = evalAst(compileExpression(tMaxStr || '2*pi'), {}, angleMode);
      return Number.isFinite(lo) && Number.isFinite(hi) && hi > lo
        ? { lo, hi }
        : { lo: 0, hi: Math.PI * 2 };
    } catch {
      return { lo: 0, hi: Math.PI * 2 };
    }
  }, [tMinStr, tMaxStr, angleMode]);

  const f1Fn = useMemo(() => {
    const first = compiledEqs[0];
    if (!first || !first.ast || !first.visible) return null;
    const ast = first.ast;
    return (x: number) => {
      try {
        return evalAst(ast, { x }, angleMode);
      } catch {
        return NaN;
      }
    };
  }, [compiledEqs, angleMode]);

  const visibleRoots = useMemo(() => {
    if (plotMode !== 'cartesian' || !showRoots || !f1Fn) return [];
    return findRoots(f1Fn, xMin, xMax, 360);
  }, [plotMode, showRoots, f1Fn, xMin, xMax]);

  const integralInfo = useMemo(() => {
    if (plotMode !== 'cartesian' || !showIntegral || !f1Fn) return null;
    try {
      const a = evalAst(compileExpression(intA || '0'), {}, angleMode);
      const b = evalAst(compileExpression(intB || '1'), {}, angleMode);
      if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
      const value = numericalIntegral(f1Fn, a, b);
      return { a, b, value };
    } catch {
      return null;
    }
  }, [plotMode, showIntegral, f1Fn, intA, intB, angleMode]);

  // Draw canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    const { width, height } = canvasSize;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const toPxX = (x: number) => ((x - xMin) / (xMax - xMin)) * width;
    const toPxY = (y: number) => ((yMax - y) / (yMax - yMin)) * height;

    // Background
    ctx.fillStyle = isDark ? '#0b1120' : '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Grid lines
    const xStep = niceStep(xMax - xMin, Math.max(6, Math.floor(width / 80)));
    const yStep = niceStep(yMax - yMin, Math.max(5, Math.floor(height / 70)));

    ctx.lineWidth = 1;
    ctx.strokeStyle = isDark ? '#1e293b' : '#e2e8f0';
    ctx.fillStyle = isDark ? '#94a3b8' : '#64748b';
    ctx.font = '11px ui-monospace, SFMono-Regular, Menlo, monospace';

    const firstX = Math.ceil(xMin / xStep) * xStep;
    for (let x = firstX; x <= xMax; x += xStep) {
      const px = toPxX(x);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, height);
      ctx.stroke();
      if (Math.abs(x) > 1e-10) {
        const labelY = Math.min(height - 14, Math.max(12, toPxY(0) + 13));
        ctx.fillText(formatAxisTick(x), px + 3, labelY);
      }
    }

    const firstY = Math.ceil(yMin / yStep) * yStep;
    for (let y = firstY; y <= yMax; y += yStep) {
      const py = toPxY(y);
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(width, py);
      ctx.stroke();
      if (Math.abs(y) > 1e-10) {
        const labelX = Math.min(width - 42, Math.max(4, toPxX(0) + 5));
        ctx.fillText(formatAxisTick(y), labelX, py - 4);
      }
    }

    // Axes
    ctx.strokeStyle = isDark ? '#475569' : '#94a3b8';
    ctx.lineWidth = 1.5;
    if (xMin <= 0 && xMax >= 0) {
      const ax = toPxX(0);
      ctx.beginPath();
      ctx.moveTo(ax, 0);
      ctx.lineTo(ax, height);
      ctx.stroke();
    }
    if (yMin <= 0 && yMax >= 0) {
      const ay = toPxY(0);
      ctx.beginPath();
      ctx.moveTo(0, ay);
      ctx.lineTo(width, ay);
      ctx.stroke();
    }

    if (plotMode === 'cartesian') {
      // Shaded definite integral for f1
      if (integralInfo && f1Fn) {
        const lo = Math.min(integralInfo.a, integralInfo.b);
        const hi = Math.max(integralInfo.a, integralInfo.b);
        const zeroY = toPxY(0);
        const slices = 200;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(toPxX(lo), zeroY);
        for (let i = 0; i <= slices; i++) {
          const x = lo + ((hi - lo) * i) / slices;
          const y = f1Fn(x);
          if (Number.isFinite(y)) {
            ctx.lineTo(toPxX(x), toPxY(y));
          }
        }
        ctx.lineTo(toPxX(hi), zeroY);
        ctx.closePath();
        ctx.fillStyle = isDark ? 'rgba(16, 185, 129, 0.22)' : 'rgba(16, 185, 129, 0.18)';
        ctx.fill();
        ctx.restore();
      }

      // Plot all Cartesian functions
      const samples = Math.max(450, width);
      const jumpThreshold = (yMax - yMin) * 2.5;

      for (const eq of compiledEqs) {
        if (!eq.visible || !eq.ast) continue;
        ctx.save();
        ctx.strokeStyle = eq.color;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        let penDown = false;
        let prevY = NaN;

        for (let i = 0; i <= samples; i++) {
          const x = xMin + ((xMax - xMin) * i) / samples;
          let y = NaN;
          try {
            y = evalAst(eq.ast, { x }, angleMode);
          } catch {
            y = NaN;
          }
          if (!Number.isFinite(y) || Math.abs(y) > 1e6) {
            penDown = false;
            prevY = NaN;
            continue;
          }
          if (penDown && Math.abs(y - prevY) > jumpThreshold) {
            penDown = false;
          }
          const px = toPxX(x);
          const py = toPxY(y);
          if (!penDown) {
            ctx.moveTo(px, py);
            penDown = true;
          } else {
            ctx.lineTo(px, py);
          }
          prevY = y;
        }
        ctx.stroke();
        ctx.restore();
      }

      // Derivative overlay f1'(x)
      if (showDeriv && f1Fn) {
        ctx.save();
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        let penDown = false;
        let prevDy = NaN;
        for (let i = 0; i <= samples; i++) {
          const x = xMin + ((xMax - xMin) * i) / samples;
          const dy = numericalDerivative(f1Fn, x);
          if (!Number.isFinite(dy) || Math.abs(dy) > 1e6) {
            penDown = false;
            prevDy = NaN;
            continue;
          }
          if (penDown && Math.abs(dy - prevDy) > jumpThreshold) {
            penDown = false;
          }
          const px = toPxX(x);
          const py = toPxY(dy);
          if (!penDown) {
            ctx.moveTo(px, py);
            penDown = true;
          } else {
            ctx.lineTo(px, py);
          }
          prevDy = dy;
        }
        ctx.stroke();
        ctx.restore();
      }

      // Highlight roots of f1
      if (showRoots && visibleRoots.length > 0) {
        for (const root of visibleRoots) {
          const rx = toPxX(root);
          const ry = toPxY(0);
          ctx.beginPath();
          ctx.arc(rx, ry, 5, 0, Math.PI * 2);
          ctx.fillStyle = '#f59e0b';
          ctx.fill();
          ctx.strokeStyle = isDark ? '#0f172a' : '#ffffff';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
      }
    } else if (plotMode === 'polar' && compiledPolar.ast) {
      const steps = 900;
      ctx.save();
      ctx.strokeStyle = COLORS[0];
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      let penDown = false;
      for (let i = 0; i <= steps; i++) {
        const theta = tBounds.lo + ((tBounds.hi - tBounds.lo) * i) / steps;
        let r = NaN;
        try {
          r = evalAst(compiledPolar.ast, { theta, t: theta, x: theta }, angleMode);
        } catch {
          r = NaN;
        }
        if (!Number.isFinite(r)) {
          penDown = false;
          continue;
        }
        const radTheta = angleMode === 'DEG' ? (theta * Math.PI) / 180 : theta;
        const x = r * Math.cos(radTheta);
        const y = r * Math.sin(radTheta);
        const px = toPxX(x);
        const py = toPxY(y);
        if (!penDown) {
          ctx.moveTo(px, py);
          penDown = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    } else if (plotMode === 'parametric' && compiledParam.xAst && compiledParam.yAst) {
      const steps = 900;
      ctx.save();
      ctx.strokeStyle = COLORS[1];
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      let penDown = false;
      for (let i = 0; i <= steps; i++) {
        const t = tBounds.lo + ((tBounds.hi - tBounds.lo) * i) / steps;
        let x = NaN;
        let y = NaN;
        try {
          x = evalAst(compiledParam.xAst, { t }, angleMode);
          y = evalAst(compiledParam.yAst, { t }, angleMode);
        } catch {
          x = NaN;
        }
        if (!Number.isFinite(x) || !Number.isFinite(y)) {
          penDown = false;
          continue;
        }
        const px = toPxX(x);
        const py = toPxY(y);
        if (!penDown) {
          ctx.moveTo(px, py);
          penDown = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    }

    // Hover crosshair
    if (hoverPos) {
      const px = toPxX(hoverPos.x);
      const py = toPxY(hoverPos.y);
      ctx.save();
      ctx.strokeStyle = isDark ? 'rgba(226, 232, 240, 0.35)' : 'rgba(15, 23, 42, 0.25)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, height);
      ctx.moveTo(0, py);
      ctx.lineTo(width, py);
      ctx.stroke();

      if (plotMode === 'cartesian' && f1Fn) {
        const fy = f1Fn(hoverPos.x);
        if (Number.isFinite(fy)) {
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.arc(px, toPxY(fy), 5, 0, Math.PI * 2);
          ctx.fillStyle = COLORS[0];
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }, [
    canvasSize,
    xMin,
    xMax,
    yMin,
    yMax,
    isDark,
    plotMode,
    compiledEqs,
    compiledPolar,
    compiledParam,
    tBounds,
    angleMode,
    showDeriv,
    f1Fn,
    integralInfo,
    showRoots,
    visibleRoots,
    hoverPos,
  ]);

  const zoom = (factor: number, cx?: number, cy?: number) => {
    const centerX = cx ?? (xMin + xMax) / 2;
    const centerY = cy ?? (yMin + yMax) / 2;
    setXMin(centerX - (centerX - xMin) * factor);
    setXMax(centerX + (xMax - centerX) * factor);
    setYMin(centerY - (centerY - yMin) * factor);
    setYMax(centerY + (yMax - centerY) * factor);
  };

  const resetView = () => {
    setXMin(-10);
    setXMax(10);
    setYMin(-6.5);
    setYMax(6.5);
  };

  const makeSquare = () => {
    const aspect = canvasSize.height / canvasSize.width;
    const xSpan = xMax - xMin;
    const yMid = (yMin + yMax) / 2;
    const halfY = (xSpan * aspect) / 2;
    setYMin(yMid - halfY);
    setYMax(yMid + halfY);
  };

  const exportPng = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `calchub-graph-${plotMode}.png`;
    a.click();
  };

  const applyPreset = (
    mode: PlotMode,
    list: string[],
    bounds?: [number, number, number, number]
  ) => {
    setPlotMode(mode);
    if (mode === 'cartesian') {
      setEquations(
        list.map((expr, idx) => ({
          id: `f${idx + 1}`,
          expr,
          color: COLORS[idx % COLORS.length],
          visible: true,
        }))
      );
    } else if (mode === 'polar') {
      setPolarExpr(list[0]);
      setTMinStr('0');
      setTMaxStr(angleMode === 'DEG' ? '360' : '2*pi');
    } else {
      setParamXExpr(list[0]);
      setParamYExpr(list[1]);
      setTMinStr('0');
      setTMaxStr(angleMode === 'DEG' ? '360' : '2*pi');
    }
    if (bounds) {
      setXMin(bounds[0]);
      setXMax(bounds[1]);
      setYMin(bounds[2]);
      setYMax(bounds[3]);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      xMin,
      xMax,
      yMin,
      yMax,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    if (dragRef.current?.active) {
      const dxPx = e.clientX - dragRef.current.startX;
      const dyPx = e.clientY - dragRef.current.startY;
      const dxMath = (dxPx / canvasSize.width) * (dragRef.current.xMax - dragRef.current.xMin);
      const dyMath = (dyPx / canvasSize.height) * (dragRef.current.yMax - dragRef.current.yMin);
      setXMin(dragRef.current.xMin - dxMath);
      setXMax(dragRef.current.xMax - dxMath);
      setYMin(dragRef.current.yMin + dyMath);
      setYMax(dragRef.current.yMax + dyMath);
      return;
    }

    const mathX = xMin + (px / canvasSize.width) * (xMax - xMin);
    const mathY = yMax - (py / canvasSize.height) * (yMax - yMin);
    setHoverPos({ x: mathX, y: mathY });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = xMin + ((e.clientX - rect.left) / canvasSize.width) * (xMax - xMin);
    const cy = yMax - ((e.clientY - rect.top) / canvasSize.height) * (yMax - yMin);
    zoom(e.deltaY > 0 ? 1.15 : 0.87, cx, cy);
  };

  const tableRows = useMemo(() => {
    if (!showTable || plotMode !== 'cartesian') return [];
    const step = Math.max(0.05, Number(tableStep) || 1);
    const rows: { x: number; vals: (number | null)[] }[] = [];
    for (let i = -8; i <= 8; i++) {
      const x = Number((i * step).toFixed(6));
      const vals = compiledEqs.slice(0, 3).map((eq) => {
        if (!eq.ast || !eq.visible) return null;
        try {
          const y = evalAst(eq.ast, { x }, angleMode);
          return Number.isFinite(y) ? y : null;
        } catch {
          return null;
        }
      });
      rows.push({ x, vals });
    }
    return rows;
  }, [showTable, plotMode, tableStep, compiledEqs, angleMode]);

  const hoverF1 = hoverPos && f1Fn ? f1Fn(hoverPos.x) : NaN;
  const hoverSlope = hoverPos && f1Fn ? numericalDerivative(f1Fn, hoverPos.x) : NaN;

  return (
    <div className="space-y-4">
      {/* Mode & Preset Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          {(['cartesian', 'polar', 'parametric'] as PlotMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setPlotMode(m)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-colors ${
                plotMode === m
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {m === 'cartesian' ? 'y = f(x)' : m === 'polar' ? 'Polar r(θ)' : 'Parametric'}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 mr-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-500" /> Presets:
          </span>
          <button
            type="button"
            onClick={() => {
              setShowDeriv(true);
              setShowIntegral(false);
              applyPreset('cartesian', ['x^3 - 3*x', 'sin(2*x)'], [-5, 5, -5, 5]);
            }}
            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-700 dark:text-slate-200 transition-colors"
          >
            Cubic + Derivative
          </button>
          <button
            type="button"
            onClick={() => {
              setShowDeriv(false);
              setShowIntegral(true);
              setIntA('-2');
              setIntB('2');
              applyPreset('cartesian', ['3*exp(-0.5*x^2)'], [-5, 5, -1, 4]);
            }}
            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-700 dark:text-slate-200 transition-colors"
          >
            Gaussian Integral
          </button>
          <button
            type="button"
            onClick={() => applyPreset('polar', ['4*cos(5*theta)'], [-5.5, 5.5, -4.5, 4.5])}
            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-700 dark:text-slate-200 transition-colors"
          >
            Polar Rose
          </button>
          <button
            type="button"
            onClick={() =>
              applyPreset('parametric', ['4*sin(3*t)', '4*cos(2*t)'], [-6, 6, -5, 5])
            }
            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-slate-700 dark:text-slate-200 transition-colors"
          >
            Lissajous
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Controls */}
        <div className="lg:col-span-4 space-y-3">
          {plotMode === 'cartesian' && (
            <div className="space-y-2.5">
              {compiledEqs.map((eq, idx) => (
                <div
                  key={eq.id}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: eq.color }}
                    />
                    <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                      f{idx + 1}(x)=
                    </span>
                    <input
                      type="text"
                      value={eq.expr}
                      onChange={(e) => {
                        const val = e.target.value;
                        setEquations((prev) =>
                          prev.map((item) => (item.id === eq.id ? { ...item, expr: val } : item))
                        );
                      }}
                      placeholder="e.g. x^2 - 4"
                      className="flex-1 min-w-0 px-2 py-1 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEquations((prev) =>
                          prev.map((item) =>
                            item.id === eq.id ? { ...item, visible: !item.visible } : item
                          )
                        )
                      }
                      title={eq.visible ? 'Hide curve' : 'Show curve'}
                      className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-white"
                    >
                      {eq.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                    {equations.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setEquations((prev) => prev.filter((item) => item.id !== eq.id))
                        }
                        title="Remove curve"
                        className="p-1 text-slate-400 hover:text-rose-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  {eq.error && (
                    <p className="text-xs text-rose-500 font-medium">{eq.error}</p>
                  )}
                </div>
              ))}

              {equations.length < 5 && (
                <button
                  type="button"
                  onClick={() =>
                    setEquations((prev) => [
                      ...prev,
                      {
                        id: `f${Date.now()}`,
                        expr: '',
                        color: COLORS[prev.length % COLORS.length],
                        visible: true,
                      },
                    ])
                  }
                  className="w-full py-2 text-xs font-semibold rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-600 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" /> Add Function (up to 5)
                </button>
              )}

              {/* Calculus Overlays */}
              <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 space-y-2.5 text-xs">
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  Calculus Overlays on f₁(x)
                </p>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showDeriv}
                    onChange={(e) => setShowDeriv(e.target.checked)}
                    className="rounded accent-purple-600"
                  />
                  <span>Plot Derivative f₁&prime;(x)</span>
                  <span className="ml-auto w-5 border-t-2 border-dashed border-purple-500" />
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showRoots}
                    onChange={(e) => setShowRoots(e.target.checked)}
                    className="rounded accent-amber-500"
                  />
                  <span>Highlight x-Intercepts (Roots)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showIntegral}
                    onChange={(e) => setShowIntegral(e.target.checked)}
                    className="rounded accent-emerald-600"
                  />
                  <span>Shade Definite Integral ∫[a, b]</span>
                </label>

                {showIntegral && (
                  <div className="pt-1 space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] text-slate-500">Lower a</label>
                        <input
                          type="text"
                          value={intA}
                          onChange={(e) => setIntA(e.target.value)}
                          className="w-full px-2 py-1 font-mono rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-500">Upper b</label>
                        <input
                          type="text"
                          value={intB}
                          onChange={(e) => setIntB(e.target.value)}
                          className="w-full px-2 py-1 font-mono rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                        />
                      </div>
                    </div>
                    {integralInfo && (
                      <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-mono">
                        ∫ = {formatSciNumber(integralInfo.value)}
                      </div>
                    )}
                  </div>
                )}

                {showRoots && visibleRoots.length > 0 && (
                  <div className="pt-1 text-[11px] text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-amber-600 dark:text-amber-400">
                      Visible roots:{' '}
                    </span>
                    <span className="font-mono">
                      {visibleRoots.slice(0, 6).map((r) => formatSciNumber(r)).join(', ')}
                      {visibleRoots.length > 6 ? ' ...' : ''}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {plotMode === 'polar' && (
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  r(theta) =
                </label>
                <input
                  type="text"
                  value={polarExpr}
                  onChange={(e) => setPolarExpr(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
                {compiledPolar.error && (
                  <p className="text-xs text-rose-500 mt-1">{compiledPolar.error}</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-slate-500">θ min</label>
                  <input
                    type="text"
                    value={tMinStr}
                    onChange={(e) => setTMinStr(e.target.value)}
                    className="w-full px-2 py-1 font-mono rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>
                <div>
                  <label className="text-slate-500">θ max</label>
                  <input
                    type="text"
                    value={tMaxStr}
                    onChange={(e) => setTMaxStr(e.target.value)}
                    className="w-full px-2 py-1 font-mono rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>
              </div>
            </div>
          )}

          {plotMode === 'parametric' && (
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  x(t) =
                </label>
                <input
                  type="text"
                  value={paramXExpr}
                  onChange={(e) => setParamXExpr(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  y(t) =
                </label>
                <input
                  type="text"
                  value={paramYExpr}
                  onChange={(e) => setParamYExpr(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-sm font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
                {compiledParam.error && (
                  <p className="text-xs text-rose-500 mt-1">{compiledParam.error}</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-slate-500">t min</label>
                  <input
                    type="text"
                    value={tMinStr}
                    onChange={(e) => setTMinStr(e.target.value)}
                    className="w-full px-2 py-1 font-mono rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>
                <div>
                  <label className="text-slate-500">t max</label>
                  <input
                    type="text"
                    value={tMaxStr}
                    onChange={(e) => setTMaxStr(e.target.value)}
                    className="w-full px-2 py-1 font-mono rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Graph Viewport Controls */}
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => zoom(0.75)}
              className="flex-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-1"
            >
              <ZoomIn className="w-3.5 h-3.5" /> Zoom In
            </button>
            <button
              type="button"
              onClick={() => zoom(1.33)}
              className="flex-1 px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-1"
            >
              <ZoomOut className="w-3.5 h-3.5" /> Zoom Out
            </button>
            <button
              type="button"
              onClick={makeSquare}
              className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              title="Set equal 1:1 axis scale"
            >
              1:1
            </button>
            <button
              type="button"
              onClick={resetView}
              className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              title="Reset view"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={exportPng}
              className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              title="Download PNG"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
            {plotMode === 'cartesian' && (
              <button
                type="button"
                onClick={() => setShowTable((s) => !s)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors inline-flex items-center gap-1 ${
                  showTable
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" /> Table
              </button>
            )}
          </div>
        </div>

        {/* Interactive Canvas */}
        <div className="lg:col-span-8">
          <div
            ref={containerRef}
            className="relative rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-white dark:bg-slate-950 select-none"
          >
            <canvas
              ref={canvasRef}
              style={{ width: canvasSize.width, height: canvasSize.height }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={() => {
                handlePointerUp();
                setHoverPos(null);
              }}
              onWheel={handleWheel}
              className="block cursor-crosshair touch-none"
            />
            <div className="absolute top-2.5 left-2.5 pointer-events-none px-2.5 py-1.5 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/80 text-[11px] font-mono text-slate-700 dark:text-slate-200 shadow-sm">
              {hoverPos ? (
                <span>
                  x={formatAxisTick(hoverPos.x)} · y={formatAxisTick(hoverPos.y)}
                  {plotMode === 'cartesian' && Number.isFinite(hoverF1)
                    ? ` | f₁=${formatSciNumber(hoverF1)} · f₁'=${formatSciNumber(hoverSlope)}`
                    : ''}
                </span>
              ) : (
                <span>Drag to pan · Scroll to zoom · Hover to trace ({angleMode})</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Optional Table of Values */}
      {showTable && plotMode === 'cartesian' && (
        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-3 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold">Table of Values</span>
            <label className="inline-flex items-center gap-1.5">
              <span className="text-slate-500">Step Δx:</span>
              <input
                type="number"
                step="0.25"
                min="0.05"
                value={tableStep}
                onChange={(e) => setTableStep(e.target.value)}
                className="w-20 px-2 py-0.5 font-mono rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </label>
          </div>
          <div className="overflow-x-auto max-h-56">
            <table className="w-full text-xs font-mono text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                  <th className="py-1.5 px-2">x</th>
                  {compiledEqs.slice(0, 3).map((eq, i) => (
                    <th key={eq.id} className="py-1.5 px-2">
                      f{i + 1}(x)
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row) => (
                  <tr
                    key={row.x}
                    className="border-b border-slate-100 dark:border-slate-800/60"
                  >
                    <td className="py-1 px-2 font-semibold">{row.x}</td>
                    {row.vals.map((v, idx) => (
                      <td key={idx} className="py-1 px-2">
                        {v === null ? '—' : formatSciNumber(v)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
