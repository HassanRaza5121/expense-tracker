import { useState } from "react";
import { initialExpenses } from "./data/expenses";
import { formatCurrency, getTotal } from "./utils/expenseHelpers"; // formatDate moved to ExpenseList
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList"; // NEW
import type { Expense, NewExpense } from "./types/expense";

function App() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);

  const addExpense = (data: NewExpense) => {
    const expense: Expense = { ...data, id: crypto.randomUUID() };
    setExpenses((prev) => [expense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  const total = getTotal(expenses);

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">Expense Tracker</h1>
      <p className="mt-1 text-slate-600">
        Total spent: <strong>{formatCurrency(total)}</strong>
      </p>

      <ExpenseForm onAdd={addExpense} />

      {/* NEW: all the list markup now lives in ExpenseList.
          deleteExpense is passed DOWN as a function prop. */}
      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
    </main>
  );
}

export default App;