import type { ReactNode } from "react";

export type FieldType = "number" | "text" | "select" | "date" | "textarea";

export interface Field {
  name: string;
  label: string;
  type?: FieldType;
  options?: { value: string; label: string }[];
  unit?: string;
  placeholder?: string;
  default?: string | number;
  step?: string;
  min?: number;
  max?: number;
  help?: string;
}

export type ComputeResult =
  | string
  | number
  | ReactNode
  | { rows: [string, string | number][]; note?: string };

export interface CalculatorFAQ {
  q: string;
  a: string;
}

export interface CalculatorSource {
  label: string;
  url: string;
}

export interface CalculatorContent {
  howItWorks: string[];
  formula?: string;
  example?: string;
  faqs?: CalculatorFAQ[];
  sources?: CalculatorSource[];
  lastReviewed?: string;
  /** Optional link to a long-form guide article, shown after the FAQ section. */
  relatedGuide?: { href: string; title: string };
}

export interface Calculator {
  slug: string;
  name: string;
  category: string;
  priority: "High" | "Medium" | "Low";
  description: string;
  fields?: Field[];
  compute?: (v: Record<string, string>) => ComputeResult | Promise<ComputeResult>;
  custom?: () => ReactNode;
  cta?: string;
  content?: CalculatorContent;
}

export const CATEGORIES = [
  "Financial",
  "Health & Fitness",
  "Unit Converters",
  "Everyday & Utility",
  "Math",
  "Engineering",
  "Cooking & Kitchen",
  "Home, DIY & Construction",
  "Auto & Travel",
  "Business & Work",
  "Fun & Miscellaneous",
] as const;
