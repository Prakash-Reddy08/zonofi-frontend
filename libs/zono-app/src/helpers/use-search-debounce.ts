import React from 'react';

export const useSearchDebounce = (delay = 50) => {
  const [search, setSearch] = React.useState(null);
  const [searchQuery, setSearchQuery] = React.useState(null);

  const updateSearchQuery = (text: string) => {
    setSearchQuery(text);
  };

  React.useEffect(() => {
    const delayFn = setTimeout(() => setSearch(searchQuery), delay);
    return () => clearTimeout(delayFn);
  }, [searchQuery, delay]);

  return { search, updateSearchQuery };
};
