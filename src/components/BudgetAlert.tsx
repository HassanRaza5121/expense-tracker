import { formatCurrency } from "../utils/expenseHelpers";
import type { BudgetStatus } from "../types/expense";

interface BudgetAlertProps {
  status: BudgetStatus;
  spent: number;
  budget: number;
}

// Only the two statuses that show a banner. Whole class strings again.
const alertStyles = {
  warning: "border-amber-300 bg-amber-50 text-amber-900",
  over: "border-red-300 bg-red-50 text-red-900",
};

function BudgetAlert({ status, spent, budget }: BudgetAlertProps) {
  // DAY 3 RECAP: EARLY RETURN. "none" and "ok" draw nothing at all.
  // null is how a component says "I render nothing".
  // After this line, TypeScript knows status is only "warning" or "over".
  if (status === "none" || status === "ok") return null;

  // Build the message. Another derived value: no state needed.
  const message =
    status === "over"
      ? `Over budget by ${formatCurrency(spent - budget)}.`
      : `Careful: you have used ${Math.round((spent / budget) * 100)}% of your budget. ${formatCurrency(budget - spent)} left.`;

  return (
    // role="alert": screen readers announce it the moment it appears
    <div role="alert" className={`mt-4 rounded-lg border p-3 text-sm font-medium ${alertStyles[status]}`}>
      {message}
    </div>
  );
}

export default BudgetAlert;