import type { ChangeEvent } from "react";

// DAY 4 RECAP: the component holds NO state. The parent owns the text (lifting state up).
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  isSearching: boolean; // true while a debounced search is still waiting
}

function SearchBar({ value, onChange, isSearching }: SearchBarProps) {
  return (
    <div className="mt-6">
      <label htmlFor="search" className="mb-1 block text-sm font-medium">
        Search expenses
      </label>
      <input
        id="search"
        type="search"
        value={value} // DAY 4 RECAP: a controlled input
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
        placeholder="Title or category"
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />
      {/* A fixed height (h-4) stops the layout from jumping when the text appears */}
      <p className="mt-1 h-4 text-xs text-slate-500" aria-live="polite">
        {isSearching ? "Searching..." : ""}
      </p>
    </div>
  );
}

export default SearchBar;