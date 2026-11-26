import { useEffect, useRef, useState } from "react"; // NEW IN DAY 5: useRef
import type { ChangeEvent, FormEvent } from "react";
import { categories } from "../types/expense";
import type { Category, NewExpense } from "../types/expense";
import { getToday } from "../utils/expenseHelpers";

interface ExpenseFormProps {
  onAdd: (expense: NewExpense) => void;
}

interface FormValues {
  title: string;
  amount: string;
  category: Category;
  date: string;
}

const emptyValues = (): FormValues => ({
  title: "",
  amount: "",
  category: "Food",
  date: getToday(),
});

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200";

function ExpenseForm({ onAdd }: ExpenseFormProps) {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [error, setError] = useState("");

  // NEW IN DAY 5: a ref holds the real DOM element once it is on screen.
  // <HTMLInputElement> says which kind of element. null is the value before it exists.
  // (DAY 4 mentioned this idea for uncontrolled fields; here we use it for focus.)
  const titleRef = useRef<HTMLInputElement>(null);
  const amountRef = useRef<HTMLInputElement>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const title = values.title.trim();
    const amount = Number(values.amount);

    if (title === "") {
      setError("Enter what you spent money on.");
      titleRef.current?.focus(); // NEW: move the cursor to the field that needs fixing
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Amount must be a number greater than 0.");
      amountRef.current?.focus(); // "?." means: only if the element exists
      return;
    }
    if (values.date === "") {
      setError("Pick a date.");
      return;
    }

    onAdd({ title, amount, category: values.category, date: values.date });

    setValues(emptyValues());
    setError("");
    titleRef.current?.focus(); // NEW: ready for the next expense
  };
    // NEW IN DAY 5: press "/" anywhere on the page to jump to the title box.
  // DAY 5 RECAP: listener plus CLEANUP. The empty array attaches it once on mount and
  // removes it on unmount. The refs are stable, so they do not need to be listed.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/") return; // only react to "/"
      const tag = (event.target as HTMLElement).tagName; // what is focused right now?
      // The user is already typing somewhere: let the "/" through.
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      event.preventDefault(); // stop "/" from being typed or opening the browser's quick find
      titleRef.current?.focus();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-3 rounded-lg border border-slate-300 p-4 sm:grid-cols-2">
            <p className="text-xs text-slate-500 sm:col-span-2">
        Tip: press <kbd className="rounded border border-slate-300 px-1">/</kbd> to jump to this form.
      </p>
      <div className="sm:col-span-2">
        <label htmlFor="title" className="mb-1 block text-sm font-medium">
          What did you spend on?
        </label>
        <input
          id="title"
          name="title"
          type="text"
          ref={titleRef} // NEW: connects the ref to this input
          value={values.title}
          onChange={handleChange}
          placeholder="e.g. Groceries"
          maxLength={60}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="amount" className="mb-1 block text-sm font-medium">
          Amount (PKR)
        </label>
        <input
          id="amount"
          name="amount"
          type="number"
          ref={amountRef} // NEW
          min="1"
          step="1"
          value={values.amount}
          onChange={handleChange}
          placeholder="e.g. 1500"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="category" className="mb-1 block text-sm font-medium">
          Category
        </label>
        <select id="category" name="category" value={values.category} onChange={handleChange} className={inputClass}>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="date" className="mb-1 block text-sm font-medium">
          Date
        </label>
        <input id="date" name="date" type="date" value={values.date} onChange={handleChange} className={inputClass} />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-600 sm:col-span-2">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 sm:col-span-2"
      >
        Add expense
      </button>
    </form>
  );
}

export default ExpenseForm;