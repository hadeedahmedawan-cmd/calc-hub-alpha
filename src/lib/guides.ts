// Long-form guides. Inline links to calculators use {{calc:slug|link text}}.
// Every figure quoted in these guides was computed, not estimated by eye.

export interface GuideSection {
  heading?: string;
  paragraphs: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  related: string[];
  disclaimer: string;
  updated: string; // ISO year-month, shown as "Month YYYY"
  readMinutes: number;
}

export const GUIDES: Guide[] = [
  {
    slug: "how-compound-interest-works",
    title: "How Compound Interest Actually Works, With Real Numbers",
    description:
      "Compound interest is easy to explain and hard to feel. What $10,000 and $200 a month turn into over 10, 20 and 30 years, and why the early years look so unimpressive.",
    intro:
      "Most people can explain compound interest in one sentence and still underestimate what it does. The sentence is easy: you earn interest on your interest. The part that doesn't register is how long it takes before that sentence starts to matter.",
    sections: [
      {
        heading: "Start with $10,000 at 7%",
        paragraphs: [
          `Say you put $10,000 into something that grows 7% a year and you never touch it. After year one you have $10,700. In year two you earn 7% of $10,700, not of the original $10,000, so the gain is $749 instead of $700. That extra $49 is interest earned on interest, and it is the whole mechanism.`,
          `Compare that with simple interest, where you only ever earn 7% of the original $10,000, which is $700 a year. After 10 years simple interest leaves you with $17,000 and compounding leaves you with $19,671.51. After 20 years it is $24,000 against $38,696.84. After 30 years it is $31,000 against $76,122.55. You can check any of these in the {{calc:compound-interest|compound interest calculator}}. The figures here assume the interest is added once a year.`,
        ],
      },
      {
        heading: "Why the first decade feels underwhelming",
        paragraphs: [
          `Look at the 10-year numbers again. Compounding is ahead by $2,671.51, which is real money but hardly life-changing, and it's easy to decide the whole idea is overhyped. Then look at year 30, where the compounded balance is more than double the simple one. The curve is shallow for a long time and then it isn't. Most of the growth in a 30-year balance happens in the last ten years, because that is when the balance being multiplied is large.`,
          `It also explains why a few points of return matter more than they sound. The same $10,000 over 30 years becomes $32,433.98 at 4%, $76,122.55 at 7% and $174,494.02 at 10%. Three percentage points in either direction changes the end result by tens of thousands of dollars.`,
        ],
      },
      {
        heading: "The rule of 72",
        paragraphs: [
          `There's a quick way to estimate this without a calculator. Divide 72 by the annual return and you get the number of years it takes money to double. At 7%, 72 ÷ 7 is about 10.3 years. The exact figure is 10.24 years, so the shortcut is close. It drifts when rates are very high or very low, and it works best somewhere between about 6% and 10%.`,
          `It runs backwards too. If you need money to double in 6 years, you need roughly 12% a year, and that tells you something about how realistic the goal is.`,
        ],
      },
      {
        heading: "Time beats amount",
        paragraphs: [
          `The example that tends to change minds uses monthly saving instead of a lump sum. Put $200 a month into the same 7% account. After 10 years you'd have about $34,617. After 20 years, $104,185. After 30 years, $243,994, of which you contributed $72,000 yourself. The other $171,994 is growth.`,
          `Now picture two people. One saves $200 a month for 30 years. The other waits ten years and then saves the same $200 for 20 years. The second person pays in $24,000 less and finishes with $139,809 less. A ten-year head start outweighs almost anything you could do later by picking a slightly better investment. You can try your own numbers in the {{calc:savings-goal|savings goal calculator}}, or run a full projection with the {{calc:retirement|retirement calculator}}.`,
        ],
      },
      {
        heading: "The same math works against you",
        paragraphs: [
          `Compounding doesn't care which side of the transaction you're on. A credit card balance charged around 20% or more compounds the same way, which is why minimum payments barely move the balance. To see how long a card balance really lasts, the {{calc:credit-card-interest|credit card interest calculator}} will show you.`,
        ],
      },
      {
        heading: "What these numbers leave out",
        paragraphs: [
          `Everything above assumes a steady, guaranteed return, and nothing is steady or guaranteed. Real investments rise and fall, and a bad stretch early on can matter a great deal. The figures also ignore fees, taxes and inflation, all of which reduce what the money can actually buy. Treat the examples as a way to understand how the mechanism behaves, not as a forecast of what your own account will do.`,
        ],
      },
    ],
    related: ["compound-interest", "savings-goal", "retirement", "credit-card-interest", "investment-return"],
    disclaimer:
      "This guide is general education, not financial advice. For decisions involving real money, check your own situation with a licensed financial adviser.",
    updated: "2026-11",
    readMinutes: 5,
  },
  {
    slug: "bmi-explained",
    title: "BMI Explained: What the Number Can and Can't Tell You",
    description:
      "BMI is a quick ratio of weight to height, nothing more. Where it came from, how to read it, who it misleads, and what to look at alongside it.",
    intro:
      "Body mass index is probably the most quoted health number that most people don't really understand. It takes about ten seconds to work out, which is both why it's everywhere and why it gets trusted more than it should.",
    sections: [
      {
        heading: "How it's calculated",
        paragraphs: [
          `BMI is your weight divided by your height squared. In metric units that's kilograms divided by meters squared, so 70 kg at 175 cm works out to 70 ÷ 1.75² = 22.9. In pounds and inches the formula is 703 times your weight divided by your height squared: 180 lb at 5'9" (69 inches) is 703 × 180 ÷ 69² = 26.6. The {{calc:bmi|BMI calculator}} on this site does the arithmetic for you.`,
          `The World Health Organization's adult categories are below 18.5 for underweight, 18.5 to 24.9 for normal weight, 25 to 29.9 for overweight, and 30 or above for obesity. So that 26.6 lands in the overweight range and the 22.9 in the normal range.`,
        ],
      },
      {
        heading: "Where it came from",
        paragraphs: [
          `The formula comes from Adolphe Quetelet, a Belgian mathematician who was interested in describing averages across whole populations in the 1830s and 1840s. He wasn't trying to diagnose anyone. The name "body mass index" only arrived in 1972, when the physiologist Ancel Keys used it in a paper comparing ways to estimate body fatness in large groups. It caught on because it was cheap and needed nothing more than a scale and a tape measure.`,
          `That history matters. BMI was built to describe groups of people, and for that job it works reasonably well. It's a weaker tool when you point it at one individual.`,
        ],
      },
      {
        heading: "What it misses",
        paragraphs: [
          `BMI can't tell muscle from fat. A muscular person can land in the overweight range with very little body fat, and an older person who has lost muscle can land in the normal range while carrying more fat than the number suggests. It also says nothing about where the fat is stored, and fat around the abdomen is linked to more health risk than fat on the hips or thighs.`,
          `Age, sex and ethnicity matter too. Health risks can start rising at lower BMIs for people of South and East Asian descent, which is why some health bodies suggest lower cutoffs for those groups. For children and teenagers the adult categories don't apply at all. Pediatricians compare a child's BMI with growth charts for their age and sex.`,
        ],
      },
      {
        heading: "What to look at alongside it",
        paragraphs: [
          `Waist measurements cover the biggest blind spot. The {{calc:waist-to-height-ratio|waist-to-height ratio}} compares your waist with your height, with 0.5 (a waist half your height) as the common reference point, and the {{calc:whr|waist-to-hip ratio}} looks at fat distribution from another angle. {{calc:body-fat|Body fat estimates}} get closer to what BMI is trying to stand in for, though home methods are rough.`,
          `None of these replace measurements a clinician can take, such as blood pressure, blood sugar and cholesterol. Those say more about your health than any ratio of weight to height does.`,
        ],
      },
      {
        heading: "Using the number sensibly",
        paragraphs: [
          `Treat BMI as a first screen. If it falls outside the normal range, that's a reason for a conversation, not a verdict. If it falls inside the normal range, that doesn't prove everything is fine either. The useful question is what a doctor, who can see your whole picture, makes of it. If you're looking at weight targets, the {{calc:ideal-weight|ideal weight calculator}} gives formula-based ranges, and they carry the same limits.`,
        ],
      },
    ],
    related: ["bmi", "waist-to-height-ratio", "whr", "body-fat", "ideal-weight"],
    disclaimer:
      "This guide is general information, not medical advice. For questions about your own health or weight, talk to a doctor or registered dietitian.",
    updated: "2026-11",
    readMinutes: 4,
  },
  {
    slug: "reading-your-paycheck",
    title: "Reading Your Paycheck: Where the Money Goes Before You See It",
    description:
      "A line-by-line walk through a $75,000 salary: what comes out for payroll taxes, a 401(k) and federal income tax, and why your deposit is smaller than the offer letter.",
    intro:
      "An offer letter quotes an annual salary. Your bank account sees something noticeably smaller, every two weeks. The gap isn't a mistake, but the reasons are scattered across a pay stub in abbreviations that don't explain themselves.",
    sections: [
      {
        heading: "Start with gross pay",
        paragraphs: [
          `Take a $75,000 salary paid every two weeks, which is 26 paychecks a year. Gross pay per check is $75,000 ÷ 26 = $2,884.62. Everything that follows comes out of that figure. If you're paid twice a month instead, it's 24 checks and a slightly larger gross amount each time, though the annual totals work out the same.`,
        ],
      },
      {
        heading: "Payroll taxes come first and don't bend",
        paragraphs: [
          `Social Security takes 6.2% of your pay, which is $178.85 on this check. Medicare takes 1.45%, another $41.83. Together that's the 7.65% you'll see labeled FICA, $220.67 here. These percentages don't depend on your filing status or your W-4. Social Security stops applying once your earnings pass an annual cap that the Social Security Administration adjusts each year, which most people never reach. Your employer pays a matching amount on top, and it never appears on your stub.`,
        ],
      },
      {
        heading: "Your 401(k) lowers income tax, not payroll tax",
        paragraphs: [
          `Say you put 5% into a traditional 401(k). That's $144.23 per check. It reduces the income your federal income tax is calculated on, but Social Security and Medicare are still taken from the full gross amount, so the $220.67 above doesn't shrink. A Roth 401(k) works the other way around: it doesn't lower your income tax now, in exchange for tax-free withdrawals later. The {{calc:401k|401(k) calculator}} shows what these contributions add up to over time.`,
        ],
      },
      {
        heading: "Federal income tax is the part that varies",
        paragraphs: [
          `This is the line people can least predict, because it depends on your W-4 and on everything else in your tax situation. As a rough illustration, assume a single filer taking the 2026 standard deduction of $16,100. Start with $75,000, subtract the $3,750 you put into the 401(k) over the year and the $16,100 deduction, and you have about $55,150 of taxable income. Run that through the 2026 brackets and the federal tax comes to about $6,845 for the year, or roughly $263.27 per paycheck. The {{calc:income-tax|income tax calculator}} will do the same for your own taxable income.`,
        ],
      },
      {
        heading: "Putting it together",
        paragraphs: [
          `Gross pay of $2,884.62, minus $220.67 for Social Security and Medicare, minus $144.23 for the 401(k), minus $263.27 for federal income tax, leaves about $2,256.44 per paycheck. That's roughly 78% of gross. Health insurance premiums, state and local income tax and any other deductions come out of that as well, so a real take-home figure is often lower, sometimes by a few hundred dollars a month. The {{calc:paycheck|paycheck calculator}} and the {{calc:take-home-pay|take-home pay calculator}} let you plug in your own deductions.`,
        ],
      },
      {
        heading: "Withholding isn't the same as what you owe",
        paragraphs: [
          `What your employer withholds is an estimate built from your W-4. At tax time it's compared with what you actually owe, and the difference becomes your refund or your bill. A large refund means you lent the government money, interest-free, all year. A bill means too little was withheld. If either one surprises you, updating your W-4 is how you fix it.`,
        ],
      },
      {
        heading: "Two months a year feel richer",
        paragraphs: [
          `Biweekly pay means 26 checks, but there are only 12 months, so two months each year contain three paychecks. Budget from the 26-check total rather than from a three-check month, or you'll end up planning around money that doesn't arrive every month.`,
        ],
      },
    ],
    related: ["paycheck", "take-home-pay", "income-tax", "401k", "tip"],
    disclaimer:
      "This is an illustration, not tax advice. Your own paycheck depends on your W-4, your state, your benefits and other factors.",
    updated: "2026-11",
    readMinutes: 5,
  },
  {
    slug: "how-loan-amortization-works",
    title: "How Loan Amortization Works: Principal, Interest, and Early Payoff",
    description:
      "Why your first loan payments go mostly to interest, how extra principal payments cut years off a mortgage or car loan, and how to read an amortization table.",
    intro:
      "Most installment loans — mortgages, auto loans, and personal loans — look simple because the monthly payment never changes. Underneath that fixed payment, however, the split between interest and principal shifts every single month.",
    sections: [
      {
        heading: "Why early payments feel slow",
        paragraphs: [
          "Each month, your lender charges interest on whatever principal balance remains right then. On a $300,000 loan at 6.5% APR, the first month of interest is $300,000 × (0.065 ÷ 12) = $1,625.00. If your fixed 30-year payment in the {{calc:loan|loan calculator}} is $1,896.20, only $271.20 reduces the loan balance in month one.",
          "Next month, you owe slightly less ($299,728.80), so interest drops slightly ($1,623.53) and principal climbs slightly ($272.67). Over years, that snowball tilts toward principal — which is why checking a {{calc:amortization|loan amortization schedule}} before refinancing or selling matters so much.",
        ],
      },
      {
        heading: "How extra principal payments change the math",
        paragraphs: [
          "Any dollar paid directly toward principal skips every future month of interest that dollar would have generated. Adding $150 a month toward principal on a 30-year, 6.5% mortgage doesn't just reduce the loan linearly — it routinely shaves 4 to 5 years off the payoff date and saves tens of thousands in interest.",
          "The same principle drives the {{calc:car-payoff|car loan payoff calculator}} and the {{calc:debt-payoff|debt payoff calculator}}. Before sending extra money, confirm your lender applies overpayments to principal immediately rather than holding them toward next month's regular payment.",
        ],
      },
      {
        heading: "Term length vs. interest rate",
        paragraphs: [
          "Stretching a 48-month car loan to 72 months lowers the monthly payment, which makes the dealership sticker price feel smaller, but exposes the balance to two extra years of compounding interest. Compare total interest paid in the {{calc:car-loan|car loan calculator}} or {{calc:emi|EMI calculator}} before choosing a longer term.",
        ],
      },
    ],
    related: ["mortgage", "loan", "amortization", "car-loan", "car-payoff", "emi", "debt-payoff"],
    disclaimer:
      "Educational guide only. Check your promissory note for prepayment terms, fees, or daily simple-interest accrual rules.",
    updated: "2026-11",
    readMinutes: 5,
  },
  {
    slug: "2026-federal-income-tax-brackets-explained",
    title: "2026 Federal Income Tax Brackets Explained: Marginal vs. Effective Rate",
    description:
      "Why moving into a higher tax bracket never lowers your take-home pay, how the standard deduction works, and the difference between marginal and effective tax rates.",
    intro:
      "One of the most common misunderstandings in personal finance is thinking that earning $1 into a higher tax bracket taxes your entire salary at that higher rate. US federal income tax doesn't work that way.",
    sections: [
      {
        heading: "Progressive slices, not a single rate",
        paragraphs: [
          "Federal income tax is marginal: your taxable income fills up brackets sequentially like buckets. Only the dollars inside the 22% bracket are taxed at 22%; the dollars below it stay taxed at 10% and 12%.",
          "First, you subtract the standard deduction (or itemized deductions) from your gross income. What remains is taxable income, which is what runs through the brackets in the {{calc:income-tax|income tax calculator}}.",
        ],
      },
      {
        heading: "Marginal rate vs. effective rate",
        paragraphs: [
          "Your marginal rate is the percentage applied to your very next dollar of taxable income. Your effective rate is total federal tax divided by total gross income — and it is always noticeably lower than your top bracket.",
          "For example, someone earning $80,000 as a single filer lands in the 22% marginal bracket after the standard deduction, yet their effective federal income tax rate is typically around 11% to 13% before FICA and state taxes. Compare both in the {{calc:paycheck|paycheck calculator}} and {{calc:take-home-pay|take-home pay calculator}}.",
        ],
      },
      {
        heading: "Pre-tax deductions lower your top slice",
        paragraphs: [
          "Because traditional {{calc:401k|401(k) contributions}}, HSA deposits, and pre-tax health insurance premiums come off the top of your taxable income, each dollar contributed saves tax at your highest marginal bracket — not your lower effective rate.",
        ],
      },
    ],
    related: ["income-tax", "paycheck", "take-home-pay", "401k", "sales-tax"],
    disclaimer:
      "General educational overview based on standard IRS bracket structure, not tax advice. Consult a CPA or IRS publications for your filing status and credits.",
    updated: "2026-11",
    readMinutes: 5,
  },
  {
    slug: "how-to-pay-off-credit-card-debt-faster",
    title: "Credit Card Interest Math: Why Minimum Payments Take Years",
    description:
      "How daily compounding on high-APR credit cards traps balances for decades, and how avalanche vs. snowball payoff strategies break the cycle.",
    intro:
      "A 22% APR credit card doesn't look alarming when the minimum payment is only $120 a month. Once you look at how much of that $120 goes to interest, the trap becomes clear.",
    sections: [
      {
        heading: "Why minimum payments barely dent principal",
        paragraphs: [
          "Most card issuers set minimum payments around 1% of the balance plus monthly interest, or a small flat percentage (often 2% to 3%). On a $5,000 balance at 22% APR, monthly interest is roughly $91.67 — meaning a $125 minimum payment reduces principal by barely $33.",
          "Run those exact numbers in the {{calc:credit-card-interest|credit card interest calculator}} and you'll see payoff stretching well past a decade while total interest rivals or exceeds the original balance.",
        ],
      },
      {
        heading: "Avalanche vs. snowball payoff",
        paragraphs: [
          "If you carry multiple debts, the avalanche method puts every extra dollar toward the highest-APR balance first while paying minimums on the rest. Mathematically, it minimizes total interest paid.",
          "The snowball method pays the smallest balance first for quicker psychological wins. Test both timelines in the {{calc:debt-payoff|debt payoff calculator}} — the best strategy is the one you stick with every month.",
        ],
      },
    ],
    related: ["credit-card-interest", "debt-payoff", "loan", "compound-interest"],
    disclaimer: "Educational guide only, not financial advice.",
    updated: "2026-11",
    readMinutes: 4,
  },
  {
    slug: "calories-bmr-and-macros-explained",
    title: "BMR, TDEE, and Macros: How Daily Calorie Targets Actually Work",
    description:
      "How the Mifflin-St Jeor equation estimates resting metabolism, why activity multipliers skew results, and how protein, carbs, and fat fit into daily targets.",
    intro:
      "Every calorie calculator starts with two steps: estimating what your body burns completely at rest, then scaling that baseline for how much you move.",
    sections: [
      {
        heading: "BMR vs. TDEE",
        paragraphs: [
          "Basal Metabolic Rate (BMR) is the energy your body uses just to keep organs functioning, breathe, and maintain body temperature. The {{calc:bmr|BMR calculator}} uses the Mifflin-St Jeor equation, which clinical nutrition studies generally find closest for modern adults.",
          "Total Daily Energy Expenditure (TDEE) multiplies BMR by an activity factor (from 1.2 for desk work up to 1.725+ for heavy physical jobs or daily athletics). That TDEE figure is your maintenance estimate in the {{calc:calorie|calorie calculator}}.",
        ],
      },
      {
        heading: "Turning calories into macronutrients",
        paragraphs: [
          "Protein and carbohydrates supply roughly 4 calories per gram; dietary fat supplies roughly 9 calories per gram. Once you know your daily calorie target, the {{calc:macros|macro calculator}} splits those calories into gram targets based on whether you're maintaining, cutting, or building muscle.",
          "Because activity multipliers are rough, track weight trends over 2 to 3 weeks and adjust by 150–250 calories if real-world scale averages diverge from expectations.",
        ],
      },
    ],
    related: ["bmr", "calorie", "macros", "body-fat", "steps-to-calories", "water-intake"],
    disclaimer:
      "General nutrition education only, not medical or dietetic advice. Consult a physician or registered dietitian for clinical dietary needs.",
    updated: "2026-11",
    readMinutes: 4,
  },
  {
    slug: "understanding-blood-pressure-numbers",
    title: "Understanding Blood Pressure Readings: Systolic, Diastolic, and AHA Stages",
    description:
      "What the top and bottom blood pressure numbers measure, how AHA categories classify single readings, and why home monitoring requires proper technique.",
    intro:
      "A blood pressure reading has two numbers — like 124/78 mmHg — and both matter independently when clinicians evaluate cardiovascular risk.",
    sections: [
      {
        heading: "Systolic vs. diastolic pressure",
        paragraphs: [
          "The top number (systolic) measures pressure against artery walls when the heart contracts and pushes blood out. The bottom number (diastolic) measures pressure while the heart relaxes between beats.",
          "Under American Heart Association guidelines used in our {{calc:blood-pressure-category|blood pressure category checker}}, your overall category matches whichever number lands higher — so 135/76 mmHg is still classified as Stage 1 High Blood Pressure.",
        ],
      },
      {
        heading: "Why one reading isn't a diagnosis",
        paragraphs: [
          "Caffeine, stress, a full bladder, talking, crossing your legs, or walking into a clinic can temporarily push systolic pressure up by 10 to 20 mmHg. Sit quietly for five minutes with your back supported and cuff at heart level before measuring, and log averages across several days for your doctor.",
          "Readings above 180/120 mmHg fall into Hypertensive Crisis; AHA guidance recommends seeking immediate medical evaluation, especially with chest pain, shortness of breath, or vision changes.",
        ],
      },
    ],
    related: ["blood-pressure-category", "heart-rate-zones", "bmi", "waist-to-height-ratio"],
    disclaimer:
      "Educational summary of public AHA categories, not medical advice or diagnosis. Always consult a licensed clinician about blood pressure readings.",
    updated: "2026-11",
    readMinutes: 4,
  },
  {
    slug: "concrete-paint-and-tile-estimating-guide",
    title: "DIY Material Estimating: Waste Factors for Concrete, Tile, and Paint",
    description:
      "How to avoid running short mid-project when calculating cubic yards of concrete, square feet of tile, flooring boxes, and gallons of paint.",
    intro:
      "Almost every DIY material mistake comes from buying exact mathematical surface area without accounting for cuts, uneven subfloors, porous surfaces, or batch variation.",
    sections: [
      {
        heading: "Concrete and gravel volume",
        paragraphs: [
          "Concrete is ordered by the cubic yard (27 cubic feet). Because a 4-inch slab is one-third of a foot thick, multiply length × width × (thickness in inches ÷ 12) ÷ 27 in the {{calc:concrete|concrete calculator}}. Ordering 5% to 10% extra prevents running dry at the far corner of a pour if forms bow or grade depth varies.",
          "The same volume logic applies to loose materials like mulch and crushed stone — verify cubic yards and weight in the {{calc:mulch|mulch calculator}} and {{calc:gravel-aggregate|gravel calculator}}.",
        ],
      },
      {
        heading: "Tile, flooring, and paint",
        paragraphs: [
          "For straight grid layouts, add at least 10% waste to cover perimeter cuts and breakage; for diagonal or herringbone patterns, add 15%. Both the {{calc:tile|tile calculator}} and {{calc:flooring|flooring calculator}} round up to full boxes so you keep matching dye-lot spares.",
          "For walls, measure perimeter × height minus doors and windows in the {{calc:paint-coverage|paint coverage calculator}}, remembering that bold color changes or raw drywall typically need primer plus two finish coats.",
        ],
      },
    ],
    related: ["concrete", "tile", "flooring", "paint-coverage", "square-footage", "mulch", "gravel-aggregate"],
    disclaimer: "Estimating guide only. Confirm structural mixes, spans, and codes with local building standards.",
    updated: "2026-11",
    readMinutes: 4,
  },
  {
    slug: "ohms-law-and-electrical-power-basics",
    title: "Ohm's Law & Electrical Power: Volts, Amps, Ohms, and Watts Explained",
    description:
      "How voltage, current, resistance, and power relate in DC and AC circuits, and how wire gauge and voltage drop affect real installations.",
    intro:
      "Four measurements — voltage (V), current (I), resistance (R), and power (P) — form the foundation of practical circuit sizing and troubleshooting.",
    sections: [
      {
        heading: "The core Ohm's Law relationships",
        paragraphs: [
          "Ohm's Law states V = I × R, while electrical power in a DC or purely resistive AC circuit is P = V × I. Knowing any two values lets you solve for the remaining two in the {{calc:ohms-law|Ohm's Law calculator}}.",
          "In AC inductive loads such as motors or compressors, apparent power (VA) differs from real power (Watts) by the {{calc:power-factor|power factor}}, which matters when sizing transformers, inverters, and backup {{calc:battery-life|battery banks}}.",
        ],
      },
      {
        heading: "Why wire gauge and voltage drop matter",
        paragraphs: [
          "Every conductor has small resistance per foot. Over long runs — such as outbuildings, low-voltage landscape lighting, or solar arrays — resistance turns power into heat and reduces voltage at the load. Always check both {{calc:wire-ampacity|wire ampacity}} and {{calc:voltage-drop|voltage drop}} before selecting conductor size.",
        ],
      },
    ],
    related: ["ohms-law", "voltage-drop", "wire-ampacity", "power-factor", "electricity-cost", "solar-panel-output"],
    disclaimer:
      "Educational reference only. Electrical installations must comply with the National Electrical Code (NEC) or local regulations and be performed by a licensed electrician.",
    updated: "2026-11",
    readMinutes: 4,
  },
  {
    slug: "how-to-calculate-gpa-and-weighted-grades",
    title: "How GPA and Weighted Course Grades Are Calculated",
    description:
      "How credit hours weight semester GPA, how assignment categories combine into a final course grade, and how to calculate what you need on a final exam.",
    intro:
      "Course grades and cumulative GPAs are both weighted averages — meaning high-credit classes and heavily weighted exams move the needle far more than small quizzes.",
    sections: [
      {
        heading: "Credit-hour weighted GPA",
        paragraphs: [
          "To compute semester GPA, convert each letter grade to grade points (commonly A = 4.0, B = 3.0, C = 2.0, D = 1.0, F = 0.0), multiply by each course's credit hours, sum those quality points, and divide by total credit hours in the {{calc:gpa|GPA calculator}}.",
          "A 4-credit lab science course affects your GPA twice as much as a 2-credit seminar, which is why prioritizing high-credit courses yields the fastest GPA improvement.",
        ],
      },
      {
        heading: "Weighted course grades",
        paragraphs: [
          "Inside a single syllabus, homework might count for 20%, midterms 40%, and the final exam 40%. Use the {{calc:weighted-grade|weighted grade calculator}} to enter current category scores and see exactly what score on the remaining exam hits your target letter grade.",
        ],
      },
    ],
    related: ["gpa", "weighted-grade", "grade-curve", "average", "percentage"],
    disclaimer: "Check your school's official registrar grading scale for plus/minus and honors weighting rules.",
    updated: "2026-11",
    readMinutes: 4,
  },
];

// The mortgage guide is a hand-built page, so it is listed here only for the index.
export const STATIC_GUIDES = [
  {
    href: "/guides/mortgage-vs-rent",
    title: "Mortgage vs. Rent: The Real Monthly Math",
    description:
      "Buying and renting aren't as different on paper as people assume. What actually changes month to month, and the costs that never show up in either number.",
    readMinutes: 4,
  },
];

export const GUIDE_BY_SLUG: Record<string, Guide> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]));

export function toIsoDate(iso: string): string {
  const parts = iso.split("-");
  if (parts.length === 3) return iso;
  if (parts.length === 2) return `${parts[0]}-${parts[1].padStart(2, "0")}-01`;
  return `${iso}-01-01`;
}

export function formatUpdated(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  const names = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  return `${names[(m || 1) - 1]} ${y}`;
}
