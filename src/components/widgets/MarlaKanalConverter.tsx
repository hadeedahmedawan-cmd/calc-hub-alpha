import { useState } from "react";

type UnitKey = "marla" | "kanal" | "sqft" | "sqyd" | "sqm" | "acres";

const SQFT_PER_SQM = 1 / 0.09290304;
const SQFT_PER_ACRE = 43560;

function formatNum(val: number): string {
  if (!isFinite(val)) return "";
  return Number(val.toFixed(4)).toString();
}

function toSqft(val: number, unit: UnitKey, marlaSqft: number): number {
  switch (unit) {
    case "marla":
      return val * marlaSqft;
    case "kanal":
      return val * 20 * marlaSqft;
    case "sqft":
      return val;
    case "sqyd":
      return val * 9;
    case "sqm":
      return val * SQFT_PER_SQM;
    case "acres":
      return val * SQFT_PER_ACRE;
  }
}

function buildValues(sqft: number, marlaSqft: number, keep?: { key: UnitKey; raw: string }) {
  const out: Record<UnitKey, string> = {
    marla: formatNum(sqft / marlaSqft),
    kanal: formatNum(sqft / (20 * marlaSqft)),
    sqft: formatNum(sqft),
    sqyd: formatNum(sqft / 9),
    sqm: formatNum(sqft * 0.09290304),
    acres: formatNum(sqft / SQFT_PER_ACRE),
  };
  if (keep) out[keep.key] = keep.raw;
  return out;
}

export function MarlaKanalConverter() {
  const [standard, setStandard] = useState<number>(225);
  const [lastEdited, setLastEdited] = useState<{ key: UnitKey; raw: string }>({
    key: "marla",
    raw: "5",
  });
  const [values, setValues] = useState<Record<UnitKey, string>>(() =>
    buildValues(5 * 225, 225, { key: "marla", raw: "5" }),
  );

  const handleFieldChange = (key: UnitKey, raw: string) => {
    setLastEdited({ key, raw });
    if (raw.trim() === "") {
      const empty: Record<UnitKey, string> = {
        marla: "",
        kanal: "",
        sqft: "",
        sqyd: "",
        sqm: "",
        acres: "",
      };
      empty[key] = raw;
      setValues(empty);
      return;
    }
    const parsed = Number(raw);
    if (!isFinite(parsed) || parsed < 0) {
      setValues((prev) => ({ ...prev, [key]: raw }));
      return;
    }
    const sqft = toSqft(parsed, key, standard);
    setValues(buildValues(sqft, standard, { key, raw }));
  };

  const handleStandardChange = (nextStd: number) => {
    setStandard(nextStd);
    const parsed = Number(lastEdited.raw);
    if (!lastEdited.raw.trim() || !isFinite(parsed) || parsed < 0) return;
    const sqft = toSqft(parsed, lastEdited.key, nextStd);
    setValues(buildValues(sqft, nextStd, lastEdited));
  };

  const fields: { key: UnitKey; label: string; hint: string }[] = [
    { key: "marla", label: "Marla", hint: `1 Marla = ${standard} sq ft` },
    { key: "kanal", label: "Kanal", hint: "1 Kanal = 20 Marla" },
    { key: "sqft", label: "Square Feet (sq ft)", hint: "Standard plot area" },
    { key: "sqyd", label: "Square Yards (Gaz)", hint: "1 Gaz = 9 sq ft" },
    { key: "sqm", label: "Square Meters (m²)", hint: "Metric area" },
    { key: "acres", label: "Acres", hint: "1 Acre = 43,560 sq ft" },
  ];

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <label htmlFor="marla-standard" className="text-sm font-medium text-foreground">
          Marla Standard
        </label>
        <select
          id="marla-standard"
          value={String(standard)}
          onChange={(e) => handleStandardChange(Number(e.target.value))}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          <option value="225">225 sq ft / Marla (DHA, LDA, CDA &amp; housing societies)</option>
          <option value="250">250 sq ft / Marla (Select private societies)</option>
          <option value="272.25">272.25 sq ft / Marla (Traditional revenue / land record)</option>
        </select>
        <p className="text-xs text-muted-foreground">
          Type into any box below — all other units update live.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.key} className="space-y-1.5 rounded-lg border border-border bg-card p-3">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor={`unit-${f.key}`} className="text-sm font-medium text-foreground">
                {f.label}
              </label>
              <span className="text-[11px] text-muted-foreground">{f.hint}</span>
            </div>
            <input
              id={`unit-${f.key}`}
              type="number"
              min={0}
              step="any"
              value={values[f.key]}
              onChange={(e) => handleFieldChange(f.key, e.target.value)}
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-base font-medium tabular-nums text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-secondary/40 px-4 py-3 text-xs text-muted-foreground">
        Current quick ratio: <strong>1 Kanal</strong> = 20 Marla ={" "}
        <strong>{(20 * standard).toLocaleString()} sq ft</strong> ={" "}
        <strong>{((20 * standard) / 9).toFixed(2)} sq yd (gaz)</strong>.
      </div>
    </div>
  );
}
