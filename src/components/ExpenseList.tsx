import { formatCurrency, formatDate } from "../utils/expenseHelpers";
import type { Expense } from "../types/expense";

interface ExpenseListProps {
  expenses: Expense[];
  emptyMessage: string; // NEW: the parent knows WHY the list is empty (no data, or no match)
  onDelete: (id: string) => void;
}

function ExpenseList({ expenses, emptyMessage, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <p className="mt-4 rounded-lg border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
        {emptyMessage}
      </p>
    );
  }

  return (
    <ul className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-300">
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
              onClick={() => onDelete(expense.id)}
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