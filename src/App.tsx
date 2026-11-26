import { useEffect, useState } from "react";
import { filterExpenses, formatCurrency, getBudgetStatus, getCategoryTotals, getTotal } from "./utils/expenseHelpers";
import { loadBudget, loadExpenses, saveBudget, saveExpenses } from "./utils/expenseStorage";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import CategorySummary from "./components/CategorySummary";
import BudgetCard from "./components/BudgetCard";
import BudgetAlert from "./components/BudgetAlert";
import Notice from "./components/Notice";
import SearchBar from "./components/SearchBar"; // NEW
import type { Expense, NewExpense, NoticeData } from "./types/expense";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
function App() {
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses);
  const [budget, setBudget] = useState<number>(loadBudget);
  const [notice, setNotice] = useState<NoticeData | null>(null);
  const [query, setQuery] = useState(""); // NEW: exactly what the user has typed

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

  // DAY 3 RECAP: derived values. The filtered list is NOT stored in state.
  const total = getTotal(expenses);
  const categoryTotals = getCategoryTotals(expenses);
  const budgetStatus = getBudgetStatus(total, budget);
  const debouncedQuery = useDebouncedValue(query, 300); // lags 300 ms behind what the user typed
  const visibleExpenses = filterExpenses(expenses, debouncedQuery); // filter with the DEBOUNCED text
  const isSearching = query.trim() !== debouncedQuery.trim(); // DERIVED: still waiting? // NEW: no debounce yet
  const emptyMessage =
    expenses.length === 0 ? "No expenses yet. Add your first one above." : "No expenses match your search.";

  useEffect(() => {
    document.title = `${formatCurrency(total)} | Expense Tracker`;
  }, [total]);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  useEffect(() => {
    saveBudget(budget);
  }, [budget]);

  useEffect(() => {
    if (notice === null) return;
    const timer = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (notice === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNotice(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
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