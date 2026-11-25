import { useState } from "react";
import { initialExpenses } from "./data/expenses";
import { formatCurrency, getCategoryTotals, getTotal } from "./utils/expenseHelpers"; // + getCategoryTotals
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import CategorySummary from "./components/CategorySummary"; // NEW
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

  // DAY 3 RECAP: both are DERIVED from `expenses`. Neither has its own useState.
  const total = getTotal(expenses);
  const categoryTotals = getCategoryTotals(expenses); // NEW

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">Expense Tracker</h1>
      <p className="mt-1 text-slate-600">
        Total spent: <strong>{formatCurrency(total)}</strong>
      </p>

      <ExpenseForm onAdd={addExpense} />

      {/* NEW: data goes DOWN as props. This component stores nothing. */}
      <CategorySummary totals={categoryTotals} grandTotal={total} />

      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
    </main>
  );
}

export default App;