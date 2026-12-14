import type { CalculatorFAQ, CalculatorSource } from "./types";

export interface ContentEnrichment {
  formula?: string;
  extraHowItWorks?: string[];
  extraFaqs?: CalculatorFAQ[];
  sources?: CalculatorSource[];
  lastReviewed?: string;
  relatedGuide?: { href: string; title: string };
}

const REVIEW_DATE = "November 2026";

export const ENRICHMENTS: Record<string, ContentEnrichment> = {
  // === YMYL Financial & Tax ===
  mortgage: {
    formula: "M = P × [r(1 + r)^n] / [(1 + r)^n − 1]  where r = APR / 12, n = years × 12",
    sources: [
      { label: "CFPB — Owning a Home & Mortgage Payment Basics", url: "https://www.consumerfinance.gov/owning-a-home/" },
      { label: "Fannie Mae — Standard Fixed-Rate Amortization Guidance", url: "https://singlefamily.fanniemae.com/" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/mortgage-vs-rent", title: "Mortgage vs. Rent: The Real Monthly Math" },
  },
  loan: {
    formula: "Monthly Payment = P × [r(1 + r)^n] / [(1 + r)^n − 1]",
    sources: [
      { label: "CFPB — Understanding Loan APR vs. Interest Rate", url: "https://www.consumerfinance.gov/ask-cfpb/" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/how-loan-amortization-works", title: "How Loan Amortization Works: Principal, Interest, and Early Payoff" },
  },
  emi: {
    formula: "EMI = [P × R × (1 + R)^N] / [(1 + R)^N − 1]  where R = annual rate / 12 / 100",
    sources: [
      { label: "CFPB — Installment Loan & Amortization Concepts", url: "https://www.consumerfinance.gov/ask-cfpb/" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/how-loan-amortization-works", title: "How Loan Amortization Works: Principal, Interest, and Early Payoff" },
  },
  amortization: {
    formula: "Interest_m = Balance_{m-1} × (APR / 12);  Principal_m = Payment − Interest_m",
    sources: [
      { label: "CFPB — Loan Estimate & Amortization Explainer", url: "https://www.consumerfinance.gov/owning-a-home/loan-estimate/" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/how-loan-amortization-works", title: "How Loan Amortization Works: Principal, Interest, and Early Payoff" },
  },
  "car-loan": {
    formula: "Financed = Price − Down Payment − Trade-In;  Payment = Financed × [r(1+r)^n]/[(1+r)^n−1]",
    sources: [
      { label: "FTC — Financing or Leasing a Car", url: "https://consumer.ftc.gov/articles/financing-or-leasing-car" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/how-loan-amortization-works", title: "How Loan Amortization Works: Principal, Interest, and Early Payoff" },
  },
  "car-payoff": {
    formula: "Months = −ln(1 − r × Balance / Payment) / ln(1 + r)",
    extraHowItWorks: [
      "Unlike a standard car loan calculator that solves for the monthly payment given a fixed term, this payoff calculator solves for time: given your current remaining balance, APR, and the monthly amount you plan to pay, it tells you exactly how many months remain until the balance hits zero.",
      "Adding even $50 to $100 per month above your scheduled minimum lowers the principal faster each cycle, shrinking the interest charged in every future month and cutting months off the end of your loan.",
    ],
    sources: [
      { label: "CFPB — Auto Loans & Prepayment Guidance", url: "https://www.consumerfinance.gov/consumer-tools/auto-loans/" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/how-loan-amortization-works", title: "How Loan Amortization Works: Principal, Interest, and Early Payoff" },
  },
  "debt-payoff": {
    formula: "N = −ln(1 − r × B / P) / ln(1 + r)  for monthly rate r = APR / 12",
    sources: [
      { label: "CFPB — Strategies for Paying Down Debt", url: "https://www.consumerfinance.gov/ask-cfpb/" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/how-to-pay-off-credit-card-debt-faster", title: "Credit Card Interest Math: Why Minimum Payments Take Years" },
  },
  "credit-card-interest": {
    formula: "Monthly Interest ≈ Balance × (APR / 12);  Payoff Months = −ln(1 − rB/P) / ln(1+r)",
    sources: [
      { label: "CFPB — How Credit Card Interest Is Calculated", url: "https://www.consumerfinance.gov/ask-cfpb/how-does-my-credit-card-company-calculate-the-amount-of-interest-i-owe-en-51/" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/how-to-pay-off-credit-card-debt-faster", title: "Credit Card Interest Math: Why Minimum Payments Take Years" },
  },
  "compound-interest": {
    formula: "A = P(1 + r/n)^(nt) + PMT × [((1 + r/n)^(nt) − 1) / (r/n)]",
    sources: [
      { label: "SEC Investor.gov — Compound Interest Calculator & Basics", url: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/how-compound-interest-works", title: "How Compound Interest Actually Works, With Real Numbers" },
  },
  "simple-interest": {
    formula: "I = P × R × T;   Total Amount = P × (1 + R × T)",
    sources: [
      { label: "TreasuryDirect — Simple Interest & Short-Term Bills", url: "https://www.treasurydirect.gov/" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/how-compound-interest-works", title: "How Compound Interest Actually Works, With Real Numbers" },
  },
  "income-tax": {
    formula: "Taxable Income = max(0, Gross Income − Standard Deduction);  Tax = Σ (Slice_i × Marginal Rate_i)",
    sources: [
      { label: "IRS — Federal Income Tax Rates and Brackets", url: "https://www.irs.gov/filing/federal-income-tax-rates-and-brackets" },
      { label: "IRS — Inflation Adjustments & Standard Deduction", url: "https://www.irs.gov/newsroom" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/2026-federal-income-tax-brackets-explained", title: "2026 Federal Income Tax Brackets Explained: Marginal vs. Effective Rate" },
  },
  paycheck: {
    formula: "Per-Paycheck Net = [Gross Salary × (1 − Effective Tax Rate)] / Pay Periods per Year",
    sources: [
      { label: "IRS — Tax Withholding Estimator", url: "https://www.irs.gov/individuals/tax-withholding-estimator" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/reading-your-paycheck", title: "Reading Your Paycheck: Where the Money Goes Before You See It" },
  },
  "take-home-pay": {
    formula: "Take-Home = Gross Pay − Taxes − Retirement Contributions − Pre/Post-Tax Benefits",
    sources: [
      { label: "IRS — Publication 15-T Federal Income Tax Withholding", url: "https://www.irs.gov/publications/p15t" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/2026-federal-income-tax-brackets-explained", title: "2026 Federal Income Tax Brackets Explained: Marginal vs. Effective Rate" },
  },
  vat: {
    formula: "Add VAT: Gross = Net × (1 + r);   Extract VAT: Net = Gross / (1 + r);   VAT = Gross − Net  (where r = VAT% / 100)",
    extraHowItWorks: [
      "Adding Value Added Tax (VAT) multiplies a net pre-tax price by (1 + VAT rate). For example, adding 20% UK VAT to a £100 net invoice produces £20 of VAT and a £120 gross total.",
      "Removing VAT from a tax-inclusive price requires dividing by (1 + rate)—not subtracting the percentage directly. On a £120 VAT-inclusive receipt at 20%, dividing £120 ÷ 1.20 gives £100 net and £20 VAT (whereas subtracting 20% of £120 would mistakenly give £96).",
      "Common standard VAT rates by region: UK 20% (reduced 5%), Germany 19%, France 20%, Netherlands and Spain 21%, Italy 22%, Ireland/Poland/Portugal 23%, Sweden/Denmark/Norway 25%, Australia/New Zealand GST 10%–15%, and UAE/Saudi GCC VAT 5%–15%.",
    ],
    extraFaqs: [
      {
        q: "Why can't I just subtract 20% to remove 20% VAT from a gross total?",
        a: "Because the 20% VAT was calculated on the smaller net price, not the larger gross price. Dividing the gross total by 1.20 recovers the true pre-tax net figure.",
      },
      {
        q: "What is the difference between zero-rated and VAT-exempt goods?",
        a: "Both charge 0% VAT to the customer, but businesses selling zero-rated goods can usually still reclaim VAT paid on their own business expenses, whereas exempt businesses generally cannot.",
      },
      {
        q: "Is VAT calculated before or after a trade discount?",
        a: "In most VAT jurisdictions, VAT is charged on the final discounted price actually paid by the customer, not the original pre-discount list price.",
      },
    ],
    sources: [
      { label: "GOV.UK — UK VAT Rates for Goods and Services", url: "https://www.gov.uk/vat-rates" },
      { label: "European Commission — EU VAT Rates Overview", url: "https://taxation-customs.ec.europa.eu/taxation/vat/vat-directive/vat-rates_en" },
    ],
    lastReviewed: "December 2026",
  },
  "401k": {
    formula: "FV = Balance(1 + r)^n + (Employee + Employer Monthly Contribution) × [((1+r)^n − 1)/r]",
    sources: [
      { label: "IRS — 401(k) Contribution Limits", url: "https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/how-compound-interest-works", title: "How Compound Interest Actually Works, With Real Numbers" },
  },
  retirement: {
    formula: "Projected Balance = Current Savings(1 + r)^t + Annual Savings × [((1+r)^t − 1)/r]",
    sources: [
      { label: "Social Security Administration — Retirement Planning Resources", url: "https://www.ssa.gov/retirement" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/how-compound-interest-works", title: "How Compound Interest Actually Works, With Real Numbers" },
  },
  "break-even": {
    formula: "Break-Even Units = Fixed Costs / (Price − Variable Cost);  Break-Even Revenue = Units × Price",
    extraHowItWorks: [
      "Every unit sold contributes its contribution margin (selling price minus variable cost per unit) toward paying off fixed overhead like rent, equipment leases, and salaried payroll. Once cumulative contribution margin equals fixed costs, you reach break-even.",
      "This unified calculator reports both the exact unit volume required and the equivalent dollar break-even revenue, along with your unit contribution margin percentage so you can test pricing changes or supplier cost increases.",
    ],
    extraFaqs: [
      {
        q: "How do I find break-even revenue if I only know my margin percentage?",
        a: "Divide fixed costs by your contribution margin percentage expressed as a decimal (e.g., $10,000 / 0.40 = $25,000). Entering any price and variable cost with that same ratio here (such as $100 price and $60 variable cost) gives the exact break-even revenue.",
      },
    ],
    sources: [
      { label: "U.S. Small Business Administration — Calculate Your Break-Even Point", url: "https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs" },
    ],
    lastReviewed: REVIEW_DATE,
  },
  "profit-margin": {
    formula: "Gross Margin % = [(Revenue − Cost) / Revenue] × 100;  Markup % = [(Revenue − Cost) / Cost] × 100",
    extraHowItWorks: [
      "Always verify whether a target percentage refers to margin (a share of selling price) or markup (a percentage added onto wholesale cost). Confusing the two is a classic retail pricing mistake that undercuts profitability.",
    ],
    lastReviewed: REVIEW_DATE,
  },

  // === YMYL Health & Fitness ===
  bmi: {
    formula: "Metric: BMI = weight(kg) / height(m)²;   US: BMI = 703 × weight(lb) / height(in)²",
    sources: [
      { label: "CDC — About Adult BMI", url: "https://www.cdc.gov/bmi/about/index.html" },
      { label: "WHO — Body Mass Index Classifications", url: "https://www.who.int/data/gho/data/themes/topics/topic-details/GHO/body-mass-index" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/bmi-explained", title: "BMI Explained: What the Number Can and Can't Tell You" },
  },
  bmr: {
    formula: "Mifflin-St Jeor: 10×weight(kg) + 6.25×height(cm) − 5×age + s  (s = +5 male, −161 female)",
    sources: [
      { label: "USDA — Dietary Reference Intakes & Energy Requirements", url: "https://www.nal.usda.gov/human-nutrition-and-food-safety/dri-calculator" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/calories-bmr-and-macros-explained", title: "BMR, TDEE, and Macros: How Daily Calorie Targets Actually Work" },
  },
  calorie: {
    formula: "TDEE = BMR (Mifflin-St Jeor) × Activity Multiplier (1.2 to 1.9)",
    sources: [
      { label: "NIDDK — Body Weight Planner & Energy Balance", url: "https://www.niddk.nih.gov/bwp" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/calories-bmr-and-macros-explained", title: "BMR, TDEE, and Macros: How Daily Calorie Targets Actually Work" },
  },
  macros: {
    formula: "Protein & Carbs = 4 kcal/g;  Fat = 9 kcal/g;  Grams = (Calories × Split %) / kcal per g",
    sources: [
      { label: "Dietary Guidelines for Americans — Macronutrient Ranges", url: "https://www.dietaryguidelines.gov/" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/calories-bmr-and-macros-explained", title: "BMR, TDEE, and Macros: How Daily Calorie Targets Actually Work" },
  },
  "body-fat": {
    formula: "US Navy Method using circumference ratios (waist, neck, hips, and height in cm)",
    sources: [
      { label: "NIH / PubMed — Hodgdon & Beckett US Navy Body Composition Equations", url: "https://pubmed.ncbi.nlm.nih.gov/" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/bmi-explained", title: "BMI Explained: What the Number Can and Can't Tell You" },
  },
  "blood-pressure-category": {
    formula: "Normal: <120 & <80 | Elevated: 120–129 & <80 | Stage 1: 130–139 or 80–89 | Stage 2: ≥140 or ≥90 | Crisis: >180 and/or >120 mmHg",
    sources: [
      { label: "American Heart Association — Understanding Blood Pressure Readings", url: "https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings" },
    ],
    lastReviewed: REVIEW_DATE,
    relatedGuide: { href: "/guides/understanding-blood-pressure-numbers", title: "Understanding Blood Pressure Readings: Systolic, Diastolic, and AHA Stages" },
  },
  "pregnancy-weight-gain": {
    formula: "IOM Ranges: Underweight 28–40 lb | Normal 25–35 lb | Overweight 15–25 lb | Obese 11–20 lb (singleton)",
    sources: [
      { label: "CDC — Weight Gain During Pregnancy", url: "https://www.cdc.gov/maternal-infant-health/pregnancy-weight/index.html" },
      { label: "ACOG — Weight Gain During Pregnancy Guidance", url: "https://www.acog.org/" },
    ],
    lastReviewed: REVIEW_DATE,
  },
  "pregnancy-due-date": {
    formula: "Naegele's Rule: Due Date = First Day of Last Menstrual Period + 280 days (40 weeks)",
    sources: [
      { label: "ACOG — Methods for Estimating the Due Date", url: "https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2017/05/methods-for-estimating-the-due-date" },
    ],
    lastReviewed: REVIEW_DATE,
  },
  "heart-rate-zones": {
    formula: "Max HR ≈ 220 − age;  Zone ranges at 50–60%, 60–70%, 70–80%, 80–90%, and 90–100% of Max HR",
    extraHowItWorks: [
      "Training zones split exercise intensity into five bands of estimated maximum heart rate (MHR): Zone 1 (50–60% MHR) for warm-ups and active recovery, Zone 2 (60–70% MHR) for conversational aerobic base building, Zone 3 (70–80% MHR) for steady tempo work, Zone 4 (80–90% MHR) near lactate threshold, and Zone 5 (90–100% MHR) for short peak-effort intervals.",
      "Quick benchmark example: for a 30-year-old (estimated MHR = 190 bpm), Zone 2 spans 114–133 bpm, Zone 3 spans 133–152 bpm, and Zone 4 spans 152–171 bpm. For a 45-year-old (estimated MHR = 175 bpm), Zone 2 drops to 105–123 bpm.",
      "Keep in mind that 220 − age is a population average with a standard deviation of roughly ±10 to 12 bpm, and heart-rate-lowering medications such as beta-blockers shift target zones downward—use perceived exertion alongside pulse readings.",
    ],
    extraFaqs: [
      {
        q: "Which heart rate zone is best for aerobic fitness and fat oxidation?",
        a: "Zone 2 (60–70% of max heart rate, where you can still speak in full sentences) maximizes aerobic mitochondrial adaptation and lets you accumulate high weekly training volume without overtraining.",
      },
      {
        q: "How accurate is the 220 minus age formula?",
        a: "It provides a reliable starting estimate for most adults, though individual maximum heart rates vary by 10+ bpm due to genetics. Well-trained athletes often refine their zones using a supervised field test or Karvonen heart rate reserve.",
      },
    ],
    sources: [
      { label: "American Heart Association — Target Heart Rates Chart", url: "https://www.heart.org/en/healthy-living/fitness/fitness-basics/target-heart-rates" },
    ],
    lastReviewed: "December 2026",
    relatedGuide: { href: "/guides/understanding-blood-pressure-numbers", title: "Understanding Blood Pressure Readings: Systolic, Diastolic, and AHA Stages" },
  },
  pace: {
    formula: "Pace = Total Time / Distance;   Speed = Distance / Hours;   Finish Time = Target Distance × Pace",
    extraHowItWorks: [
      "Running pace measures minutes per kilometer or minutes per mile, whereas speed measures kilometers or miles per hour. Because 1 mile = 1.609344 km, a 5:00 min/km pace equals 8:03 min/mile (12.0 km/h or 7.46 mph), and a 6:00 min/km pace equals 9:39 min/mile.",
      "Common race finish benchmarks: holding 5:00 min/km yields a 25:00 5K, 50:00 10K, 1:45:29 Half Marathon (21.1 km), and 3:30:59 Marathon (42.2 km). Holding 8:00 min/mile yields a 24:51 5K, 49:43 10K, 1:44:53 Half Marathon, and 3:29:45 Marathon.",
      "For longer events, aim for even splits or a slight negative split (running the second half 1–2% faster than the first) rather than banking early time that spikes fatigue late in the race.",
    ],
    extraFaqs: [
      {
        q: "How do I quickly convert min/km to min/mile?",
        a: "Multiply your pace in seconds per kilometer by 1.60934 to get seconds per mile. For example, 300 seconds (5:00/km) × 1.60934 = 482.8 seconds, or 8:03/mile.",
      },
      {
        q: "Why did my GPS watch measure slightly faster pace than my official race result?",
        a: "Official courses measure the shortest possible tangent path; weaving around runners or running wide on turns adds extra distance to your watch, making your average watch pace look faster than your chip-timed pace.",
      },
      {
        q: "What are the exact Half Marathon and Marathon distances?",
        a: "A Half Marathon is 21.0975 km (13.1094 miles) and a full Marathon is 42.195 km (26.2188 miles).",
      },
    ],
    sources: [
      { label: "NIST — Mile and Kilometer Conversion Standards", url: "https://www.nist.gov/pml/owm/metric-si/unit-conversion" },
    ],
    lastReviewed: "December 2026",
  },
  bac: {
    formula: "Widmark Equation: BAC = [(Standard Drinks × 5.14) / (Weight_lb × r)] − (0.015 × Hours)  (r = 0.68 M / 0.55 F)",
    sources: [
      { label: "NHTSA — Impaired Driving & Blood Alcohol Concentration", url: "https://www.nhtsa.gov/risky-driving/drunk-driving" },
    ],
    lastReviewed: REVIEW_DATE,
  },

  // === Thin Math, Converter, Everyday, DIY, Cooking, Auto, Business, Fun Expansions ===
  exponent: {
    formula: "y = base^exponent   (for x^(1/n) = ⁿ√x,  x^(-n) = 1 / x^n)",
    extraHowItWorks: [
      "Powers appear throughout compound financial growth, decibel ratios, computer memory sizes (2^10 = 1,024 bytes), and geometric scaling. Remember the order of operations: exponentiation binds tighter than negation, so -3^2 in many formulas means -(3^2) = -9 unless written (-3)^2 = 9.",
      "Quick mental anchors: 2^10 ≈ 10^3 (1,024), 2^20 ≈ 10^6 (about 1 million), and any non-zero number raised to the 0 power equals 1.",
    ],
    extraFaqs: [
      { q: "How do negative exponents work?", a: "A negative exponent means taking the reciprocal of the positive power: 10^-3 = 1 / 10^3 = 0.001." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  "square-root": {
    formula: "√x = x^(1/2);   y = √x implies y² = x for y ≥ 0",
    extraHowItWorks: [
      "Principal square roots return the non-negative root of a number. In algebra, solving x² = 25 yields both +5 and -5, whereas the √25 symbol denotes +5 specifically.",
      "Square roots show up in the Pythagorean theorem (c = √(a² + b²)), standard deviation formulas, diagonal screen or room measurements, and electrical RMS calculations.",
    ],
    extraFaqs: [
      { q: "Can a real number have a negative square root?", a: "No real number squared is negative. Square roots of negative numbers require complex/imaginary numbers (i = √-1)." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  logarithm: {
    formula: "log_b(x) = ln(x) / ln(b)   where b^y = x  (x > 0, b > 0, b ≠ 1)",
    extraHowItWorks: [
      "Logarithms are the inverse of exponentiation: log_10(1,000) = 3 because 10^3 = 1,000. Common bases include base 10 (pH scale, Richter scale, decibels), base e ≈ 2.71828 (continuous compounding and calculus), and base 2 (information theory and binary trees).",
      "Change-of-base identity lets you compute any base using natural logarithms: log_b(x) = ln(x) ÷ ln(b).",
    ],
    extraFaqs: [
      { q: "Why is log of 0 or a negative number undefined?", a: "No real exponent can turn a positive base into zero or a negative result, so the domain of real logarithms is strictly x > 0." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  quadratic: {
    formula: "ax² + bx + c = 0   ⇒   x = (−b ± √(b² − 4ac)) / (2a),   Discriminant Δ = b² − 4ac",
    extraHowItWorks: [
      "The discriminant Δ = b² − 4ac determines the nature of the equation's roots before you even finish solving: if Δ > 0, the parabola crosses the x-axis twice (two distinct real roots); if Δ = 0, its vertex touches the x-axis at a single repeated root x = −b/(2a); and if Δ < 0, the parabola never crosses the x-axis, yielding two complex conjugate roots (−b ± i√|Δ|)/(2a).",
      "Every quadratic equation also defines a parabola whose turning point (vertex) sits at h = −b/(2a) and k = a·h² + b·h + c. When a > 0 the parabola opens upward (minimum at k); when a < 0 it opens downward (maximum at k).",
      "Quadratic models appear in projectile motion (height vs. time under gravity), stopping-distance physics, profit optimization curves, and lens or antenna geometry.",
    ],
    extraFaqs: [
      {
        q: "What does a negative discriminant mean?",
        a: "When b² − 4ac < 0, there are no real x-intercepts. Instead, the solutions are complex numbers containing the imaginary unit i = √−1.",
      },
      {
        q: "Why can't coefficient a equal zero?",
        a: "If a = 0, the x² term disappears and the equation becomes linear (bx + c = 0), which has only one root x = −c/b and cannot be divided by 2a.",
      },
      {
        q: "How do I check my quadratic roots quickly?",
        a: "By Vieta's formulas, the sum of the two roots always equals −b/a and their product always equals c/a.",
      },
    ],
    lastReviewed: "December 2026",
  },
  "lcm-gcd": {
    formula: "GCD via Euclid's Algorithm;   LCM(a, b) = |a × b| / GCD(a, b)",
    extraHowItWorks: [
      "Euclid's algorithm repeatedly replaces the larger number with its remainder when divided by the smaller until the remainder hits zero. It scales effortlessly to huge integers where prime factorization would be slow.",
      "You use GCD to simplify fractions to lowest terms (dividing numerator and denominator by their GCD) and LCM to find common denominators or synchronized repeating intervals.",
    ],
    extraFaqs: [
      { q: "How are LCM and GCD related?", a: "For any two positive integers a and b, a × b always equals GCD(a, b) × LCM(a, b)." },
    ],
    lastReviewed: REVIEW_DATE,
  },
  ratio: {
    formula: "a / b = c / d   ⇒   d = (b × c) / a",
    extraHowItWorks: [
      "Cross-multiplication solves any missing term in a proportion: if 3 parts cement mix with 5 parts sand, scaling to 12 parts cement gives (5 × 12) ÷ 3 = 20 parts sand.",
      "Useful for aspect ratios (16:9 screens), recipe scaling, map scales, gear ratios, and diluted cleaning or chemical solutions.",
      "Common standard aspect ratios and scaling benchmarks: 16:9 widescreen matches 1920×1080 (Full HD) and 3840×2160 (4K), 4:3 matches classic 1024×768 displays, and 1:2:3 or 1:2:4 concrete mix ratios scale linearly by multiplying every part by the same batch factor.",
    ],
    extraFaqs: [
      {
        q: "How do I simplify a ratio like 24:36 to lowest terms?",
        a: "Divide both sides by their greatest common divisor (GCD). For 24 and 36, the GCD is 12, giving 24÷12 : 36÷12 = 2:3.",
      },
      {
        q: "What is the difference between a ratio and a fraction?",
        a: "A ratio such as 2:3 compares part to part (2 parts A for every 3 parts B), whereas the corresponding fraction of the whole is 2 / (2 + 3) = 2/5 (40%).",
      },
      {
        q: "How do I scale a three-part ratio like 1:2:3?",
        a: "Multiply all three terms by the exact same multiplier. To triple a 1:2:3 batch, multiply each number by 3 to get 3:6:9.",
      },
    ],
    lastReviewed: "December 2026",
  },
  average: {
    formula: "Arithmetic Mean = (x₁ + x₂ + ... + xₙ) / n",
    extraHowItWorks: [
      "The arithmetic mean summarizes a dataset's center by weighting every value equally. Because extreme outliers pull the mean heavily, pair it with median and standard deviation whenever data is skewed (such as home prices or salaries).",
    ],
    relatedGuide: { href: "/guides/how-to-calculate-gpa-and-weighted-grades", title: "How GPA and Weighted Course Grades Are Calculated" },
    lastReviewed: REVIEW_DATE,
  },
  matrix: {
    formula: "det([[a, b], [c, d]]) = a·d − b·c;   (A·B)ᵢⱼ = Σ Aᵢₖ·Bₖⱼ",
    extraHowItWorks: [
      "A 2×2 matrix determinant measures how much the linear transformation scales area (and flips orientation when negative). If det(A) = 0, the matrix is singular and has no inverse.",
      "Matrix multiplication applies row-by-column dot products, used across 3D graphics transforms, systems of linear equations, and economic input-output models.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  scientific: {
    formula: "IEEE-754 double-precision floating-point evaluation with trig (rad/deg), powers, and roots",
    extraHowItWorks: [
      "Standard operator precedence applies (parentheses, exponents, multiplication/division left to right, addition/subtraction). Switch angle mode between degrees and radians before evaluating sine, cosine, or tangent.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "kg-lbs": {
    formula: "1 kg = 2.20462262 lb;   1 lb = 0.45359237 kg (exact international avoirdupois pound)",
    extraHowItWorks: [
      "Quick reference benchmarks: 50 kg = 110.2 lb, 60 kg = 132.3 lb, 70 kg = 154.3 lb, 80 kg = 176.4 lb, and 100 kg = 220.5 lb. For quick mental math, multiply kilograms by 2 and add 10% (e.g. 70 × 2 + 14 = 154 lb).",
      "Used daily for gym plate loading, luggage airline limits (23 kg = 50.7 lb standard checked bag), parcel shipping, and pediatric or fitness tracking.",
    ],
    sources: [
      { label: "NIST — Weights and Measures Conversion Factors", url: "https://www.nist.gov/pml/owm/metric-si/unit-conversion" },
    ],
    lastReviewed: REVIEW_DATE,
  },
  "meters-feet": {
    formula: "1 meter = 3.2808399 feet = 39.3701 inches;   1 international foot = 0.3048 meters exactly",
    extraHowItWorks: [
      "Quick reference benchmarks: 1 m = 3.28 ft, 2 m = 6.56 ft, 5 m = 16.40 ft, 10 m = 32.81 ft, and 100 m = 328.08 ft. For mental estimates, multiply meters by 3.28 or divide feet by 3.28.",
      "Helpful for architectural blueprints, ceiling heights, athletic track distances, swimming pool lengths, and aviation altitude readings.",
    ],
    sources: [
      { label: "NIST — Length Conversion Standards", url: "https://www.nist.gov/pml/owm/metric-si/unit-conversion" },
    ],
    lastReviewed: REVIEW_DATE,
  },
  "miles-km": {
    formula: "1 international mile = 1.609344 km exactly;   1 km = 0.621371 miles",
    extraHowItWorks: [
      "Quick running and road-trip anchors: 5 km = 3.11 mi, 10 km = 6.21 mi, 21.1 km (half marathon) = 13.11 mi, 42.2 km (marathon) = 26.22 mi, and 60 mph ≈ 96.6 km/h.",
      "For quick mental estimation, Fibonacci numbers give an uncanny shortcut: 5 mi ≈ 8 km, 8 mi ≈ 13 km, 13 mi ≈ 21 km.",
    ],
    sources: [
      { label: "NIST — Mile and Kilometer Definitions", url: "https://www.nist.gov/pml/owm/metric-si/unit-conversion" },
    ],
    lastReviewed: REVIEW_DATE,
  },
  "celsius-fahrenheit": {
    formula: "°F = (°C × 9/5) + 32;   °C = (°F − 32) × 5/9",
    extraHowItWorks: [
      "Reference points: 0 °C = 32 °F (water freezes), 20 °C = 68 °F (comfortable room), 37 °C = 98.6 °F (body temp), 100 °C = 212 °F (water boils), and -40 °C = -40 °F (where both scales meet).",
    ],
    sources: [
      { label: "NIST — Temperature Scales & Conversion", url: "https://www.nist.gov/pml/owm/metric-si/unit-conversion" },
    ],
    lastReviewed: REVIEW_DATE,
  },
  "temperature-converter": {
    formula: "K = °C + 273.15;   °F = °C × 1.8 + 32;   °R = °F + 459.67",
    extraHowItWorks: [
      "Unlike Celsius and Fahrenheit, Kelvin (K) and Rankine (°R) are absolute thermodynamic scales starting at absolute zero (0 K = -273.15 °C = -459.67 °F), where thermal molecular motion reaches its minimum.",
      "Always use Kelvin when applying the ideal gas law (PV = nRT), thermal radiation equations, or color temperature specs.",
    ],
    sources: [
      { label: "NIST — SI Unit of Thermodynamic Temperature (Kelvin)", url: "https://www.nist.gov/si-redefinition/kelvin" },
    ],
    lastReviewed: REVIEW_DATE,
  },
  "angle-converter": {
    formula: "radians = degrees × (π / 180);   gradians = degrees × (10 / 9);   turns = degrees / 360",
    extraHowItWorks: [
      "A full circle equals 360 degrees, 2π radians (≈ 6.2832 rad), 400 gradians (used in European surveying), or 1 full turn. Right angles correspond to 90°, π/2 rad, or 100 grad.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "area-converter": {
    formula: "1 acre = 43,560 sq ft = 4,046.86 m²;   1 hectare = 10,000 m² = 2.47105 acres",
    extraHowItWorks: [
      "Area conversions square the underlying linear ratio: because 1 meter = 3.28084 feet, 1 square meter = 3.28084² = 10.7639 square feet. Keep that squaring step in mind when converting floor plans or land parcels.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "length-converter": {
    formula: "All conversions route through the exact SI meter (1 in = 2.54 cm, 1 ft = 0.3048 m, 1 mi = 1,609.344 m)",
    extraHowItWorks: [
      "Routing every unit through meters guarantees exact consistency across imperial, US customary, nautical (1 nmi = 1,852 m), and metric measurements without cumulative rounding drift.",
    ],
    sources: [
      { label: "NIST — SI Units of Length", url: "https://www.nist.gov/pml/owm/metric-si/si-units-length" },
    ],
    lastReviewed: REVIEW_DATE,
  },
  "days-until": {
    formula: "Days Remaining = ceil((Target Date − Today at Local Midnight) / 86,400,000 ms)",
    extraHowItWorks: [
      "Useful for project deadlines, exam prep, contract notice windows, visa stay limits, and travel countdowns. Note that daylight saving transitions change a single day's length to 23 or 25 hours, which calendar-day counting normalizes safely.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "date-diff": {
    formula: "Total Days = |Date B − Date A| / 86,400,000 ms (adjusted for UTC midnight)",
    extraHowItWorks: [
      "Calendar months vary between 28 and 31 days, and leap years occur every 4 years (except centuries not divisible by 400). Calculating via calendar boundaries handles both exact day counts and week/month breakdowns cleanly.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "meeting-planner": {
    formula: "Local Time = UTC Time + Standard Offset + DST Adjustment (per IANA Time Zone)",
    extraHowItWorks: [
      "Finding overlap across distant regions comes down to comparing working-day windows in each participant's local clock. Between US Eastern (ET) and London (UK), there is normally a 5-hour gap, leaving a comfortable 4-hour overlap from 9:00 AM–1:00 PM ET (2:00 PM–6:00 PM London).",
      "Between US Pacific (PT) and South Asia (India UTC+5:30 or Pakistan UTC+5), the offset spans 12 to 13.5 hours—meaning morning calls on the US West Coast (7:30–9:30 AM PT) land in the evening in Karachi or Bengaluru (7:30–10:00 PM), while late-afternoon PT aligns with the next morning in Asia.",
      "Watch out for two calendar traps: non-integer offsets like India (UTC+5:30), Nepal (UTC+5:45), and Newfoundland (UTC-3:30), plus mismatched Daylight Saving Time dates—North America springs forward earlier in March and falls back later in November than Europe, temporarily shifting transatlantic gaps by 1 hour for a few weeks each year.",
    ],
    extraFaqs: [
      {
        q: "Why does the time difference between New York and London change for a few weeks each year?",
        a: "The US and Canada switch clocks on the second Sunday in March and first Sunday in November, whereas the UK and EU switch on the last Sundays of March and October. During those transition weeks, the gap shifts from 5 hours to 4 hours.",
      },
      {
        q: "Which regions use half-hour or 45-minute time zone offsets?",
        a: "Notable examples include India (UTC+5:30), Sri Lanka (UTC+5:30), Iran (UTC+3:30), Myanmar (UTC+6:30), Central Australia (UTC+9:30), Newfoundland (UTC-3:30), and Nepal (UTC+5:45).",
      },
      {
        q: "What is the best time for a three-way US, Europe, and Asia call?",
        a: "Typically 8:00–9:00 AM US Eastern time, which corresponds to early afternoon in Europe (1:00–3:00 PM) and evening in South/Southeast Asia (5:00–9:00 PM).",
      },
    ],
    sources: [
      { label: "IANA — Official Time Zone Database (tzdb)", url: "https://www.iana.org/time-zones" },
      { label: "NIST — Official U.S. Time & UTC Reference", url: "https://time.gov/" },
    ],
    lastReviewed: "December 2026",
  },
  "random-number": {
    formula: "n = min + floor(random() × (max − min + 1))",
    extraHowItWorks: [
      "Generates uniformly distributed integers between your inclusive lower and upper bounds right inside the browser. Handy for classroom sampling, giveaway draws, board games, and quick simulations.",
      "For cryptographic tokens, API secrets, or passwords, use our dedicated Password Generator backed by window.crypto.getRandomValues().",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "countdown-timer": {
    formula: "Remaining ms = Target Epoch Timestamp − Date.now()",
    extraHowItWorks: [
      "Measuring against a target wall-clock timestamp rather than counting raw setInterval ticks prevents the timer from drifting slowly if your browser throttles background tabs.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  stopwatch: {
    formula: "Elapsed ms = Accumulated ms + (Date.now() − Resume Timestamp)",
    extraHowItWorks: [
      "Recording lap splits against a monotonic epoch reference ensures split accuracy even when switching browser tabs during workouts, presentations, or lab timing.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "roman-numeral": {
    formula: "Greedy subtraction table: M(1000), CM(900), D(500), CD(400), C(100), XC(90), L(50), XL(40), X(10), IX(9), V(5), IV(4), I(1)",
    extraHowItWorks: [
      "Modern subtractive Roman notation allows up to three consecutive identical symbols (III = 3, XXX = 30) and subtractive pairs only for powers of 10 immediately preceding the next step (IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900). Standard range covers 1 to 3,999.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  percentage: {
    formula: "X% of Y = (X / 100) × Y;   X is what % of Y = (X / Y) × 100",
    extraHowItWorks: [
      "Remember that percentage increases and decreases are asymmetric: raising 100 by 20% gives 120, whereas cutting 120 by 20% drops to 96—not back to 100—because the second percentage applies to the larger base.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  fraction: {
    formula: "a/b + c/d = (ad + bc) / bd, simplified by dividing numerator & denominator by GCD",
    extraHowItWorks: [
      "Every fractional result is automatically reduced to lowest terms using Euclid's greatest common divisor algorithm and shown alongside its decimal equivalent for woodworking, cooking, and algebra checks.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "cups-to-grams": {
    formula: "Weight (g) = Volume (US cups) × 236.588 mL × Ingredient Bulk Density (g/mL)",
    extraHowItWorks: [
      "A cup measures volume while grams measure mass, so the same 1-cup scoop weighs dramatically differently depending on the ingredient. One US cup (236.6 mL) of water weighs ~237 g, whereas 1 cup of sifted all-purpose flour weighs only ~120 g.",
      "Quick 1-US-cup kitchen weight benchmarks: all-purpose flour ~120 g (bread flour ~127 g), powdered/icing sugar ~120 g, cocoa powder ~85 g, rolled oats ~90 g, granulated white sugar ~200 g, packed brown sugar ~213–220 g, butter ~227 g (2 US sticks), uncooked white rice ~185–195 g, and honey or maple syrup ~340 g.",
      "How you fill the cup matters just as much as the recipe: dipping a measuring cup straight into a flour bag compacts the flour and can pack 150 g into a single cup—25% more than fluffing, spooning, and leveling off at 120 g.",
    ],
    extraFaqs: [
      {
        q: "Is a US cup the same size as a metric cup or UK cup?",
        a: "No. A standard US customary cup is 236.59 mL (about 240 mL in nutrition labeling), an Australian/metric cup is 250 mL, and a traditional UK imperial cup is 284 mL.",
      },
      {
        q: "Why do professional baking recipes list flour and sugar in grams instead of cups?",
        a: "Dry ingredients compress easily depending on humidity and scooping technique. Weighing on a digital kitchen scale eliminates up to 20–30% volume error so cakes and breads turn out consistently.",
      },
      {
        q: "How many grams is half a cup of butter or sugar?",
        a: "Half a US cup equals 113.5 g (1 stick) of butter and roughly 100 g of granulated white sugar.",
      },
    ],
    sources: [
      { label: "USDA FoodData Central — Standard Food Weight Reference", url: "https://fdc.nal.usda.gov/" },
      { label: "NIST — US Customary to Metric Cooking Equivalents", url: "https://www.nist.gov/pml/owm/metric-si/unit-conversion" },
    ],
    lastReviewed: "December 2026",
  },
  "oven-temp": {
    formula: "°F = °C × 9/5 + 32;   Convection (fan) ≈ Standard °F − 25 °F (−15 °C)",
    extraHowItWorks: [
      "Quick kitchen reference: Gas Mark 3 = 325 °F / 165 °C, Gas Mark 4 = 350 °F / 175 °C, Gas Mark 6 = 400 °F / 205 °C, Gas Mark 7 = 425 °F / 220 °C. When using a fan-assisted convection oven, drop recipe temperature by roughly 25 °F (15 °C) or check doneness 10–15% earlier.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "baking-measure": {
    formula: "Baker's % = (Ingredient Weight / Total Flour Weight) × 100%",
    extraHowItWorks: [
      "Professional bakers express every ingredient relative to total flour weight (which is always set to 100%). That lets you scale a 68% hydration sourdough formula from one loaf to twenty loaves without changing crumb texture.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "cooking-time": {
    formula: "Total Roast Time ≈ Base Warmup + (Weight_lb × Minutes per lb)",
    extraHowItWorks: [
      "Always pair time-per-pound guidelines with an instant-read digital meat thermometer. USDA food safety standards require poultry to reach 165 °F (74 °C) and ground meats 160 °F (71 °C) regardless of elapsed oven minutes.",
    ],
    sources: [
      { label: "USDA FSIS — Safe Minimum Internal Temperature Chart", url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart" },
    ],
    lastReviewed: REVIEW_DATE,
  },
  "pour-calc": {
    formula: "Water Weight = Coffee Weight × Target Ratio (e.g., 1:16)",
    extraHowItWorks: [
      "Brewing by gram scale eliminates volumetric scooping errors caused by dark vs. light roast bean density. Most specialty pour-over recipes start around 1:15 to 1:17 (60–65 g coffee per liter of water).",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "square-footage": {
    formula: "Area = Length × Width   (144 sq in = 1 sq ft;  9 sq ft = 1 sq yd)",
    extraHowItWorks: [
      "Break L-shaped rooms or open-concept spaces into separate rectangles, compute each rectangle's square footage, and sum them together. Subtract closets, cabinetry footprints, or islands if estimating flooring material only.",
    ],
    relatedGuide: { href: "/guides/concrete-paint-and-tile-estimating-guide", title: "DIY Material Estimating: Waste Factors for Concrete, Tile, and Paint" },
    lastReviewed: REVIEW_DATE,
  },
  tile: {
    formula: "Tiles Needed = ceil((Room Area × (1 + Waste%)) / Single Tile Area)",
    extraHowItWorks: [
      "Always order from a single manufacturer dye lot / caliber batch and keep 2–4 spare tiles in storage for future plumbing or subfloor repairs.",
    ],
    relatedGuide: { href: "/guides/concrete-paint-and-tile-estimating-guide", title: "DIY Material Estimating: Waste Factors for Concrete, Tile, and Paint" },
    lastReviewed: REVIEW_DATE,
  },
  concrete: {
    formula: "Cubic Yards = (Length_ft × Width_ft × (Thickness_in / 12)) / 27",
    extraHowItWorks: [
      "One cubic yard equals 27 cubic feet and fills roughly forty-five 80-lb pre-mixed bags (at ~0.60 cu ft per bag). For pours over 1.5 cubic yards, ready-mix delivery is usually faster and more consistent than hand-mixing bags.",
    ],
    relatedGuide: { href: "/guides/concrete-paint-and-tile-estimating-guide", title: "DIY Material Estimating: Waste Factors for Concrete, Tile, and Paint" },
    lastReviewed: REVIEW_DATE,
  },
  mulch: {
    formula: "Cubic Yards = (Area_sq_ft × (Depth_in / 12)) / 27;   2 cu ft Bags = Cubic Yards × 13.5",
    extraHowItWorks: [
      "Standard landscaping depth is 2–3 inches around established perennials and shrubs; avoid piling mulch directly against tree trunks ('mulch volcanoes' trap moisture and invite rot).",
    ],
    relatedGuide: { href: "/guides/concrete-paint-and-tile-estimating-guide", title: "DIY Material Estimating: Waste Factors for Concrete, Tile, and Paint" },
    lastReviewed: REVIEW_DATE,
  },
  roofing: {
    formula: "Roofing Squares = Adjusted Roof Area / 100 sq ft  (usually 3 bundles per square)",
    extraHowItWorks: [
      "Steep roof pitches increase actual surface area relative to the house's flat ground footprint, and valleys/hips require extra starter and ridge-cap shingles—add 10–15% waste for complex rooflines.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "fuel-cost": {
    formula: "Trip Fuel Cost = (Distance / MPG) × Fuel Price per Gallon",
    extraHowItWorks: [
      "Remember that highway speeds above 65–70 mph increase aerodynamic drag rapidly and can drop real-world MPG by 10–20% compared to EPA combined ratings, especially with roof racks or headwinds.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "gas-mileage": {
    formula: "MPG = (Odometer End − Odometer Start) / Gallons Added at Full Tank",
    extraHowItWorks: [
      "For accurate tracking, always fill until the pump auto-shuts off at the same station pump if possible, and average 3 to 5 consecutive fill-ups to smooth out pump nozzle sensitivity differences.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "travel-time": {
    formula: "Time (hours) = Distance / Average Speed",
    extraHowItWorks: [
      "Use realistic door-to-door average speed rather than peak highway speed limit—fuel stops, urban traffic, and construction zones typically drop effective average speed by 10–15 mph on long interstate trips.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "jet-lag": {
    formula: "Estimated Recovery Days ≈ Time Zones Crossed (typically ~1 day/zone eastbound, ~0.7 days/zone westbound)",
    extraHowItWorks: [
      "Eastbound flights feel harder because advancing your circadian clock (going to sleep earlier than normal) works against natural human circadian drift, which slightly favors phase delays (flying west).",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "invoice-total": {
    formula: "Total = [Subtotal × (1 − Discount% / 100)] × (1 + Tax% / 100)",
    extraHowItWorks: [
      "Discounts are applied before sales tax or VAT in most jurisdictions, so tax is calculated only on the actual discounted amount paid by the customer. Verify local tax rules for shipping and service labor.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  "cat-years": {
    formula: "Year 1 = 15 human yrs;  Year 2 = 24 human yrs;  Each year after = +4 human yrs",
    extraHowItWorks: [
      "Veterinary guidelines recognize that cats mature rapidly during their first 24 months (reaching social and physical maturity around age 2, roughly equivalent to a 24-year-old human) before aging roughly 4 human years per calendar year afterward.",
    ],
    lastReviewed: REVIEW_DATE,
  },
  gpa: {
    formula: "GPA = Σ(Course Grade Points × Credit Hours) / Σ(Credit Hours)",
    relatedGuide: { href: "/guides/how-to-calculate-gpa-and-weighted-grades", title: "How GPA and Weighted Course Grades Are Calculated" },
    lastReviewed: REVIEW_DATE,
  },
  "weighted-grade": {
    formula: "Final % = Σ(Category Score × Category Weight) / Σ(Category Weights)",
    relatedGuide: { href: "/guides/how-to-calculate-gpa-and-weighted-grades", title: "How GPA and Weighted Course Grades Are Calculated" },
    lastReviewed: REVIEW_DATE,
  },
  "ohms-law": {
    formula: "V = I × R;   P = V × I = I²R = V² / R",
    relatedGuide: { href: "/guides/ohms-law-and-electrical-power-basics", title: "Ohm's Law & Electrical Power: Volts, Amps, Ohms, and Watts Explained" },
    lastReviewed: REVIEW_DATE,
  },
  "voltage-drop": {
    formula: "V_drop = (2 × K × I × L) / CM   (K ≈ 12.9 Ω·cmil/ft for copper, 21.2 for aluminum)",
    relatedGuide: { href: "/guides/ohms-law-and-electrical-power-basics", title: "Ohm's Law & Electrical Power: Volts, Amps, Ohms, and Watts Explained" },
    lastReviewed: REVIEW_DATE,
  },
  "wire-ampacity": {
    relatedGuide: { href: "/guides/ohms-law-and-electrical-power-basics", title: "Ohm's Law & Electrical Power: Volts, Amps, Ohms, and Watts Explained" },
    lastReviewed: REVIEW_DATE,
  },
  "power-factor": {
    formula: "Power Factor = Real Power (W) / Apparent Power (VA) = cos(φ)",
    relatedGuide: { href: "/guides/ohms-law-and-electrical-power-basics", title: "Ohm's Law & Electrical Power: Volts, Amps, Ohms, and Watts Explained" },
    lastReviewed: REVIEW_DATE,
  },
};
