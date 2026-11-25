import { useState } from "react"; // DAY 3 RECAP: the hook that gives a component memory
import { initialExpenses } from "./data/expenses"; // the STARTING list
import { formatCurrency, formatDate, getTotal } from "./utils/expenseHelpers";
import ExpenseForm from "./components/ExpenseForm"; // the form component
import type { Expense, NewExpense } from "./types/expense"; // types only

function App() {
  // DAY 3 RECAP: state holds the list. initialExpenses is only the FIRST value.
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);

  console.log("App rendered"); // TEMPORARY probe: remove it in Step 3

  // The form calls this. The id is created HERE, because App owns the list.
  const addExpense = (data: NewExpense) => {
    const expense: Expense = { ...data, id: crypto.randomUUID() }; // copy the fields, add an id
    setExpenses((prev) => [expense, ...prev]); // DAY 3 RECAP: a NEW array, newest first
  };

  // DAY 3 RECAP: a DERIVED value, calculated from state on every render.
  const total = getTotal(expenses);

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">Expense Tracker</h1>
      <p className="mt-1 text-slate-600">
        Total spent: <strong>{formatCurrency(total)}</strong>
      </p>

      {/* DAY 2 RECAP: a FUNCTION PROP. The form reports "add this" and App stores it. */}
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
            <p className="font-semibold">{formatCurrency(expense.amount)}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;