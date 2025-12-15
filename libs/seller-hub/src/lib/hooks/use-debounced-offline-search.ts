import { useEffect, useMemo, useState } from 'react';

export type SearchPath<T> = keyof T;

interface DebouncedOfflineSearchProps<T> {
  data: T[];
  search: string;
  paths?: SearchPath<T>[];
  debounceMs?: number;
}

export function useDebouncedOfflineSearch<T>({
  data = [],
  search = '',
  paths = [],
  debounceMs = 300,
}: DebouncedOfflineSearchProps<T>): T[] {
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  /* ⏳ debounce */
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [search, debounceMs]);

  /* 🔍 search */
  const searchResult = useMemo(() => {
    if (!debouncedSearch) return data;

    const query = debouncedSearch.toLowerCase();

    // ✅ Case 1: string[]
    if (paths.length === 0) {
      return (data as unknown[]).filter(
        (item): item is T =>
          typeof item === 'string' && item.toLowerCase().includes(query)
      );
    }

    // ✅ Case 2: shallow object search
    return data.filter((item) =>
      paths.some((key) => {
        const value = item[key];
        return typeof value === 'string' && value.toLowerCase().includes(query);
      })
    );
  }, [data, debouncedSearch, paths]);

  return searchResult;
}
