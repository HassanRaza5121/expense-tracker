import { useState } from "react"; // memory for the form
import type { ChangeEvent } from "react"; // the type of an input's change event
import type { Category } from "../types/expense"; // the allowed categories
import { getToday } from "../utils/expenseHelpers"; // today's date

// What the form holds WHILE the user is typing. Everything is text, because inputs
// always give text, even type="number" ones.
interface FormValues {
  title: string;
  amount: string;
  category: Category;
  date: string;
}

// A function that returns a fresh empty form. We will reuse it to reset the form.
const emptyValues = (): FormValues => ({
  title: "",
  amount: "",
  category: "Food", // a sensible default, so the select never starts empty
  date: getToday(), // today
});

// Reused Tailwind classes. One string, so we write it once.
const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200";

function ExpenseForm() {
  // DAY 4 RECAP: ONE state object for all the fields.
  // Passing the FUNCTION (emptyValues) lets React call it once, on the first render only.
  const [values, setValues] = useState<FormValues>(emptyValues);

  console.log("ExpenseForm rendered"); // TEMPORARY probe

  // DAY 4 RECAP: ONE handler for every field. The input's "name" tells us which one.
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target; // e.g. name = "title", value = "Rice"
    // DAY 3 RECAP: copy the old object, then replace ONE field. Never mutate.
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form className="mt-6 grid gap-3 rounded-lg border border-slate-300 p-4">
      <div>
        {/* htmlFor must match the input's id: clicking the label focuses the input */}
        <label htmlFor="title" className="mb-1 block text-sm font-medium">
          What did you spend on?
        </label>
        <input
          id="title"
          name="title" // handleChange reads this
          type="text"
          value={values.title} // CONTROLLED: the box shows exactly what state says
          onChange={handleChange} // every keystroke updates the state
          className={inputClass}
        />
      </div>

      {/* TEMPORARY: shows the whole state object so you can WATCH it change. Remove in 2c. */}
      <pre className="text-xs text-slate-500">{JSON.stringify(values, null, 2)}</pre>
    </form>
  );
}

export default ExpenseForm;