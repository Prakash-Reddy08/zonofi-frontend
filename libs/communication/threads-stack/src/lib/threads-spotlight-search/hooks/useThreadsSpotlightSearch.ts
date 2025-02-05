import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState, useCallback } from 'react';

const useKeyboardNavigation = (totalItems: number) => {
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
        setFocusedIndex((prevIndex) =>
          prevIndex < totalItems - 1 ? prevIndex + 1 : 0
        );
        break;
      case 'ArrowUp':
        setFocusedIndex((prevIndex) =>
          prevIndex > 0 ? prevIndex - 1 : totalItems - 1
        );
        break;
      case 'Escape':
        setFocusedIndex(-1);
        break;
      default:
        break;
    }
  };

  return {
    focusedIndex,
    setFocusedIndex,
    handleKeyDown,
  };
};

const useButtonNavigation = (btnCount: number) => {
  const [focusedBtnIndex, setFocusedBtnIndex] = useState<number>(0);

  const handleItemKeyDown = (event: React.KeyboardEvent) => {
    if (event.shiftKey && event.key === 'Tab') {
      event.preventDefault();
      setFocusedBtnIndex((prevIndex) => (prevIndex - 1 + btnCount) % btnCount);
    } else if (event.key === 'Tab') {
      event.preventDefault();
      setFocusedBtnIndex((prevIndex) => (prevIndex + 1) % btnCount);
    } else if (event.key === 'Escape') {
      setFocusedBtnIndex(0);
    }
  };

  return {
    focusedBtnIndex,
    setFocusedBtnIndex,
    handleItemKeyDown,
  };
};

export const useThreadsSpotlightSearch = () => {
  const sellerWorkSpaceId = useAppSelector(
    getSelectedPrincipalAccount
  ).principalWorkspaceId;
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [searchThreadsAPI, searchThreadsAPIResponse] =
    useLazySearchThreadsQuery();
  const workSpaceId = useAppSelector(getWorkspaceId);

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => {
    setQuery('');
    setIsSearchOpen(false);
  };

  //static data
  const activeData = [
    {
      organization: 'Mahalakshmi PVT LTD',
      mobile: '+91 6453627272',
      customer: 'Murari Chaudari',
      state: 'Uttar Pradesh',
      pincode: '110001',
    },
    {
      organization: 'Mahalakshmi PVT LTD',
      mobile: '+91 6453627272',
      customer: 'Murari Chaudari',
      state: 'Uttar Pradesh',
      pincode: '110001',
    },
  ];

  const { focusedIndex, setFocusedIndex, handleKeyDown } =
    useKeyboardNavigation(
      searchThreadsAPIResponse.data?.customerThreads?.length ||
        0 + activeData.length
    );
  const { focusedBtnIndex, setFocusedBtnIndex, handleItemKeyDown } =
    useButtonNavigation(3);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dropdownVisible ? setDropdownVisible(false) : closeSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownVisible]);

  useEffect(() => {
    setDropdownVisible(query.trim().length > 0);
  }, [query]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleMouseEnter = (index: number) => {
    setFocusedIndex(index);
  };

  const handleMouseLeave = () => {
    setFocusedIndex(-1);
  };

  const handleMouseHoverBtn = useCallback((index: number) => {
    setFocusedBtnIndex(index);
  }, []);

  useEffect(() => {
    if (query.trim().length < 0) return;
    const debounceTimer = setTimeout(() => {
      searchThreadsAPI({
        searchKey: query,
        sellerWorkspaceId: sellerWorkSpaceId || workSpaceId,
      });
    }, 300);
    return () => clearTimeout(debounceTimer);
  }, [query, searchThreadsAPI, sellerWorkSpaceId, workSpaceId]);
  return {
    isSearchOpen,
    dropdownVisible,
    query,
    openSearch,
    closeSearch,
    handleKeyDown,
    handleInputChange,
    customerThreadsSearchData: searchThreadsAPIResponse.data?.customerThreads,
    activeData,
    focusedIndex,
    setFocusedIndex,
    handleMouseEnter,
    handleMouseLeave,
    handleMouseHoverBtn,
    handleItemKeyDown,
    focusedBtnIndex,
    setFocusedBtnIndex,
  };
};
