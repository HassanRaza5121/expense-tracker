import { formatCurrency } from "../utils/expenseHelpers";
import type { CategoryTotal } from "../utils/expenseHelpers"; // DAY 2 RECAP: import type

interface CategorySummaryProps {
  totals: CategoryTotal[]; // one row per category that has spending
  grandTotal: number; // the total of everything, used for percentages
}

function CategorySummary({ totals, grandTotal }: CategorySummaryProps) {
  // DAY 3 RECAP: early return. Nothing to summarize means draw nothing at all.
  if (totals.length === 0) return null;

  return (
    <section className="mt-6 rounded-lg border border-slate-300 p-4">
      <h2 className="text-lg font-semibold">By category</h2>
      <ul className="mt-3 space-y-3">
        {totals.map(({ category, total }) => {
          // DAY 3 RECAP: derived again. 7500 of 25400 -> 30 (%)
          const percent = Math.round((total / grandTotal) * 100);

          return (
            // the category name is unique in this list, so it is a good key
            <li key={category}>
              <div className="flex justify-between text-sm">
                <span>{category}</span>
                <span>
                  {formatCurrency(total)} ({percent}%)
                </span>
              </div>
              {/* The grey track. role="progressbar" tells screen readers what it is. */}
              <div
                className="mt-1 h-2 rounded-full bg-slate-200"
                role="progressbar"
                aria-label={`${category} share of spending`}
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                {/* The colored part. Its width comes from DATA, so it uses an inline style
                    instead of a Tailwind class (Tailwind can't know the number in advance). */}
                <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${percent}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default CategorySummary;