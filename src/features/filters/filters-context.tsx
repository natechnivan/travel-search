import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { loadFilters, saveFilters, clearFilters } from './filters-storage';

// 1) Types: keep them small & explicit
type PriceRange = [number, number];

export type FiltersState = {
  price: PriceRange;
  rating: number | null;
  amenities: string[];
  freeCancellation: boolean;
};

// 2) Action union — one place to see all mutations
type Action =
 | { type: 'SET_PRICE'; payload: PriceRange }
 | { type: 'SET_RATING'; payload: number | null }
 | { type: 'TOGGLE_AMENITY'; payload: string }
 | { type: 'SET_FREE_CANCELLATION'; payload: boolean }
 | { type: 'RESET' };

// 3) Initial/default state — easy to test, easy to reset
export const defaultFilters: FiltersState = {
  price: [0, 10000],
  rating: null,
  amenities: [],
  freeCancellation: false,
};

// 4) Pure reducer — no side effects here
export function filtersReducer(state: FiltersState, action: Action): FiltersState {
  switch (action.type) {
    case 'SET_PRICE':
      return { ...state, price: action.payload };
    case 'SET_RATING':
      return { ...state, rating: action.payload };
    case 'TOGGLE_AMENITY': {
      const a = action.payload;
      const has = state.amenities.includes(a);
      return { ...state, amenities: has ? state.amenities.filter(x => x !== a) : [...state.amenities, a] };
    }
    case 'SET_FREE_CANCELLATION':
      return { ...state, freeCancellation: action.payload };
    case 'RESET':
      return defaultFilters;
    default:
      return state;
  }
}

// 5) Context surface — consumers won’t dispatch raw actions
type Ctx = {
  state: FiltersState;
  setPrice: (p: PriceRange) => void;
  setRating: (r: number | null) => void;
  toggleAmenity: (a: string) => void;
  setFreeCancellation: (v: boolean) => void;
  reset: () => void;
};

const FiltersContext = createContext<Ctx | null>(null);

// 6) Provider — wires reducer + persistence; exposes stable callbacks
export const FiltersProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(
    filtersReducer,
    undefined,                                  // lazy init is next arg
    () => loadFilters() ?? defaultFilters       // 7) hydrate from storage once
  );

  useEffect(() => {                              // 8) persist whenever state changes
    saveFilters(state);
  }, [state]);

  const api = useMemo<Ctx>(() => ({              // 9) stable identity for children (perf)
    state,
    setPrice: (p) => dispatch({ type: 'SET_PRICE', payload: p }),
    setRating: (r) => dispatch({ type: 'SET_RATING', payload: r }),
    toggleAmenity: (a) => dispatch({ type: 'TOGGLE_AMENITY', payload: a }),
    setFreeCancellation: (v) => dispatch({ type: 'SET_FREE_CANCELLATION', payload: v }),
    reset: () => { clearFilters(); dispatch({ type: 'RESET' }); },
  }), [state]);

  return <FiltersContext.Provider value={api}>{children}</FiltersContext.Provider>;
};

// 10) Hook — nicer DX than useContext(FiltersContext)
export function useFilters() {
  const ctx = useContext(FiltersContext);
  if (!ctx) throw new Error('useFilters must be used within <FiltersProvider>');
  return ctx;
}
