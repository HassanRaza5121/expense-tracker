import { useEffect, useState } from "react";
import { filterExpenses, formatCurrency, getBudgetStatus, getCategoryTotals, getTotal } from "./utils/expenseHelpers";
import { loadBudget, loadExpenses, saveBudget, saveExpenses } from "./utils/expenseStorage";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import CategorySummary from "./components/CategorySummary";
import BudgetCard from "./components/BudgetCard";
import BudgetAlert from "./components/BudgetAlert";
import Notice from "./components/Notice";
import SearchBar from "./components/SearchBar";
import type { Expense, NewExpense, NoticeData } from "./types/expense";

function App() {
  // State: the data the user can change.
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses); // lazy initial state
  const [budget, setBudget] = useState<number>(loadBudget);
  const [notice, setNotice] = useState<NoticeData | null>(null);
  const [query, setQuery] = useState("");

  // Handlers.
  const showNotice = (text: string) => setNotice({ id: crypto.randomUUID(), text });

  const addExpense = (data: NewExpense) => {
    const expense: Expense = { ...data, id: crypto.randomUUID() };
    setExpenses((prev) => [expense, ...prev]);
    showNotice(`Added "${data.title}" (${formatCurrency(data.amount)}).`);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
    showNotice("Expense deleted.");
  };

  // Derived values: calculated every render, never stored.
  const debouncedQuery = useDebouncedValue(query, 300);
  const total = getTotal(expenses);
  const categoryTotals = getCategoryTotals(expenses);
  const budgetStatus = getBudgetStatus(total, budget);
  const visibleExpenses = filterExpenses(expenses, debouncedQuery);
  const isSearching = query.trim() !== debouncedQuery.trim();
  const emptyMessage =
    expenses.length === 0 ? "No expenses yet. Add your first one above." : "No expenses match your search.";

  // Effects: one job each.
  useEffect(() => {
    document.title = `${formatCurrency(total)} | Expense Tracker`; // sync the tab title
  }, [total]);

  useEffect(() => {
    saveExpenses(expenses); // persist the list
  }, [expenses]);

  useEffect(() => {
    saveBudget(budget); // persist the budget
  }, [budget]);

  useEffect(() => {
    if (notice === null) return;
    const timer = setTimeout(() => setNotice(null), 3000); // auto-hide
    return () => clearTimeout(timer); // cleanup
  }, [notice]);

  useEffect(() => {
    if (notice === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNotice(null); // dismiss with Escape
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown); // cleanup
  }, [notice]);

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-3xl font-bold">Expense Tracker</h1>
      <p className="mt-1 text-slate-600">
        Total spent: <strong>{formatCurrency(total)}</strong>
      </p>

      {notice && <Notice text={notice.text} onDismiss={() => setNotice(null)} />}

      <BudgetAlert status={budgetStatus} spent={total} budget={budget} />
      <BudgetCard budget={budget} spent={total} status={budgetStatus} onBudgetChange={setBudget} />
      <ExpenseForm onAdd={addExpense} />
      <CategorySummary totals={categoryTotals} grandTotal={total} />

      <SearchBar value={query} onChange={setQuery} isSearching={isSearching} />
      <p className="mt-2 text-sm text-slate-500">
        Showing {visibleExpenses.length} of {expenses.length}
      </p>
      <ExpenseList expenses={visibleExpenses} emptyMessage={emptyMessage} onDelete={deleteExpense} />
    </main>
  );
}

export default App;