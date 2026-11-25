import { useState } from "react"; // DAY 3 RECAP: memory for the component
import { initialExpenses } from "./data/expenses"; // the STARTING list
import { formatCurrency, formatDate, getTotal } from "./utils/expenseHelpers";
import ExpenseForm from "./components/ExpenseForm";
import type { Expense, NewExpense } from "./types/expense";

function App() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);

  const addExpense = (data: NewExpense) => {
    const expense: Expense = { ...data, id: crypto.randomUUID() };
    setExpenses((prev) => [expense, ...prev]);
  };

  // NEW: DAY 3 RECAP: .filter() keeps every expense EXCEPT the one with this id.
  // It returns a NEW array, so React sees a change. We never use splice() on state.
  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  // DAY 3 RECAP: derived. It updates by itself after a delete. No extra code needed.
  const total = getTotal(expenses);

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">Expense Tracker</h1>
      <p className="mt-1 text-slate-600">
        Total spent: <strong>{formatCurrency(total)}</strong>
      </p>

      <ExpenseForm onAdd={addExpense} />

      <ul className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-300">
        {expenses.map((expense) => (
          <li key={expense.id} className="flex items-center justify-between gap-4 p-3">
            <div>
              <p className="font-medium">{expense.title}</p>
              <p className="text-xs text-slate-500">
                {expense.category} · {formatDate(expense.date)}
              </p>
            </div>

            {/* NEW: the amount and the button sit together on the right */}
            <div className="flex items-center gap-3">
              <p className="font-semibold">{formatCurrency(expense.amount)}</p>
              <button
                // DAY 1 RECAP: wrap in an arrow function so the id is passed on CLICK.
                // onClick={deleteExpense(expense.id)} would run during render.
                onClick={() => deleteExpense(expense.id)}
                // The visible text is just "Delete", so screen readers need the full meaning
                aria-label={`Delete ${expense.title}`}
                className="rounded-lg px-2 py-1 text-sm text-red-600 hover:bg-red-50"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;