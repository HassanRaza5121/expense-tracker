import { formatCurrency, formatDate } from "../utils/expenseHelpers";
import type { Expense } from "../types/expense";

// DAY 2 RECAP: typed props. Data comes DOWN (expenses). The event goes UP (onDelete).
interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  // DAY 3 RECAP: EARLY RETURN. A different output for the empty case, then stop.
  // This is safe because this component has no hooks (Rules of Hooks).
  if (expenses.length === 0) {
    return (
      // border-dashed gives the "empty box" look
      <p className="mt-4 rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
        No expenses yet. Add your first one above.
      </p>
    );
  }

  return (
    <ul className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-300">
      {/* DAY 4 RECAP: .map() with a stable key */}
      {expenses.map((expense) => (
        <li key={expense.id} className="flex items-center justify-between gap-4 p-3">
          <div>
            <p className="font-medium">{expense.title}</p>
            <p className="text-xs text-slate-500">
              {expense.category} · {formatDate(expense.date)}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <p className="font-semibold">{formatCurrency(expense.amount)}</p>
            <button
              onClick={() => onDelete(expense.id)} // report which expense; the parent decides what happens
              aria-label={`Delete ${expense.title}`}
              className="rounded-lg px-2 py-1 text-sm text-red-600 hover:bg-red-50"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;