import { useEffect, useState } from "react";
import { formatCurrency, getBudgetStatus, getCategoryTotals, getTotal } from "./utils/expenseHelpers";
import { loadBudget, loadExpenses, saveBudget, saveExpenses } from "./utils/expenseStorage";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import CategorySummary from "./components/CategorySummary";
import BudgetCard from "./components/BudgetCard";
import BudgetAlert from "./components/BudgetAlert";
import Notice from "./components/Notice"; // NEW
import type { Expense, NewExpense, NoticeData } from "./types/expense";

function App() {
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses);
  const [budget, setBudget] = useState<number>(loadBudget);
  // NEW: the message on screen, or null when there is none. DAY 3 RECAP: typed state.
  const [notice, setNotice] = useState<NoticeData | null>(null);

  // A NEW object every time, so the effect below sees a change even for identical text.
  const showNotice = (text: string) => {
    setNotice({ id: crypto.randomUUID(), text });
  };

  const addExpense = (data: NewExpense) => {
    const expense: Expense = { ...data, id: crypto.randomUUID() };
    setExpenses((prev) => [expense, ...prev]);
    showNotice(`Added "${data.title}" (${formatCurrency(data.amount)}).`);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
    showNotice("Expense deleted.");
  };

  const total = getTotal(expenses);
  const categoryTotals = getCategoryTotals(expenses);
  const budgetStatus = getBudgetStatus(total, budget);

  useEffect(() => {
    document.title = `${formatCurrency(total)} | Expense Tracker`;
  }, [total]);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  useEffect(() => {
    saveBudget(budget);
  }, [budget]);

  // NEW IN DAY 5: hide the message after 3 seconds.
  // THIS VERSION HAS A BUG ON PURPOSE: the timer is started but never cancelled.
    // FIXED: the effect now RETURNS a cleanup function.
  useEffect(() => {
    if (notice === null) return;
    console.log("timer started for:", notice.text);
    // Keep the timer's id, so the cleanup can cancel THIS timer.
    const timer = setTimeout(() => {
      console.log("timer fired: hiding the message");
      setNotice(null);
    }, 3000);

    // NEW IN DAY 5: CLEANUP. React calls this before the effect runs again and when the
    // component unmounts. It undoes whatever the effect started.
    return () => {
      console.log("cleanup: timer cancelled");
      clearTimeout(timer);
    };
  }, [notice]);
    // NEW IN DAY 5: an EVENT LISTENER. One job per effect, so this is a separate effect.
  useEffect(() => {
    if (notice === null) return; // only listen while a message is visible

    // KeyboardEvent here is the browser's own type, not React's.
    const handleKeyDown = (event: KeyboardEvent) => {
      console.log("Escape listener ran, key =", event.key); // TEMPORARY probe
      if (event.key === "Escape") setNotice(null);
    };

    document.addEventListener("keydown", handleKeyDown); // start listening
    // Cleanup: remove the SAME function that was added. Without this, listeners pile up.
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [notice]);

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">Expense Tracker</h1>
      <p className="mt-1 text-slate-600">
        Total spent: <strong>{formatCurrency(total)}</strong>
      </p>

      {/* DAY 3 RECAP: && conditional rendering. null means nothing is drawn. */}
      {notice && <Notice text={notice.text} onDismiss={() => setNotice(null)} />}

      <BudgetAlert status={budgetStatus} spent={total} budget={budget} />
      <BudgetCard budget={budget} spent={total} status={budgetStatus} onBudgetChange={setBudget} />
      <ExpenseForm onAdd={addExpense} />
      <CategorySummary totals={categoryTotals} grandTotal={total} />
      <ExpenseList expenses={expenses} onDelete={deleteExpense} />
    </main>
  );
}

export default App;