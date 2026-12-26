import type { Calculator } from "./types";
import { fmt, money, n } from "./helpers";
import { MarlaKanalConverter } from "@/components/widgets/MarlaKanalConverter";

async function fetchUsdRate(currency: string): Promise<{ rate: number; updated: string } | null> {
  if (!currency || currency === "USD") return { rate: 1, updated: "" };
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!res.ok) return null;
    const data = await res.json();
    const rate = data?.rates?.[currency];
    if (!rate) return null;
    return { rate, updated: data.time_last_update_utc || "" };
  } catch {
    return null;
  }
}

export const nicheAdditions: Calculator[] = [
  {
    slug: "marla-kanal-sqft",
    name: "Marla, Kanal, Sq Ft & Gaz Converter",
    category: "Unit Converters",
    priority: "High",
    description:
      "Live two-way converter for Marla, Kanal, Square Feet, Square Yards (Gaz), Square Meters, and Acres.",
    custom: () => <MarlaKanalConverter />,
    content: {
      howItWorks: [
        "In Pakistan and parts of North India, residential and agricultural land plots are measured in Marla and Kanal, where 1 Kanal always equals 20 Marla. However, the size of 1 Marla is not identical across all authorities and regions.",
        "Modern housing authorities and schemes—including DHA, LDA, CDA, and most planned societies—use 225 sq ft per Marla (25 sq yards), making a 1-Kanal plot 4,500 sq ft (500 sq yards / gaz). Some private housing societies use 250 sq ft per Marla (5,000 sq ft per Kanal).",
        "Traditional government revenue records (fard, inteqal, patwari measurements) and older neighborhoods use 272.25 sq ft per Marla (30.25 sq yards), making 1 Kanal equal to 5,445 sq ft and 1 Acre equal to 8 Kanal (43,560 sq ft).",
        "Because every input field in this converter is live and interchangeable, you can type a value into Marla, Kanal, Sq Ft, Sq Yards (Gaz), Sq Meters, or Acres and immediately see all other measurements update together.",
      ],
      formula:
        "Sq Ft = Marla × Standard (225, 250, or 272.25);  1 Kanal = 20 Marla;  1 Gaz (Sq Yd) = 9 Sq Ft;  1 Acre = 43,560 Sq Ft",
      example:
        "On the 225 sq ft standard, 5 Marla equals 0.25 Kanal, 1,125 sq ft, 125 sq yards (gaz), 104.52 m², and 0.0258 acres.",
      faqs: [
        {
          q: "Is 1 Marla 225 sq ft or 272.25 sq ft?",
          a: "In DHA, LDA, CDA, and most modern societies, 1 Marla is 225 sq ft. In official revenue records and older areas, 1 Marla is 272.25 sq ft. That 47.25 sq ft difference adds up to over 236 sq ft on a 5-Marla plot, so always check your allotment letter.",
        },
        {
          q: "How do I convert Kanal to Marla and vice versa?",
          a: "Multiply Kanal by 20 to get Marla, or divide Marla by 20 to get Kanal—1 Kanal is always 20 Marla regardless of which Marla standard is used. You can type directly into either box above.",
        },
        {
          q: "How many Gaz (Square Yards) are in a 5 Marla or 10 Marla plot?",
          a: "Under the 225 sq ft standard, 5 Marla (1,125 sq ft) = 125 Gaz and 10 Marla (2,250 sq ft) = 250 Gaz. Under the 272.25 sq ft revenue standard, 5 Marla = 151.25 Gaz and 10 Marla = 302.5 Gaz.",
        },
        {
          q: "How many Kanal are in 1 Acre (Killa)?",
          a: "Using the official 272.25 sq ft revenue standard, 1 Acre (43,560 sq ft) equals exactly 8 Kanal (160 Marla).",
        },
      ],
      lastReviewed: "December 2026",
    },
  },
  {
    slug: "pakistan-salary-tax",
    name: "Pakistan Salary Tax Calculator (FY 2026–27)",
    category: "Financial",
    priority: "High",
    description:
      "Calculate Pakistan monthly or annual salary income tax using verified FY 2026–27 and FY 2025–26 FBR slabs.",
    fields: [
      {
        name: "taxYear",
        label: "Tax Year (FBR Budget)",
        type: "select",
        default: "2026-27",
        options: [
          { value: "2026-27", label: "FY 2026–27 (Current — Finance Act 2026)" },
          { value: "2025-26", label: "FY 2025–26 (Previous — Finance Act 2025)" },
        ],
      },
      {
        name: "period",
        label: "Enter salary as",
        type: "select",
        default: "monthly",
        options: [
          { value: "monthly", label: "Monthly salary (PKR)" },
          { value: "annual", label: "Annual salary (PKR)" },
        ],
      },
      { name: "salary", label: "Gross taxable salary", unit: "PKR", default: 200000 },
      {
        name: "rebatePct",
        label: "Optional eligible tax credit / rebate",
        unit: "% of tax",
        default: 0,
        help: "Leave at 0 unless you claim an eligible Section 61/62/63 tax credit",
      },
    ],
    compute: (v) => {
      const raw = n(v.salary);
      const annual = v.period === "annual" ? raw : raw * 12;
      const monthly = annual / 12;
      const year = v.taxYear ?? "2026-27";

      let tax = 0;
      let slabLabel = "";

      if (year === "2025-26") {
        if (annual <= 600000) {
          tax = 0;
          slabLabel = "Up to Rs. 600,000 (0%)";
        } else if (annual <= 1200000) {
          tax = (annual - 600000) * 0.01;
          slabLabel = "Rs. 600,001 – 1,200,000 (1%)";
        } else if (annual <= 2200000) {
          tax = 6000 + (annual - 1200000) * 0.11;
          slabLabel = "Rs. 1,200,001 – 2,200,000 (Rs. 6k + 11%)";
        } else if (annual <= 3200000) {
          tax = 116000 + (annual - 2200000) * 0.23;
          slabLabel = "Rs. 2,200,001 – 3,200,000 (Rs. 116k + 23%)";
        } else if (annual <= 4100000) {
          tax = 346000 + (annual - 3200000) * 0.3;
          slabLabel = "Rs. 3,200,001 – 4,100,000 (Rs. 346k + 30%)";
        } else {
          tax = 616000 + (annual - 4100000) * 0.35;
          slabLabel = "Above Rs. 4,100,000 (Rs. 616k + 35%)";
        }
        if (annual > 10000000) {
          tax = tax * 1.09;
          slabLabel += " + 9% surcharge";
        }
      } else {
        if (annual <= 600000) {
          tax = 0;
          slabLabel = "Up to Rs. 600,000 (0%)";
        } else if (annual <= 1200000) {
          tax = (annual - 600000) * 0.01;
          slabLabel = "Rs. 600,001 – 1,200,000 (1%)";
        } else if (annual <= 2200000) {
          tax = 6000 + (annual - 1200000) * 0.11;
          slabLabel = "Rs. 1,200,001 – 2,200,000 (Rs. 6k + 11%)";
        } else if (annual <= 3200000) {
          tax = 116000 + (annual - 2200000) * 0.2;
          slabLabel = "Rs. 2,200,001 – 3,200,000 (Rs. 116k + 20%)";
        } else if (annual <= 4100000) {
          tax = 316000 + (annual - 3200000) * 0.25;
          slabLabel = "Rs. 3,200,001 – 4,100,000 (Rs. 316k + 25%)";
        } else if (annual <= 5600000) {
          tax = 541000 + (annual - 4100000) * 0.29;
          slabLabel = "Rs. 4,100,001 – 5,600,000 (Rs. 541k + 29%)";
        } else if (annual <= 7000000) {
          tax = 976000 + (annual - 5600000) * 0.32;
          slabLabel = "Rs. 5,600,001 – 7,000,000 (Rs. 976k + 32%)";
        } else {
          tax = 1424000 + (annual - 7000000) * 0.35;
          slabLabel = "Above Rs. 7,000,000 (Rs. 1,424k + 35%)";
        }
      }

      const rebatePct = Math.min(100, Math.max(0, n(v.rebatePct ?? "0")));
      const finalTax = tax * (1 - rebatePct / 100);
      const monthlyTax = finalTax / 12;
      const eff = annual > 0 ? (finalTax / annual) * 100 : 0;

      return {
        rows: [
          ["Applicable slab", slabLabel],
          ["Annual gross salary", `Rs. ${fmt(annual, 0)}`],
          ["Monthly income tax", `Rs. ${fmt(monthlyTax, 0)}`],
          ["Annual income tax", `Rs. ${fmt(finalTax, 0)}`],
          ["Monthly take-home salary", `Rs. ${fmt(monthly - monthlyTax, 0)}`],
          ["Annual take-home salary", `Rs. ${fmt(annual - finalTax, 0)}`],
          ["Effective tax rate", `${fmt(eff, 2)}%`],
        ],
        note: `Calculated using FBR salaried slabs for ${year}. Always confirm exempt allowances (e.g., medical up to 10% of basic salary) with your payroll department.`,
      };
    },
    content: {
      howItWorks: [
        "Under Pakistan's Income Tax Ordinance 2001 (Section 149), employers deduct income tax monthly from salaried employees (those earning more than 75% of taxable income from salary) based on the annual slabs passed in the Federal Budget.",
        "For FY 2026–27 (July 1, 2026 – June 30, 2027), the tax-free exemption remains Rs. 600,000/year (Rs. 50,000/month), while middle and upper brackets were widened and eased: 1% (600k–1.2M), 11% (1.2M–2.2M), 20% (2.2M–3.2M), 25% (3.2M–4.1M), 29% (4.1M–5.6M), 32% (5.6M–7.0M), and 35% above Rs. 7,000,000—with the 9% high-earner surcharge abolished for salaried individuals.",
        "Pakistan's tax slabs are progressive, meaning crossing into a higher slab never taxes your entire salary at the higher percentage. Only the rupees earned above a slab threshold are taxed at that bracket's rate.",
        "Switch between Monthly and Annual salary entry or toggle between FY 2026–27 and FY 2025–26 to compare how the revised Finance Act 2026 brackets changed your monthly take-home pay.",
      ],
      formula:
        "Annual Tax = Slab Fixed Base + (Annual Taxable Salary − Slab Floor) × Slab Rate;  Monthly Tax = Annual Tax ÷ 12",
      example:
        "On Rs. 200,000/month (Rs. 2,400,000/year) in FY 2026–27: annual tax is Rs. 116,000 + 20% of Rs. 200,000 = Rs. 156,000/year (Rs. 13,000/month), leaving Rs. 187,000/month take-home (down from Rs. 13,500/month tax in FY 2025–26).",
      faqs: [
        {
          q: "What is the tax-free salary limit in Pakistan for FY 2026–27?",
          a: "Rs. 600,000 per year (Rs. 50,000 per month). Anyone earning Rs. 50,000/month or less owes zero salary income tax.",
        },
        {
          q: "Are medical allowances or provident fund contributions exempt?",
          a: "Medical allowance up to 10% of basic salary (where free medical facility or reimbursement isn't provided by the employer) and certain recognized provident fund limits may reduce taxable salary. Enter your taxable salary after exempt allowances for exact withholding.",
        },
        {
          q: "Do filers and non-filers pay different salary income tax?",
          a: "No. Salary income tax slabs deducted by your employer are identical. Filing your return puts you on the Active Taxpayers List (ATL), lowering separate withholding taxes on bank transfers, mobile bills, property, and vehicles.",
        },
        {
          q: "Why don't tax calculators change automatically before the June Budget?",
          a: "FBR tax slabs are set each June by the Finance Act passed by Parliament—they do not change mid-year. We keep each verified fiscal year selectable so you can calculate both current and prior tax years accurately.",
        },
      ],
      sources: [
        { label: "Federal Board of Revenue (FBR) — Pakistan", url: "https://www.fbr.gov.pk/" },
      ],
      lastReviewed: "December 2026",
    },
  },
  {
    slug: "zakat",
    name: "Zakat Calculator (Comprehensive)",
    category: "Financial",
    priority: "High",
    description:
      "Comprehensive Zakat calculator for cash, gold, silver, investments, business stock, receivables, and debts.",
    fields: [
      {
        name: "nisabBasis",
        label: "Nisab standard",
        type: "select",
        default: "silver",
        options: [
          { value: "silver", label: "Silver Nisab — 612.36g / 52.5 tola (recommended for mixed wealth)" },
          { value: "gold", label: "Gold Nisab — 87.48g / 7.5 tola (if holding only gold)" },
        ],
      },
      {
        name: "goldPricePerGram",
        label: "Current 24K gold price per gram",
        default: 25000,
        help: "Tip: divide today's 1-tola 24K gold price by 11.664",
      },
      {
        name: "silverPricePerGram",
        label: "Current silver price per gram",
        default: 320,
        help: "Tip: divide today's 1-tola silver price by 11.664",
      },
      { name: "goldGrams", label: "Gold owned (grams, 24K equivalent)", default: 20 },
      { name: "silverGrams", label: "Silver owned (grams)", default: 0 },
      { name: "cashAndBank", label: "Cash on hand, checking & savings accounts", default: 500000 },
      { name: "investments", label: "Stocks, mutual funds, crypto & savings certificates", default: 200000 },
      { name: "businessAssets", label: "Business inventory & money owed to you (receivables)", default: 0 },
      { name: "debts", label: "Short-term debts, bills & taxes due now", default: 50000 },
      {
        name: "yearType",
        label: "Calendar used",
        type: "select",
        default: "lunar",
        options: [
          { value: "lunar", label: "Islamic Lunar Year — Hijri (2.5%)" },
          { value: "solar", label: "Solar / Gregorian Year (2.577%)" },
        ],
      },
    ],
    compute: (v) => {
      const goldVal = n(v.goldGrams) * n(v.goldPricePerGram);
      const silverVal = n(v.silverGrams) * n(v.silverPricePerGram);
      const cash = n(v.cashAndBank);
      const inv = n(v.investments);
      const biz = n(v.businessAssets);
      const debts = n(v.debts);

      const totalAssets = goldVal + silverVal + cash + inv + biz;
      const net = Math.max(0, totalAssets - debts);

      const nisabVal =
        v.nisabBasis === "gold"
          ? 87.48 * n(v.goldPricePerGram)
          : 612.36 * n(v.silverPricePerGram);

      const rate = v.yearType === "solar" ? 0.02577 : 0.025;
      const eligible = net >= nisabVal && net > 0;
      const zakat = eligible ? net * rate : 0;

      return {
        rows: [
          ["Gold value", fmt(goldVal, 2)],
          ["Silver value", fmt(silverVal, 2)],
          ["Cash, investments & business assets", fmt(cash + inv + biz, 2)],
          ["Total zakatable assets", fmt(totalAssets, 2)],
          ["Less deductible short-term debts", `-${fmt(debts, 2)}`],
          ["Net zakatable wealth", fmt(net, 2)],
          [
            `Nisab threshold (${v.nisabBasis === "gold" ? "87.48g gold" : "612.36g silver"})`,
            fmt(nisabVal, 2),
          ],
          ["Eligibility", eligible ? "Eligible — Zakat is due" : "Below Nisab — Zakat not obligatory"],
          [`Total Zakat payable (${v.yearType === "solar" ? "2.577%" : "2.5%"})`, fmt(zakat, 2)],
        ],
        note: "Personal home, everyday vehicle, and personal clothing are excluded. For complex business equity or agricultural Zakat, consult a qualified scholar.",
      };
    },
    content: {
      howItWorks: [
        "Zakat is an obligatory annual charity on net wealth that has remained above the Nisab threshold for one full Islamic lunar year (Hawl). It covers cash on hand, bank balances, gold and silver (including jewelry in Hanafi jurisprudence), shares/investments held for trade, business merchandise, and reliable receivables.",
        "Nisab is the minimum threshold of wealth required before Zakat becomes due—set at the market value of either 87.48 grams (7.5 tola) of gold or 612.36 grams (52.5 tola) of silver. Because market rates change daily, entering today's local per-gram gold and silver prices ensures your Nisab calculation is exact in any currency.",
        "Short-term liabilities—such as immediate bills, credit card balances due, taxes owed, and loans due within the current year—are subtracted from total zakatable assets before applying the 2.5% rate.",
        "If you pay Zakat on the same Gregorian (solar) calendar date each year instead of a Hijri (lunar) date, the lunar year is ~11 days shorter, so scholars allow using 2.577% to cover the extra days.",
      ],
      formula:
        "Net Zakatable Wealth = (Gold + Silver + Cash + Investments + Inventory/Receivables) − Immediate Debts;  Zakat = Net Wealth × 2.5% (if Net Wealth ≥ Nisab)",
      example:
        "With 20g gold at 25,000/g (500,000), 500,000 cash, 200,000 investments, and 50,000 debts: net wealth is 1,150,000. Against a silver Nisab of 195,955.20 (612.36g × 320), Zakat at 2.5% equals 28,750.",
      faqs: [
        {
          q: "Should I calculate Nisab using Gold or Silver?",
          a: "Most scholars recommend using the Silver Nisab (612.36g / 52.5 tola) whenever you hold cash or mixed assets, because it is lower and ensures more wealth qualifies to help people in need. Gold Nisab (87.48g / 7.5 tola) is generally used only if your zakatable wealth consists purely of gold.",
        },
        {
          q: "Is Zakat due on gold jewelry I wear?",
          a: "Under the Hanafi school (widely followed in South Asia), Zakat is due on all gold and silver jewelry regardless of personal use. Other schools exempt moderate personal jewelry worn regularly—follow the scholarly opinion you practice.",
        },
        {
          q: "Do I pay Zakat on my house or car?",
          a: "No. Your primary residence, personal car, furniture, and tools used directly for your work are exempt. Rental properties themselves are exempt, though any saved rental income remaining at your Zakat date is zakatable.",
        },
        {
          q: "What if I owe a long-term mortgage or 5-year car loan?",
          a: "Only deduct the immediate payments due now (or within the current cycle/month, depending on your scholar's guidance)—not the entire 20-year principal balance, which would wipe out Zakat on liquid cash.",
        },
      ],
      lastReviewed: "December 2026",
    },
  },
  {
    slug: "freelancer-fee",
    name: "Upwork, Fiverr & Freelancer Fee Calculator",
    category: "Business & Work",
    priority: "High",
    description:
      "Calculate net payout or what to charge on Fiverr, Upwork, and Freelancer.com with live local currency conversion.",
    fields: [
      {
        name: "platform",
        label: "Marketplace & fee rule",
        type: "select",
        default: "fiverr",
        options: [
          { value: "fiverr", label: "Fiverr (20% flat seller fee)" },
          { value: "upwork", label: "Upwork (0–15% variable contract fee)" },
          { value: "freelancer-fixed", label: "Freelancer.com Fixed-Price (10% or $5 min)" },
          { value: "freelancer-hourly", label: "Freelancer.com Hourly (10%)" },
          { value: "freelancer-preferred", label: "Freelancer.com Preferred / Recruiter (15%)" },
          { value: "custom", label: "Custom fee percentage" },
        ],
      },
      {
        name: "mode",
        label: "Calculation direction",
        type: "select",
        default: "forward",
        options: [
          { value: "forward", label: "Find my net payout from an order price" },
          { value: "reverse", label: "Find what to charge to take home a target net" },
        ],
      },
      { name: "amount", label: "Order price or target net payout", unit: "USD", default: 100 },
      {
        name: "customFeePct",
        label: "Fee % (used for Upwork / Custom; ignored for fixed rules)",
        unit: "%",
        default: 10,
        help: "Upwork contracts vary from 0% to 15% (10% default)",
      },
      { name: "withdrawalFee", label: "Withdrawal / payout fee", unit: "USD", default: 3 },
      {
        name: "currency",
        label: "Show payout in local currency (live rate)",
        type: "select",
        default: "PKR",
        options: [
          { value: "USD", label: "USD ($) only" },
          { value: "PKR", label: "PKR (Pakistani Rupee — live)" },
          { value: "INR", label: "INR (Indian Rupee — live)" },
          { value: "EUR", label: "EUR (€ — live)" },
          { value: "GBP", label: "GBP (£ — live)" },
          { value: "AED", label: "AED (UAE Dirham — live)" },
          { value: "CAD", label: "CAD (Canadian Dollar — live)" },
          { value: "AUD", label: "AUD (Australian Dollar — live)" },
        ],
      },
    ],
    compute: async (v) => {
      const plat = v.platform ?? "fiverr";
      const amt = n(v.amount);
      const wFee = n(v.withdrawalFee);
      const customPct = n(v.customFeePct ?? "10");

      let feePct = 20;
      let minFee = 0;
      if (plat === "fiverr") feePct = 20;
      else if (plat === "freelancer-fixed") {
        feePct = 10;
        minFee = 5;
      } else if (plat === "freelancer-hourly") feePct = 10;
      else if (plat === "freelancer-preferred") feePct = 15;
      else feePct = customPct;

      if (feePct < 0 || feePct >= 100) throw new Error("Fee percentage must be between 0 and 99%");
      const rate = feePct / 100;

      let gross = amt;
      let pFee = 0;
      let net = 0;

      if (v.mode === "reverse") {
        const neededAfterMin = (amt + wFee) / (1 - rate);
        const neededWithMin = amt + wFee + minFee;
        gross = minFee > 0 ? Math.max(neededAfterMin, neededWithMin) : neededAfterMin;
        pFee = Math.max(gross * rate, minFee);
        net = amt;
      } else {
        pFee = Math.max(amt * rate, minFee);
        net = Math.max(0, amt - pFee - wFee);
      }

      const rows: [string, string][] = [
        [v.mode === "reverse" ? "Price to quote client (USD)" : "Client order price (USD)", money(gross)],
        [
          minFee > 0 ? `Platform fee (${feePct}% or $${minFee} min)` : `Platform fee (${feePct}%)`,
          `-${money(pFee)}`,
        ],
        ["Withdrawal fee (USD)", `-${money(wFee)}`],
        ["Net take-home payout (USD)", money(net)],
      ];

      let note = "Fee rules verified for Fiverr, Upwork, and Freelancer.com (2026).";
      const cur = v.currency ?? "USD";
      if (cur !== "USD") {
        const fx = await fetchUsdRate(cur);
        if (fx) {
          rows.push([
            `Net payout in ${cur} (live mid-market)`,
            `${fmt(net * fx.rate, 2)} ${cur}`,
          ]);
          rows.push(["Live exchange rate", `1 USD = ${fmt(fx.rate, 2)} ${cur}`]);
          note += ` Exchange rate updated: ${fx.updated || "live"}. Banks/Payoneer may charge an additional 1–3% FX spread.`;
        }
      }

      return { rows, note };
    },
    content: {
      howItWorks: [
        "Every major freelance marketplace charges a commission before your earnings reach your bank. Fiverr deducts a flat 20% seller commission from every order, custom offer, and tip. Freelancer.com charges 10% or $5 USD (whichever is greater) on fixed-price projects and 10% on hourly work (15% for Preferred/Recruiter projects).",
        "Upwork uses a variable 0% to 15% freelancer service fee per contract—displayed upfront before you send a proposal or accept an offer—so you can adjust the fee percentage field to match your exact contract rate.",
        "On top of platform commissions, withdrawing funds internationally often involves a payout fee ($0.99–$3.00 via local bank transfer or Payoneer). This calculator fetches live daily exchange rates so you can see your real take-home payout in PKR, INR, EUR, GBP, or AED.",
        "Use 'Find what to charge to take home a target net' when sending custom quotes so platform commissions never cut into your planned income.",
      ],
      formula:
        "Take-Home = Order − max(Order × Fee%, Min Fee) − Withdrawal;  Quote = max((Target + Withdrawal) ÷ (1 − Fee%), Target + Withdrawal + Min Fee)",
      example:
        "On a $100 Fiverr order (20% fee) with a $3 withdrawal fee: Fiverr deducts $20.00, withdrawal deducts $3.00, leaving $77.00 USD (plus live conversion if a local currency is selected).",
      faqs: [
        {
          q: "Why does Freelancer.com cost more than 10% on small projects?",
          a: "Freelancer.com charges 10% or $5 USD, whichever is greater, on fixed-price projects. On a $25 project, $5 equals a 20% effective fee—this calculator enforces that $5 minimum automatically.",
        },
        {
          q: "If Fiverr takes 20%, why isn't adding 20% to my price enough?",
          a: "Because 20% is taken from the final higher price, not your target payout. If you want $100 after a 20% fee, charging $120 leaves you $96—you need to charge $125. Reverse mode solves that exact math.",
        },
        {
          q: "Does the currency conversion update automatically?",
          a: "Yes. Whenever you select PKR, INR, EUR, GBP, AED, CAD, or AUD, the calculator fetches the latest daily mid-market USD exchange rate directly in your browser.",
        },
        {
          q: "Does this include Pakistani bank/freelancer export tax?",
          a: "No. In Pakistan, IT/freelance export remittances may be subject to a 0.25% (PSEB-registered) or 1% final withholding tax by your bank—factor that separately if applicable.",
        },
      ],
      sources: [
        { label: "Freelancer.com — Fees and Charges", url: "https://www.freelancer.com/feesandcharges" },
        { label: "Upwork — Freelancer Service Fees", url: "https://support.upwork.com/hc/en-us/articles/211062538" },
      ],
      lastReviewed: "December 2026",
    },
  },
  {
    slug: "youtube-earnings",
    name: "YouTube & Creator Earnings Estimator",
    category: "Business & Work",
    priority: "Medium",
    description:
      "Estimate YouTube ad revenue by niche RPM, Shorts vs. Long-Form, sponsorships, and live local currency.",
    fields: [
      {
        name: "niche",
        label: "Channel niche / format preset",
        type: "select",
        default: "custom",
        options: [
          { value: "custom", label: "Custom RPM (use value below)" },
          { value: "finance", label: "Finance, Investing & Business (~$12.00 RPM)" },
          { value: "tech", label: "Tech, Software & Tutorials (~$7.50 RPM)" },
          { value: "education", label: "Education & How-To (~$5.00 RPM)" },
          { value: "entertainment", label: "Gaming, Vlogs & Entertainment (~$2.50 RPM)" },
          { value: "shorts", label: "YouTube Shorts (~$0.08 RPM)" },
        ],
      },
      {
        name: "viewPeriod",
        label: "Enter views as",
        type: "select",
        default: "daily",
        options: [
          { value: "daily", label: "Daily views" },
          { value: "monthly", label: "Monthly views" },
        ],
      },
      { name: "views", label: "Estimated views", default: 10000 },
      {
        name: "rpm",
        label: "Custom RPM ($ per 1,000 views)",
        unit: "USD",
        default: 3.5,
        help: "Used when 'Custom RPM' is selected; reflects creator payout after YouTube's 45% cut",
      },
      { name: "sponsorships", label: "Extra monthly sponsorships / affiliates", unit: "USD", default: 0 },
      {
        name: "currency",
        label: "Show payout in local currency (live rate)",
        type: "select",
        default: "PKR",
        options: [
          { value: "USD", label: "USD ($) only" },
          { value: "PKR", label: "PKR (Pakistani Rupee — live)" },
          { value: "INR", label: "INR (Indian Rupee — live)" },
          { value: "EUR", label: "EUR (€ — live)" },
          { value: "GBP", label: "GBP (£ — live)" },
          { value: "AED", label: "AED (UAE Dirham — live)" },
        ],
      },
    ],
    compute: async (v) => {
      const presetRpm: Record<string, number> = {
        finance: 12,
        tech: 7.5,
        education: 5,
        entertainment: 2.5,
        shorts: 0.08,
      };
      const rpm = v.niche && v.niche !== "custom" ? presetRpm[v.niche] : n(v.rpm);
      const rawViews = n(v.views);
      const dailyViews = v.viewPeriod === "monthly" ? rawViews / 30 : rawViews;
      const monthlyViews = dailyViews * 30;

      const dailyAd = (dailyViews / 1000) * rpm;
      const monthlyAd = dailyAd * 30;
      const sponsor = n(v.sponsorships ?? "0");
      const monthlyTotal = monthlyAd + sponsor;
      const yearlyTotal = monthlyTotal * 12;
      const viewsFor1000 = rpm > 0 ? (1000 / rpm) * 1000 : 0;

      const rows: [string, string][] = [
        ["Effective RPM used", `${money(rpm)} per 1,000 views`],
        ["Estimated monthly views", fmt(monthlyViews, 0)],
        ["Daily ad revenue (USD)", money(dailyAd)],
        ["Monthly ad revenue (USD)", money(monthlyAd)],
        ["Total monthly earnings (with extras)", money(monthlyTotal)],
        ["Total yearly earnings (USD)", money(yearlyTotal)],
        ["Views needed for $1,000/mo in ads", `${fmt(viewsFor1000, 0)} views/mo`],
      ];

      let note =
        "RPM already accounts for YouTube's creator revenue share (55% on long-form, 45% on Shorts).";
      const cur = v.currency ?? "USD";
      if (cur !== "USD") {
        const fx = await fetchUsdRate(cur);
        if (fx) {
          rows.push([
            `Monthly total in ${cur} (live rate)`,
            `${fmt(monthlyTotal * fx.rate, 0)} ${cur}`,
          ]);
          rows.push([
            `Yearly total in ${cur} (live rate)`,
            `${fmt(yearlyTotal * fx.rate, 0)} ${cur}`,
          ]);
          note += ` Exchange rate updated: ${fx.updated || "live"}.`;
        }
      }

      return { rows, note };
    },
    content: {
      howItWorks: [
        "YouTube pays creators through AdSense using RPM (Revenue Per Mille—how much you actually keep per 1,000 total video views after YouTube takes its share). On standard long-form videos, creators keep 55% of net ad revenue; on YouTube Shorts, creators receive 45% of allocated Shorts ad pool revenue.",
        "Because advertiser budgets vary dramatically by topic and audience location, RPM is never one fixed number. Channels covering finance, software, or B2B tools with US, UK, or Canadian viewers regularly see $8–$20+ RPM, whereas general entertainment or regional audiences may see $0.50–$3.00 RPM, and Shorts often sit between $0.03 and $0.15 per 1,000 views.",
        "You can switch seamlessly between entering Daily Views or Monthly Views, test niche presets, add monthly sponsorship or affiliate revenue, and see your estimated payout in live PKR, INR, EUR, GBP, or AED.",
        "The 'Views needed for $1,000/mo' line shows the exact monthly view target required to hit a $1,000 baseline from ad revenue alone at your selected RPM.",
      ],
      formula:
        "Monthly Ad Revenue = (Monthly Views ÷ 1,000) × RPM;  Total Monthly = Ad Revenue + Sponsorships;  Local Payout = USD × Live FX Rate",
      example:
        "10,000 daily views (300,000/month) at a $3.50 custom RPM earns $35.00/day, $1,050.00/month, and $12,600.00/year, converted automatically to your selected currency.",
      faqs: [
        {
          q: "What is the difference between CPM and RPM on YouTube?",
          a: "CPM (Cost Per Mille) is what advertisers pay per 1,000 ad impressions before YouTube's cut and excludes unmonetized views. RPM is your actual take-home per 1,000 total views—it is always lower than CPM and much more reliable for estimating income.",
        },
        {
          q: "How much does YouTube pay for 1 million views in Pakistan vs. the US?",
          a: "With mostly Pakistani/South Asian viewers, 1 million long-form views might earn $400–$1,200 depending on niche. With mostly US/UK/Australian viewers in finance or tech, 1 million views can earn $8,000–$20,000+.",
        },
        {
          q: "Why do YouTube Shorts pay so much less per 1,000 views?",
          a: "Ads play between Shorts in a feed rather than before each individual video, and ad revenue is pooled across creators and music licensing—making Shorts RPM typically $0.03–$0.15 per 1,000 views.",
        },
        {
          q: "Does the currency rate update automatically?",
          a: "Yes. Choosing PKR, INR, EUR, GBP, or AED pulls the latest daily mid-market USD exchange rate directly in your browser.",
        },
      ],
      sources: [
        { label: "YouTube Help — Partner Program & Revenue Sharing", url: "https://support.google.com/youtube/answer/72857" },
      ],
      lastReviewed: "December 2026",
    },
  },
];
