import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react"; // FormEvent is new here
import { categories } from "../types/expense"; // the array, used to build the dropdown
import type { Category, NewExpense } from "../types/expense";
import { getToday } from "../utils/expenseHelpers";

// DAY 2 RECAP: typed props with a FUNCTION PROP. The form does not know where expenses
// are stored. It only reports "add this one". The event goes UP to App.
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
  const [error, setError] = useState(""); // one message, or "" when everything is fine

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (error) setError(""); // the user is editing again, so hide the old message
  };

  // DAY 4 RECAP: the submit handler.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // stop the browser from reloading the page

    const title = values.title.trim(); // remove spaces at both ends
    const amount = Number(values.amount); // text -> number ("4500" -> 4500)

    // Check the rules one by one. Stop at the first problem.
    if (title === "") {
      setError("Enter what you spent money on.");
      return; // early exit: nothing is added
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Amount must be a number greater than 0.");
      return;
    }
    if (values.date === "") {
      setError("Pick a date.");
      return;
    }

    // Everything is valid: tell the parent. The id is created in App, not here.
    onAdd({ title, amount, category: values.category, date: values.date });

    setValues(emptyValues()); // clear the form for the next expense
    setError("");
  };

  return (
    // noValidate: we show our own message instead of the browser's popup
    <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-3 rounded-lg border border-slate-300 p-4 sm:grid-cols-2">
      {/* sm:col-span-2 means: take both columns from the "sm" breakpoint up */}
      <div className="sm:col-span-2">
        <label htmlFor="title" className="mb-1 block text-sm font-medium">
          What did you spend on?
        </label>
        <input
          id="title"
          name="title"
          type="text"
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
          type="number" // the value is STILL text in JavaScript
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
        {/* A controlled select works exactly like a controlled input */}
        <select
          id="category"
          name="category"
          value={values.category}
          onChange={handleChange}
          className={inputClass}
        >
          {/* DAY 4 RECAP: a list. The key is the category name: unique and stable. */}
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
        <input
          id="date"
          name="date"
          type="date"
          value={values.date}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      {/* DAY 3 RECAP: && conditional rendering. role="alert" makes screen readers announce it. */}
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