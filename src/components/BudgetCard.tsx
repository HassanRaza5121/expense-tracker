import type { ChangeEvent } from "react";
import { formatCurrency } from "../utils/expenseHelpers";
import type { BudgetStatus } from "../types/expense";

// DAY 2 RECAP: typed props. Data comes DOWN; the budget change goes UP.
interface BudgetCardProps {
  budget: number; // 0 means "no budget set"
  spent: number; // the total spent so far
  status: BudgetStatus; // calculated in App and passed down
  onBudgetChange: (budget: number) => void; // function prop
}

// DAY 2 RECAP: a lookup table. Tailwind needs WHOLE class strings, so we choose between
// complete strings instead of building one like `bg-${color}-500`.
const barColors: Record<BudgetStatus, string> = {
  none: "bg-slate-300",
  ok: "bg-emerald-500",
  warning: "bg-amber-500",
  over: "bg-red-600",
};

function BudgetCard({ budget, spent, status, onBudgetChange }: BudgetCardProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    // An empty box gives "" and Number("") is 0, which means "no budget".
    // Math.max stops negative numbers.
    onBudgetChange(Math.max(0, Number(event.target.value) || 0));
  };

  // DAY 3 RECAP: DERIVED values. None of them has its own useState.
  const percent = budget > 0 ? Math.round((spent / budget) * 100) : 0; // can go above 100
  const remaining = budget - spent; // negative when over budget
  const barWidth = Math.min(percent, 100); // the BAR never grows past its box

  return (
    <section className="mt-6 rounded-lg border border-slate-300 p-4">
      <label htmlFor="budget" className="mb-1 block text-sm font-medium">
        Monthly budget (PKR)
      </label>
      <input
        id="budget"
        type="number"
        min="0"
        step="500"
        // CONTROLLED input. We show "" for 0 so the box is empty instead of showing a 0.
        value={budget === 0 ? "" : budget}
        onChange={handleChange}
        placeholder="e.g. 30000"
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />

      {/* DAY 3 RECAP: a ternary chooses between two whole pieces of UI */}
      {budget > 0 ? (
        <div className="mt-4">
          <div className="flex justify-between text-sm">
            <span>
              {formatCurrency(spent)} of {formatCurrency(budget)} ({percent}%)
            </span>
            {/* another ternary: left, or over by? Math.abs turns -5000 into 5000 */}
            <span className="text-slate-600">
              {remaining >= 0
                ? `${formatCurrency(remaining)} left`
                : `${formatCurrency(Math.abs(remaining))} over`}
            </span>
          </div>
          <div
            className="mt-1 h-3 rounded-full bg-slate-200"
            role="progressbar"
            aria-label="Budget used"
            aria-valuenow={Math.min(percent, 100)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            {/* Color from the lookup table. Width from DATA, so it is an inline style. */}
            <div
              className={`h-3 rounded-full transition-all ${barColors[status]}`}
              style={{ width: `${barWidth}%` }}
            />
          </div>
        </div>
      ) : (
        <p className="mt-3 text-sm text-slate-500">Set a budget to track your progress.</p>
      )}
    </section>
  );
}

export default BudgetCard;