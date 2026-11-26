import { useEffect, useState } from "react"; // NEW IN DAY 5: useEffect
import { initialExpenses } from "./data/expenses";
import { formatCurrency, getBudgetStatus, getCategoryTotals, getTotal } from "./utils/expenseHelpers";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import CategorySummary from "./components/CategorySummary";
import BudgetCard from "./components/BudgetCard";
import BudgetAlert from "./components/BudgetAlert";
import type { Expense, NewExpense } from "./types/expense";

function App() {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [budget, setBudget] = useState(30000);

  const addExpense = (data: NewExpense) => {
    const expense: Expense = { ...data, id: crypto.randomUUID() };
    setExpenses((prev) => [expense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
  };

  // DAY 3 RECAP: derived values, calculated during render.
  const total = getTotal(expenses);
  const categoryTotals = getCategoryTotals(expenses);
  const budgetStatus = getBudgetStatus(total, budget);

  // NEW IN DAY 5: a SIDE EFFECT. The tab title lives in the browser, outside our JSX.
  // DAY 3 RECAP: Rules of Hooks. useEffect sits at the TOP level, before the return.
  // With NO second argument, this effect runs after EVERY render.
  useEffect(() => {
    console.log("effect ran, total =", total); // TEMPORARY probe: remove it in 5b
    document.title = `${formatCurrency(total)} | Expense Tracker`; // talk to the browser
  });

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