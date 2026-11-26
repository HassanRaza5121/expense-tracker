import { useEffect, useState } from "react";
import { formatCurrency, getBudgetStatus, getCategoryTotals, getTotal } from "./utils/expenseHelpers";
// NEW: all the storage knowledge lives in one util. App only asks it to load and save.
import { loadBudget, loadExpenses, saveBudget, saveExpenses } from "./utils/expenseStorage";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import CategorySummary from "./components/CategorySummary";
import BudgetCard from "./components/BudgetCard";
import BudgetAlert from "./components/BudgetAlert";
import type { Expense, NewExpense } from "./types/expense";

function App() {
  // DAY 5 RECAP: lazy initial state. We pass the FUNCTIONS, not their results.
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses);
  const [budget, setBudget] = useState<number>(loadBudget);

  const addExpense = (data: NewExpense) => {
    const expense: Expense = { ...data, id: crypto.randomUUID() };
    setExpenses((prev) => [expense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  const total = getTotal(expenses);
  const categoryTotals = getCategoryTotals(expenses);
  const budgetStatus = getBudgetStatus(total, budget);

  // Three effects, one job each. Each depends only on what it uses.
  useEffect(() => {
    document.title = `${formatCurrency(total)} | Expense Tracker`;
  }, [total]);

  useEffect(() => {
    saveExpenses(expenses); // saves whenever the list changes
  }, [expenses]);

  useEffect(() => {
    saveBudget(budget); // saves whenever the budget changes
  }, [budget]);

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">Expense Tracker</h1>
      <p className="mt-1 text-slate-600">
        Total spent: <strong>{formatCurrency(total)}</strong>
      </p>

      <BudgetAlert status={budgetStatus} spent={total} budget={budget} />
      <BudgetCard budget={budget} spent={total} status={budgetStatus} onBudgetChange={setBudget} />
      <ExpenseForm onAdd={addExpense} />
      <CategorySummary totals={categoryTotals} grandTotal={total} />
      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
    </main>
  );
}

export default App;