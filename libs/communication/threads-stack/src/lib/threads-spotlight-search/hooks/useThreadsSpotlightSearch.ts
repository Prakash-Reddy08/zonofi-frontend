import {
  ChannelCustomType,
  useGetChannelDetails,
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
  updateNotFoundChannelId,
  useAppSelector,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useState, useCallback } from 'react';

const BUTTONS_COUNT = 4;
export const useThreadsSpotlightSearch = (
  isSpotlightSearchOpen: boolean,
  closeSpotlightSearch: () => void
) => {
  const sellerWorkSpaceId = useAppSelector(
    getSelectedPrincipalAccount
  ).principalWorkspaceId;
  const { fetchChannelMetadataByIds } = useGetPaginatedThreadsList(
    ChannelCustomType.CustomerThread
  );
  const [query, setQuery] = useState('');
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [isKeyboardFocus, setIsKeyboardFocus] = useState<boolean>(true);
  const [searchThreadsAPI, searchThreadsAPIResponse] =
    useLazySearchThreadsQuery();
  const workSpaceId = useAppSelector(getWorkspaceId);
  const [isSearching, setIsSearching] = useState(false);
  const customerThreads = useAppSelector(getCustomerThreads);

  const totalItems =
    searchThreadsAPIResponse.data?.customerThreads?.length || 0;
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);

  const [focusedBtnIndex, setFocusedBtnIndex] = useState<number>(1);

  const { getChannelDetails } = useGetChannelDetails({
    onSuccess: (data) => {
      console.log('data', data);
    },
  });


  useEffect(() => {
    setDropdownVisible(query.trim().length > 0);
  }, [query]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (totalItems === 0) return;
    setIsKeyboardFocus(true);
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setFocusedIndex((prevIndex) =>
          prevIndex < totalItems - 1 ? prevIndex + 1 : 0
        );
        break;
      case 'ArrowUp':
        event.preventDefault();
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

  const handleItemKeyDown = (event: React.KeyboardEvent) => {
    if (totalItems === 0) return;
    setIsKeyboardFocus(true);
    if ((event.shiftKey && event.key === 'Tab') || event.key === 'ArrowLeft') {
      event.preventDefault();
      setFocusedBtnIndex(
        (prevIndex) => (prevIndex - 1 + BUTTONS_COUNT) % BUTTONS_COUNT
      );
    } else if (event.key === 'Tab' || event.key === 'ArrowRight') {
      event.preventDefault();
      setFocusedBtnIndex((prevIndex) => (prevIndex + 1) % BUTTONS_COUNT);
    } else if (event.key === 'Escape') {
      setFocusedBtnIndex(0);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleMouseEnter = (index: number) => {
    if (!isKeyboardFocus) setFocusedIndex(index);
  };

  const handleMouseHoverBtn = useCallback((index: number) => {
    setIsKeyboardFocus(false);
    setFocusedBtnIndex(index);
  }, []);


  const handleCustomerClick = useCallback(
    async (channelId: string) => {
      const foundChannel = customerThreads?.find(
        (thread) => thread.id === channelId
      );
      if (!foundChannel) {
        // this triggers useeffect in threads-list-screen
        dispatch(updateNotFoundChannelId(channelId));
      }
      dispatch(updateCurrentChannel(channelId));
      closeSpotlightSearch();
      getChannelDetails(channelId);
    },
    [customerThreads]
  );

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
      closeSpotlightSearch();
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
      closeSpotlightSearch();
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
      closeSpotlightSearch();
    },
    [customerThreads]
  );

  useEffect(() => {
    const handleMouseMove = () => setIsKeyboardFocus(false);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const handleKeyDownGlobal = (event: KeyboardEvent) => {
      setIsKeyboardFocus(true);
      if (event.key === 'ArrowDown') {
        setFocusedIndex((prevIndex) =>
          prevIndex < totalItems - 1 ? prevIndex + 1 : 0
        );
        setFocusedBtnIndex(0);
      }
      if (event.key === 'ArrowUp') {
        setFocusedIndex((prevIndex) =>
          prevIndex > 0 ? prevIndex - 1 : totalItems - 1
        );
        setFocusedBtnIndex(0);
      }
      if (
        (event.shiftKey && event.key === 'Tab') ||
        event.key === 'ArrowLeft'
      ) {
        event.preventDefault();
        setFocusedBtnIndex(
          (prevIndex) => (prevIndex - 1 + BUTTONS_COUNT) % BUTTONS_COUNT
        );
      }
      if (event.key === 'Tab' || event.key === 'ArrowRight') {
        event.preventDefault();
        setFocusedBtnIndex((prevIndex) => (prevIndex + 1) % BUTTONS_COUNT);
      }
      if (event.key === 'Escape') {
        dropdownVisible ? setDropdownVisible(false) : closeSpotlightSearch();
      }
      if (
        focusedIndex !== -1 &&
        focusedBtnIndex !== -1 &&
        event.key === 'Enter'
      ) {
        const foundChannel =
          searchThreadsAPIResponse?.data?.customerThreads?.[focusedIndex];
        if (focusedBtnIndex === 0) {
          handleCustomerClick(foundChannel?.channelId || '');
        }
        if (focusedBtnIndex === 1) {
          handleCreateOrderClick(
            foundChannel?.inviteId || '',
            foundChannel?.channelId || ''
          );
        } else if (focusedBtnIndex === 2) {
          handleSendInvoice(
            foundChannel?.inviteId || '',
            foundChannel?.channelId || ''
          );
        } else if (focusedBtnIndex === 3) {
          handleSendPaymentRequest(
            foundChannel?.inviteId || '',
            foundChannel?.channelId || ''
          );
        }
      }
    };
    if (isSpotlightSearchOpen) {
      window.addEventListener('keydown', handleKeyDownGlobal);
    } else {
      window.removeEventListener('keydown', handleKeyDownGlobal);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDownGlobal);
    };
  }, [
    dropdownVisible,
    focusedBtnIndex,
    focusedIndex,
    handleCreateOrderClick,
    handleCustomerClick,
    handleSendInvoice,
    handleSendPaymentRequest,
    searchThreadsAPIResponse,
    totalItems,
    isSpotlightSearchOpen,
    closeSpotlightSearch,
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
    isKeyboardFocus,
    dropdownVisible,
    setDropdownVisible,
    query,
    handleKeyDown,
    handleInputChange,
    focusedIndex,
    setFocusedIndex,
    handleMouseEnter,
    handleMouseHoverBtn,
    handleItemKeyDown,
    focusedBtnIndex,
    setFocusedBtnIndex,
    searchThreadsAPIResponse,
    isSearching,
    handleCustomerClick,
    handleCreateOrderClick,
    handleSendPaymentRequest,
    handleSendInvoice,
  };
};
