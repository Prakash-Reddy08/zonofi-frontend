import { useEffect, useState } from 'react';

export const useCatalogHeader = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchKey, setSearchKey] = useState('');

  const getName = (name: string) => {
    let words = name.split(' ');
    return words.map((word) => word.charAt(0).toUpperCase()).join('');
  };

  return { showSearch, setShowSearch, searchKey, setSearchKey, getName };
};
