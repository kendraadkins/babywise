import { createContext, useContext, useState, type ReactNode } from 'react';

/**
 * Remembers which items the user has marked as "got it".
 *
 * This only lives in memory for now, so it resets when the app restarts.
 * Saving it on the phone is on the roadmap (see README).
 */
type ChecklistState = {
  have: Set<string>;
  toggle: (id: string) => void;
};

const ChecklistContext = createContext<ChecklistState | null>(null);

export function ChecklistProvider({ children }: { children: ReactNode }) {
  const [have, setHave] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setHave((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return <ChecklistContext.Provider value={{ have, toggle }}>{children}</ChecklistContext.Provider>;
}

export function useChecklist() {
  const ctx = useContext(ChecklistContext);
  if (!ctx) throw new Error('useChecklist must be used inside ChecklistProvider');
  return ctx;
}
