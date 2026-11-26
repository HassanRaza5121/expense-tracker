import { categories } from "../types/expense"; // the real array of allowed categories
import type { Expense } from "../types/expense"; // types only
import { initialExpenses } from "../data/expenses"; // the sample data
import { readJSON, writeJSON } from "./storage";

// Keys are prefixed with the app name (other apps on the same origin cannot clash)
// and end with a version. If the saved shape changes one day, bump v1 to v2.
const EXPENSES_KEY = "expense-tracker:expenses:v1";
const BUDGET_KEY = "expense-tracker:budget:v1";
export const DEFAULT_BUDGET = 30000;

// NEW IN DAY 5: a TYPE GUARD. "value is Expense" tells TypeScript: when this returns true,
// treat the value as an Expense. Input is "unknown", so we check every field ourselves.
function isExpense(value: unknown): value is Expense {
  if (typeof value !== "object" || value === null) return false; // must be an object
  const item = value as Record<string, unknown>; // lets us read fields safely
  return (
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    typeof item.amount === "number" &&
    Number.isFinite(item.amount) && // rejects NaN and Infinity
    typeof item.date === "string" &&
    typeof item.category === "string" &&
    // "categories" is a tuple of exact strings, so we widen it to string[] to use includes()
    (categories as readonly string[]).includes(item.category)
  );
}

export function loadExpenses(): Expense[] {
  const saved = readJSON(EXPENSES_KEY);
  if (saved === null) return initialExpenses; // first visit, or unreadable: sample data
  if (!Array.isArray(saved)) return initialExpenses; // saved something else: ignore it
  // Keep only the items that pass the check. An EMPTY array is valid and stays empty.
  return saved.filter(isExpense);
}

export function saveExpenses(expenses: Expense[]): void {
  writeJSON(EXPENSES_KEY, expenses);
}

export function loadBudget(): number {
  const saved = readJSON(BUDGET_KEY);
  // Accept a finite number that is not negative. 0 is valid: it means "no budget".
  return typeof saved === "number" && Number.isFinite(saved) && saved >= 0 ? saved : DEFAULT_BUDGET;
}

export function saveBudget(budget: number): void {
  writeJSON(BUDGET_KEY, budget);
}