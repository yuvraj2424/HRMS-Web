import { useState, useMemo, useCallback } from 'react';

interface SearchableItem {
  [key: string]: any;
}

export const useSearch = <T extends SearchableItem>(
  items: T[],
  searchFields: (keyof T)[]
) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return items;

    const lowerSearchTerm = searchTerm.toLowerCase();

    return items.filter((item) =>
      searchFields.some((field) => {
        const value = item[field];
        if (value == null) return false;
        return String(value).toLowerCase().includes(lowerSearchTerm);
      })
    );
  }, [items, searchTerm, searchFields]);

  const handleSearch = useCallback((value: string) => {
    setSearchTerm(value);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchTerm('');
  }, []);

  return useMemo(
    () => ({
      searchTerm,
      filteredItems,
      handleSearch,
      clearSearch,
    }),
    [searchTerm, filteredItems, handleSearch, clearSearch]
  );
};
