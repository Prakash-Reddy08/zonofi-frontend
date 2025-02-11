import {
  ChannelCustomType,
  useGetPaginatedThreadsList,
} from '@zonofi/chats-common';
import { ChatActionType } from '@zonofi/common';
import {
  dispatch,
  getCustomerThreads,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateChatActionDrawer,
  updateCurrentChannel,
  useAppSelector,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState, useCallback } from 'react';

const useKeyboardNavigation = (
  totalItems: number,
  resetBtnIndex: () => void
) => {
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const handleKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
        resetBtnIndex();
        setFocusedIndex((prevIndex) =>
          prevIndex < totalItems - 1 ? prevIndex + 1 : 0
        );
        break;
      case 'ArrowUp':
        resetBtnIndex();
        setFocusedIndex((prevIndex) =>
          prevIndex > 0 ? prevIndex - 1 : totalItems - 1
        );
        break;
      case 'Escape':
        resetBtnIndex();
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
    if ((event.shiftKey && event.key === 'Tab') || event.key === 'ArrowLeft') {
      event.preventDefault();
      setFocusedBtnIndex((prevIndex) => (prevIndex - 1 + btnCount) % btnCount);
    } else if (event.key === 'Tab' || event.key === 'ArrowRight') {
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

const BUTTONS_COUNT = 3;
export const useThreadsSpotlightSearch = () => {
  const sellerWorkSpaceId = useAppSelector(
    getSelectedPrincipalAccount
  ).principalWorkspaceId;
  const { fetchChannelMetadataByIds } = useGetPaginatedThreadsList(
    ChannelCustomType.CustomerThread
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [searchThreadsAPI, searchThreadsAPIResponse] =
    useLazySearchThreadsQuery();
  const workSpaceId = useAppSelector(getWorkspaceId);
  const [isSearching, setIsSearching] = useState(false);
  const customerThreads = useAppSelector(getCustomerThreads);

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => {
    setQuery('');
    setIsSearchOpen(false);
  };

  const { focusedIndex, setFocusedIndex, handleKeyDown } =
    useKeyboardNavigation(
      searchThreadsAPIResponse.data?.customerThreads?.length || 0,
      () => setFocusedBtnIndex(0)
    );
  const { focusedBtnIndex, setFocusedBtnIndex, handleItemKeyDown } =
    useButtonNavigation(BUTTONS_COUNT);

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

  const handleCreateOrderClick = useCallback(
    async (customerId: string, channelId: string) => {
      const foundChannel = customerThreads?.find(
        (thread) => thread.id === channelId
      );
      if (!foundChannel) {
        await fetchChannelMetadataByIds([channelId]);
      }
      await dispatch(updateCurrentChannel(channelId));
      await dispatch(
        updateChatActionDrawer({
          open: true,
          type: ChatActionType.CREATE_ORDER,
          customerId,
        })
      );
      closeSearch();
    },
    [customerThreads]
  );

  const handleSendPaymentRequest = useCallback(
    async (customerId: string, channelId: string) => {
      const foundChannel = customerThreads?.find(
        (thread) => thread.id === channelId
      );
      if (!foundChannel) {
        await fetchChannelMetadataByIds([channelId]);
      }
      await dispatch(updateCurrentChannel(channelId));
      await dispatch(
        updateChatActionDrawer({
          open: true,
          type: ChatActionType.SEND_PAYMENT_RECEIPT,
          customerId,
        })
      );
      closeSearch();
    },
    [customerThreads]
  );

  const handleSendInvoice = useCallback(
    async (customerId: string, channelId: string) => {
      const foundChannel = customerThreads?.find(
        (thread) => thread.id === channelId
      );
      if (!foundChannel) {
        await fetchChannelMetadataByIds([channelId]);
      }
      await dispatch(updateCurrentChannel(channelId));
      await dispatch(
        updateChatActionDrawer({
          open: true,
          type: ChatActionType.SEND_INVOICES,
          customerId,
        })
      );
      closeSearch();
    },
    [customerThreads]
  );
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dropdownVisible ? setDropdownVisible(false) : closeSearch();
      }
      if (
        focusedIndex !== -1 &&
        focusedBtnIndex !== -1 &&
        event.key === 'Enter'
      ) {
        const foundChannel =
          searchThreadsAPIResponse?.data?.customerThreads?.[focusedIndex];
        if (focusedBtnIndex === 0) {
          handleCreateOrderClick(
            foundChannel?.inviteId || '',
            foundChannel?.channelId || ''
          );
        } else if (focusedBtnIndex === 1) {
          handleSendInvoice(
            foundChannel?.inviteId || '',
            foundChannel?.channelId || ''
          );
        } else if (focusedBtnIndex === 2) {
          handleSendPaymentRequest(
            foundChannel?.inviteId || '',
            foundChannel?.channelId || ''
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    dropdownVisible,
    focusedBtnIndex,
    focusedIndex,
    searchThreadsAPIResponse,
  ]);
  useEffect(() => {
    if (query.trim().length <= 0) return;
    setIsSearching(true);
    const debounceTimer = setTimeout(() => {
      searchThreadsAPI({
        searchKey: query,
        sellerWorkspaceId: sellerWorkSpaceId || workSpaceId,
      }).finally(() => {
        setIsSearching(false);
      });
    }, 300);
    return () => clearTimeout(debounceTimer);
  }, [query, searchThreadsAPI, sellerWorkSpaceId, workSpaceId]);
  useEffect(() => {
    if (query.trim().length <= 0) {
      setFocusedBtnIndex(0);
      setFocusedIndex(-1);
    }
  }, [query]);
  return {
    isSearchOpen,
    dropdownVisible,
    setDropdownVisible,
    query,
    openSearch,
    closeSearch,
    handleKeyDown,
    handleInputChange,
    focusedIndex,
    setFocusedIndex,
    handleMouseEnter,
    handleMouseLeave,
    handleMouseHoverBtn,
    handleItemKeyDown,
    focusedBtnIndex,
    setFocusedBtnIndex,
    searchThreadsAPIResponse,
    isSearching,
    handleCreateOrderClick,
    handleSendPaymentRequest,
    handleSendInvoice,
  };
};
