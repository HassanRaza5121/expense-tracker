import { useEffect, useState } from "react";

// NEW IN DAY 5: a CUSTOM HOOK. It is an ordinary function whose name starts with "use"
// and which calls other hooks. It lets several components share stateful logic.
// <T> is a GENERIC: the hook works for strings, numbers, anything, and returns the same type.
export function useDebouncedValue<T>(value: T, delay = 300): T {
  // The value we hand out. It lags behind the real value.
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    // Start a timer. After "delay" ms of NO changes, copy the latest value over.
    const timer = setTimeout(() => setDebounced(value), delay);

    // CLEANUP: if "value" changes again before the timer fires, cancel it and start over.
    // This one line IS the debounce.
    return () => clearTimeout(timer);
  }, [value, delay]); // re-run when the value or the delay changes

  return debounced;
}