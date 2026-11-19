import { useState } from "react"; // DAY 3 RECAP: the hook that gives a component memory
import { initialExpenses } from "./data/expenses"; // the STARTING list
import { formatCurrency, formatDate, getTotal } from "./utils/expenseHelpers";
import type { Expense } from "./types/expense"; // DAY 2 RECAP: import type
import ExpenseForm from "./components/ExpenseForm";
function App() {
  // DAY 3 RECAP: state holds the list. useState<Expense[]> says "an array of Expense objects".
  // initialExpenses is only the FIRST value. After that, React remembers the current list.
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);

  // This line runs every time App renders. We will use it as a probe in 2b.
  console.log("App rendered"); // TEMPORARY: remove it in Step 3

  // TEMPORARY function, only to see state work. It disappears in 2c.
  const addTestExpense = () => {
    const expense: Expense = {
      id: crypto.randomUUID(), // a unique id for the key
      title: "Test expense",
      amount: 500,
      category: "Other",
      date: "2026-11-18",
    };
    // DAY 3 RECAP: functional update + a NEW array. "prev" is always the latest list.
    setExpenses((prev) => [expense, ...prev]);
  };

  // DAY 3 RECAP: DERIVED value. Calculated from the state, never stored.
  const total = getTotal(expenses);

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">Expense Tracker</h1>
      <p className="mt-1 text-slate-600">
        Total spent: <strong>{formatCurrency(total)}</strong>
      </p>

      {/* TEMPORARY button. onClick gets the FUNCTION. No () after the name. */}
      <button
        onClick={addTestExpense}
        className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        Add test expense
      </button>
      <ExpenseForm />
      <ul className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-300">
        {/* We map the STATE now, not initialExpenses */}
        {expenses.map((expense) => (
          <li key={expense.id} className="flex items-center justify-between gap-4 p-3">
            <div>
              <p className="font-medium">{expense.title}</p>
              <p className="text-xs text-slate-500">
                {expense.category} · {formatDate(expense.date)}
              </p>
            </div>
            <p className="font-semibold">{formatCurrency(expense.amount)}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;