import { createFileRoute, Link } from '@tanstack/react-router';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  Cpu,
  FlaskConical,
  HelpCircle,
  Keyboard,
  Layers,
  LineChart,
  Sigma,
  Sparkles,
} from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { AdSlot } from '@/components/AdSlot';
import { ScientificCalculatorSuite } from '@/components/ScientificCalculatorSuite';
import { buildSeoMeta, canonicalUrl } from '@/lib/seo';
import { SITE_NAME, SITE_URL } from '@/lib/siteConfig';

const PAGE_PATH = '/scientific-calculator';
const PAGE_URL = canonicalUrl(PAGE_PATH);

export const Route = createFileRoute('/scientific-calculator')({
  head: () =>
    buildSeoMeta({
      title:
        'Scientific & Graphing Calculator — Calculus, Matrix, Complex & 2D Plotter | CalcHub',
      description:
        'Free advanced scientific and graphing calculator with DEG/RAD/GRAD trigonometry, 2D Cartesian/Polar/Parametric plotting, derivatives, definite integrals, limits, complex numbers, 4x4 matrices, regressions, and programmer base-N tools.',
      path: PAGE_PATH,
    }),
  component: ScientificCalculatorPage,
});

const FUNCTION_GROUPS = [
  {
    title: 'Trigonometric & Inverse (DEG / RAD / GRAD)',
    items: [
      ['sin(x), cos(x), tan(x)', 'Standard trig functions respecting active angle mode'],
      ['csc(x), sec(x), cot(x)', 'Reciprocal trig functions'],
      ['asin(x), acos(x), atan(x)', 'Inverse trig returning angles in active mode'],
      ['atan2(y, x), deg(rad), rad(deg)', 'Two-argument arctangent & degree/radian helpers'],
    ],
  },
  {
    title: 'Hyperbolic, Logarithms & Roots',
    items: [
      ['sinh(x), cosh(x), tanh(x)', 'Hyperbolic trig and reciprocals (csch, sech, coth)'],
      ['asinh(x), acosh(x), atanh(x)', 'Inverse hyperbolic functions'],
      ['ln(x), log(x), log2(x), logb(x, b)', 'Natural, base-10, base-2, and arbitrary-base logs'],
      ['sqrt(x), cbrt(x), nthroot(x, n)', 'Square root, cube root, and real n-th roots'],
    ],
  },
  {
    title: 'Combinatorics, Number Theory & Stats',
    items: [
      ['n!, fact(n), gamma(x)', 'Integer factorial and continuous Lanczos Gamma function'],
      ['nCr(n, r), nPr(n, r)', 'Combinations and permutations'],
      ['gcd(a, b), lcm(a, b), mod(a, b)', 'Greatest common divisor, LCM, and modulo'],
      ['min(...), max(...), mean(...), stdev(...), hypot(a, b)', 'Multi-argument statistical & vector helpers'],
    ],
  },
  {
    title: 'Built-In Math & Physics Constants',
    items: [
      ['pi (π), e, tau (τ), phi (φ)', 'Core mathematical constants'],
      ['c, G, h, hbar, g0', 'Speed of light, gravity, Planck, standard g'],
      ['NA, kB, R, qe, me, mp, eps0, mu0', 'Avogadro, Boltzmann, ideal gas, electron/proton constants'],
      ['ans, M', 'Last evaluated result and stored memory register'],
    ],
  },
];

const FAQS = [
  {
    q: 'Does this scientific calculator run locally in my browser?',
    a: 'Yes. Every expression evaluation, graph plot, derivative, integral, matrix inversion, and statistical regression is computed 100% client-side in your browser using IEEE-754 double-precision floating-point arithmetic. Nothing you calculate is ever transmitted to a server.',
  },
  {
    q: 'How accurate are the derivatives and definite integrals?',
    a: 'First and second derivatives use a 5-point central finite-difference stencil with adaptive step scaling, achieving 11–13 digits of accuracy on smooth functions. Definite integrals use multi-panel Adaptive Simpson quadrature with automatic interval subdivision down to a 1e-9 error tolerance.',
  },
  {
    q: 'Can I plot multiple functions, polar curves, and derivatives at the same time?',
    a: 'Yes. In the Graphing tab you can plot up to 5 Cartesian curves y = f(x) simultaneously, toggle a dashed f₁′(x) derivative overlay, shade a definite integral ∫[a, b], highlight real x-intercepts, switch to Polar r(θ) or Parametric (x(t), y(t)) mode, generate a Table of Values, and export the graph as a PNG image.',
  },
  {
    q: 'How does implicit multiplication work?',
    a: 'You can enter natural mathematical notation such as 2pi, 3sin(x), (x+1)(x-1), or 2x^2 without typing every multiplication star. To raise a trig function to a power, use parentheses such as sin(x)^2.',
  },
  {
    q: 'What is the difference between DEG, RAD, and GRAD modes?',
    a: 'DEG measures a full circle as 360° (best for geometry and everyday engineering), RAD uses 2π radians (standard for calculus, derivatives, integrals, and graphing trig functions), and GRAD divides a circle into 400 gradians (used in surveying). Switch modes anytime using the top-right toggle.',
  },
];

function ScientificCalculatorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebApplication',
              name: `${SITE_NAME} Scientific & Graphing Calculator`,
              url: PAGE_URL,
              applicationCategory: 'EducationalApplication',
              operatingSystem: 'Any',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
              },
              description:
                'Full-featured scientific calculator with 2D Cartesian, Polar and Parametric graph plotting, numerical calculus (derivatives, integrals, limits, series, roots), complex numbers, 4x4 matrices, equation solvers, statistics, and programmer base-N conversions.',
              featureList: [
                'Expression evaluator with DEG/RAD/GRAD angle modes and exact S↔D fractions',
                'Interactive 2D Graphing Plotter (Cartesian, Polar, Parametric, Derivative & Integral overlays)',
                'Calculus Workbench (d/dx, d²/dx², Adaptive Simpson definite integrals, limits, summation, root finder)',
                'Complex Number Arithmetic (rectangular & polar) and 2x2 to 4x4 Matrix Algebra',
                'Quadratic, Cubic, Linear System Solvers and 1-Var / 2-Var Linear Regression',
                'Programmer Base-N (DEC/HEX/BIN/OCT) & Bitwise Calculator with Physical Constants',
              ],
              publisher: {
                '@type': 'Organization',
                name: SITE_NAME,
                url: SITE_URL,
              },
            },
            {
              '@type': 'FAQPage',
              mainEntity: FAQS.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.a,
                },
              })),
            },
          ],
        }}
      />

      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
        {/* Hero Header */}
        <section className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
            <FlaskConical className="w-3.5 h-3.5" />
            All-in-One Scientific, Graphing &amp; Calculus Suite
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Scientific &amp; Graphing Calculator
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl">
            Solve complex expressions, plot 2D Cartesian, Polar &amp; Parametric curves, evaluate
            derivatives, definite integrals and limits, compute 4×4 matrix inverses, analyze
            complex numbers, and convert Base-N integers—100% locally in your browser.
          </p>
        </section>

        <AdSlot slot="CALC_TOP" />

        {/* Interactive 6-Mode Calculator Suite */}
        <section aria-label="Scientific and Graphing Calculator Workspace">
          <ScientificCalculatorSuite />
        </section>

        <AdSlot slot="CALC_BOTTOM" />

        {/* Overview & Core Architecture */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-2xl font-bold">
              Complete Guide: Features, Accuracy &amp; How to Use
            </h2>
          </div>

          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Unlike basic handheld-style web calculators that force you to click buttons one number
            at a time, the <strong>CalcHub Scientific &amp; Graphing Calculator</strong> combines a
            full expression parser, a 60-FPS interactive HTML5 graphing engine, a numerical calculus
            workbench, and university-level linear algebra &amp; statistics tools in a single unified
            workspace.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: <Calculator className="w-5 h-5 text-emerald-600" />,
                title: '1. Scientific & Exact Fractions',
                desc: 'Type full algebraic expressions with implicit multiplication (2pi, 3sin(x)), switch between DEG/RAD/GRAD, toggle 2nd functions, convert decimals to exact fractions (S↔D), use memory registers (MC/MR/M+/M−/MS), and recall past results from your calculation tape.',
              },
              {
                icon: <LineChart className="w-5 h-5 text-blue-600" />,
                title: '2. Multi-Mode 2D Graph Plotter',
                desc: 'Plot up to 5 Cartesian equations y = f(x) at once or switch to Polar r(θ) and Parametric (x(t), y(t)). Includes pan/zoom, live trace crosshair, f₁′(x) derivative overlay, shaded ∫[a,b] area, auto root detection, value table, and PNG export.',
              },
              {
                icon: <Sigma className="w-5 h-5 text-purple-600" />,
                title: '3. Numerical Calculus Workbench',
                desc: 'Compute 1st derivatives f′(x), 2nd derivatives f″(x), and tangent line equations using 5-point stencils; evaluate definite integrals with Adaptive Simpson quadrature; inspect left/right limits; run Σ summations & Π products; and find all real roots on [a, b].',
              },
              {
                icon: <Layers className="w-5 h-5 text-amber-600" />,
                title: '4. Complex Numbers & 4×4 Matrices',
                desc: 'Operate on complex numbers z = a + bi (polar conversion, conjugate, powers, exp, ln, sin, cos) and 2×2 to 4×4 matrices (addition, multiplication, determinant, trace, transpose, inverse A⁻¹, RREF, rank, and Ax = b linear systems).',
              },
              {
                icon: <Sparkles className="w-5 h-5 text-rose-600" />,
                title: '5. Polynomials, Systems & Stats',
                desc: 'Find real and complex roots of Quadratic and Cubic polynomials, solve 2×2 linear systems, and analyze datasets for mean, median, mode, quartiles (Q1, Q3, IQR), standard deviation, and linear regression y = mx + b with R².',
              },
              {
                icon: <Cpu className="w-5 h-5 text-teal-600" />,
                title: '6. Base-N Programmer & Constants',
                desc: 'Convert arbitrary integers across Decimal, Hexadecimal, Binary, and Octal simultaneously, run bitwise AND/OR/XOR/NOT/shift logic, and insert 17 built-in scientific constants like c, G, h, Nₐ, kB, and R in one click.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-2"
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  {card.icon}
                  <span>{card.title}</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How to Use Step-by-Step + Formula Examples */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-2xl font-bold">How to Use Each Mode (Step-by-Step)</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-600 dark:text-slate-300">
            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white">
                Evaluating Scientific Expressions
              </h3>
              <ol className="list-decimal pl-5 space-y-1.5">
                <li>
                  Choose <strong>DEG</strong>, <strong>RAD</strong>, or <strong>GRAD</strong> in the
                  top-right bar before running trigonometric expressions.
                </li>
                <li>
                  Type directly with your keyboard or tap buttons on the keypad. Use{' '}
                  <strong>2nd</strong> to access inverse trig (<code className="font-mono">asin</code>
                  ), hyperbolic (<code className="font-mono">sinh</code>), exponentials, and{' '}
                  <code className="font-mono">nCr</code>/<code className="font-mono">nPr</code>.
                </li>
                <li>
                  Press <strong>Enter</strong> or <strong>=</strong> to save the result into{' '}
                  <code className="font-mono">ans</code> and your Calculation Tape. Click{' '}
                  <strong>S↔D</strong> to view repeating decimals as exact fractions.
                </li>
              </ol>
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white">
                Plotting &amp; Tracing Graphs
              </h3>
              <ol className="list-decimal pl-5 space-y-1.5">
                <li>
                  Switch to <strong>Graphing</strong> (or click <strong>Plot f(x)</strong> directly
                  from Scientific or Calculus mode whenever your formula uses{' '}
                  <code className="font-mono">x</code>).
                </li>
                <li>
                  Enter up to 5 functions using <code className="font-mono">x</code> (e.g.{' '}
                  <code className="font-mono">sin(x) + 0.3*x</code>), or switch to{' '}
                  <strong>Polar</strong> (<code className="font-mono">theta</code>) /{' '}
                  <strong>Parametric</strong> (<code className="font-mono">t</code>).
                </li>
                <li>
                  Drag the canvas to pan, scroll to zoom, hover to read exact{' '}
                  <code className="font-mono">(x, y)</code> &amp; slope{' '}
                  <code className="font-mono">f₁′(x)</code>, and tick derivative/integral overlays.
                </li>
              </ol>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-3">
            <h3 className="font-bold text-sm">Ready-to-Try Formula Examples</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs font-mono">
              {[
                ['nCr(52, 5)', '5-card poker hand combinations'],
                ['gamma(0.5)^2', 'Equals π via Gamma function'],
                ['logb(81, 3)', 'Logarithm of 81 base 3 (= 4)'],
                ['x^3 - 3*x', 'Graph with Derivative & Roots'],
                ['4*cos(5*theta)', 'Polar 5-petal rose curve'],
                ['sin(x)/x', 'Classic limit as x → 0 (= 1)'],
              ].map(([formula, note]) => (
                <div
                  key={formula}
                  className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                >
                  <div className="font-bold text-emerald-600 dark:text-emerald-400">{formula}</div>
                  <div className="font-sans text-slate-500 mt-0.5">{note}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Supported Functions & Keyboard Reference */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2.5">
            <Keyboard className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-2xl font-bold">Supported Functions, Constants &amp; Shortcuts</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FUNCTION_GROUPS.map((grp) => (
              <div
                key={grp.title}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5"
              >
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{grp.title}</h3>
                <div className="space-y-2 text-xs">
                  {grp.items.map(([syntax, desc]) => (
                    <div key={syntax} className="flex flex-col">
                      <code className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                        {syntax}
                      </code>
                      <span className="text-slate-500 dark:text-slate-400">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <strong>Keyboard Shortcuts (Scientific Mode):</strong> Press{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-xs">
              Enter
            </kbd>{' '}
            to evaluate and append to Calculation Tape · Use{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-xs">
              ↑
            </kbd>{' '}
            /{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 font-mono text-xs">
              ↓
            </kbd>{' '}
            arrows to cycle through previous expressions · Use{' '}
            <code className="font-mono">^</code> or <code className="font-mono">**</code> for
            exponents, and <code className="font-mono">mod(a, b)</code> for remainder.
          </div>
        </section>

        {/* FAQ */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <HelpCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {FAQS.map((item) => (
              <div key={item.q} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                <h3 className="font-bold text-base text-slate-900 dark:text-white">{item.q}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Dedicated Tools on CalcHub */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold">Related Dedicated Math &amp; Engineering Tools</h2>
          <div className="flex flex-wrap gap-2">
            {[
              ['quadratic', 'Quadratic Equation Solver'],
              ['standard-deviation', 'Standard Deviation Calculator'],
              ['factorial', 'Factorial, nPr & nCr'],
              ['ohms-law', "Ohm's Law Calculator"],
              ['number-base', 'Binary / Hex / Decimal Converter'],
              ['percentage', 'Percentage Calculator'],
            ].map(([slug, label]) => (
              <Link
                key={slug}
                to="/c/$slug"
                params={{ slug }}
                className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-medium hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
