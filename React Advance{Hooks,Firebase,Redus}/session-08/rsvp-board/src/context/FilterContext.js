import { createContext, useContext, useMemo, useState } from 'react';

const FilterContext = createContext(null);

export function FilterProvider({ children }) {
  const [filter, setFilter] = useState('All');

  const value = useMemo(() => ({ filter, setFilter }), [filter]);

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
}

export function useFilter() {
  const ctx = useContext(FilterContext);
  if (!ctx) {
    throw new Error('useFilter must be used inside FilterProvider');
  }
  return ctx;
}
