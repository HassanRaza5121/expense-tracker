import { useState } from "react";
import { initialExpenses } from "./data/expenses";
import { formatCurrency, getBudgetStatus, getCategoryTotals, getTotal } from "./utils/expenseHelpers";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import CategorySummary from "./components/CategorySummary";
import BudgetCard from "./components/BudgetCard"; // NEW
import type { Expense, NewExpense } from "./types/expense";
import BudgetAlert from "./components/BudgetAlert";
function App() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  // NEW: the budget is state, because the USER changes it. 30000 is the starting value.
  const [budget, setBudget] = useState(30000);

  const addExpense = (data: NewExpense) => {
    const expense: Expense = { ...data, id: crypto.randomUUID() };
    setExpenses((prev) => [expense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  // DAY 3 RECAP: DERIVED values. Recalculated on every render, so they can never be stale.
  const total = getTotal(expenses);
  const categoryTotals = getCategoryTotals(expenses);
  const budgetStatus = getBudgetStatus(total, budget); // NEW

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">Expense Tracker</h1>
      <p className="mt-1 text-slate-600">
        Total spent: <strong>{formatCurrency(total)}</strong>
      </p>

      {/* NEW: setBudget already has the shape (number) => void, so we pass it straight in */}
      <BudgetAlert status={budgetStatus} spent={total} budget={budget} />
      <BudgetCard budget={budget} spent={total} status={budgetStatus} onBudgetChange={setBudget} />

      <ExpenseForm onAdd={addExpense} />
      <CategorySummary totals={categoryTotals} grandTotal={total} />
      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
    </main>
  );
}

export default App;