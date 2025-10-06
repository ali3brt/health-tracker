import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { AnyEntry, StoreState } from './types';
import { saveEntries, loadEntries, clearEntries } from './storage';

type Action =
  | { type: 'add', entry: AnyEntry }
  | { type: 'update', entry: AnyEntry }
  | { type: 'delete', id: string }
  | { type: 'hydrate', entries: AnyEntry[] };

function reducer(state: AnyEntry[], action: Action): AnyEntry[] {
  switch (action.type) {
    case 'hydrate': return action.entries;
    case 'add': return [action.entry, ...state].sort((a,b) => b.date.localeCompare(a.date));
    case 'update': return state.map(e => e.id === action.entry.id ? action.entry : e);
    case 'delete': return state.filter(e => e.id !== action.id);
    default: return state;
  }
}

const Ctx = createContext<StoreState | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, [] as AnyEntry[]);

  useEffect(() => { (async () => {
    const entries = await loadEntries();
    dispatch({ type: 'hydrate', entries });
  })(); }, []);

  useEffect(() => { saveEntries(state); }, [state]);

  const store = useMemo<StoreState>(() => ({
    entries: state,
    addEntry: (entry) => dispatch({ type: 'add', entry }),
    updateEntry: (entry) => dispatch({ type: 'update', entry }),
    deleteEntry: (id) => dispatch({ type: 'delete', id }),
    load: async () => {
      const entries = await loadEntries();
      dispatch({ type: 'hydrate', entries });
    },
    clearAll: async () => { await clearEntries(); dispatch({ type: 'hydrate', entries: [] }); },
  }), [state]);

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
