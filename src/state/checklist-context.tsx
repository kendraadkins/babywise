import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

import { supabase, USER_LISTS_TABLE } from '@/lib/supabase';
import { useAuth } from '@/state/auth-context';

/**
 * Remembers which items the user has marked as "got it", and their budget.
 *
 * Signed in: loaded from Supabase when they sign in, and saved after every
 * change, so it follows them to any phone or browser.
 * Guest: kept in memory only, so it resets when the app restarts.
 */
type ChecklistState = {
  have: Set<string>;
  toggle: (id: string) => void;
  /** The total budget the user typed in, or null if they haven't yet. */
  budget: number | null;
  setBudget: (amount: number | null) => void;
  /** A message to show if saving or loading failed. */
  syncError: string | null;
};

const ChecklistContext = createContext<ChecklistState | null>(null);

export function ChecklistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [have, setHave] = useState<Set<string>>(new Set());
  const [budget, setBudgetState] = useState<number | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  // Load this user's saved list when they sign in.
  useEffect(() => {
    if (!supabase || !user) return;

    supabase
      .from(USER_LISTS_TABLE)
      .select('have_items, budget')
      .eq('user_id', user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (error) {
          setSyncError("Couldn't load your saved list. Check your connection.");
          return;
        }
        setSyncError(null);
        if (data) {
          setHave(new Set(data.have_items ?? []));
          setBudgetState(data.budget === null ? null : Number(data.budget));
        }
      });
  }, [user]);

  // Save the whole list for this user (creates their row the first time).
  const save = async (nextHave: Set<string>, nextBudget: number | null) => {
    if (!supabase || !user) return; // guests aren't saved
    const { error } = await supabase.from(USER_LISTS_TABLE).upsert({
      user_id: user.id,
      have_items: [...nextHave],
      budget: nextBudget,
      updated_at: new Date().toISOString(),
    });
    setSyncError(error ? "Couldn't save your changes. Check your connection." : null);
  };

  const toggle = (id: string) => {
    const next = new Set(have);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setHave(next);
    save(next, budget);
  };

  const setBudget = (amount: number | null) => {
    setBudgetState(amount);
    save(have, amount);
  };

  return (
    <ChecklistContext.Provider value={{ have, toggle, budget, setBudget, syncError }}>
      {children}
    </ChecklistContext.Provider>
  );
}

export function useChecklist() {
  const ctx = useContext(ChecklistContext);
  if (!ctx) throw new Error('useChecklist must be used inside ChecklistProvider');
  return ctx;
}
