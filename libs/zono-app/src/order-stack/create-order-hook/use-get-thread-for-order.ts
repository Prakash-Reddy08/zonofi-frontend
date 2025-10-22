import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler } from 'react-native';
import { uniqBy } from 'lodash';

import { FiltersPayload, useGetThreadsListFromApi } from '@zonofi/chats-common';
import {
  AllContactsData,
  MobileSiftScreen,
  ThreadListChannel,
  clearMobileAppliedFiltersByScreen,
  dispatch,
  getMobileAppliedFilterByScreen,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateCurrentChannel,
  updateMobileFiltersByScreen,
  updateSelectedPrincipal,
  updatedBuyerSelectedIds,
  useAppSelector,
  useGetThreadFiltersMutation,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import { hasAppliedFilters } from '../../smart-filter';
import { buildCustomerThreadFilter } from '../../hooks';

export const useGetThreadListForOrder = () => {
  const navigation = useNavigation();
  // Refs
  const searchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextPageTokenRef = useRef<string | undefined>();

  // State
  const [currentSelectedIndex, setCurrentSelectedIndex] = useState<
    number | null
  >(null);
  const [threads, setThreads] = useState<ThreadListChannel[]>([]);
  const [convertedThreads, setConvertedThreads] = useState<AllContactsData[]>(
    []
  );
  const [hasNextPage, setHasNextPage] = useState(false);

  // Selectors
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CUSTOMER_THREADS)
  );
  const searchKey = useAppSelector(getSearchKey);

  // API Hooks
  const { fetchThreadsData, isLoadingThreads } = useGetThreadsListFromApi();
  const [fetchThreadFilters] = useGetThreadFiltersMutation();
  const [fetchSearchThreads, searchResponse] = useLazySearchThreadsQuery();

  // Data Fetching
  const fetchThreadData = useCallback(
    async (reset = false, filters?: FiltersPayload) => {
      const response = await fetchThreadsData({
        channelType: 'C',
        nextPageToken: reset ? undefined : nextPageTokenRef.current,
        ...(filters ? { filters } : {}),
      });

      if (response?.data) {
        setThreads((prev) => {
          const combined = reset ? response.data : [...prev, ...response.data];
          return uniqBy(combined, 'id');
        });
        setHasNextPage(true);
        nextPageTokenRef.current = response?.nextPage;
        return;
      }
      setHasNextPage(false);
    },
    []
  );

  // Handlers
  const handleGoBack = useCallback(() => {
    if (navigation.canGoBack()) navigation.goBack();
    dispatch(updateCurrentChannel(''));
    dispatch(
      updateSelectedPrincipal({
        ...selectedPrincipalAccount,
        inviteId: '',
        principalWorkspaceId: '',
        spaceName: '',
      })
    );
    return true;
  }, []);

  const handleCustomerPress = useCallback(
    (item: AllContactsData, index: number) => {
      const isSameItem = currentSelectedIndex === index;

      dispatch(
        updatedBuyerSelectedIds({
          id: item.id,
          isSingleSelection: true,
        })
      );
      dispatch(updateCurrentChannel(item.id));
      dispatch(
        updateSelectedPrincipal({
          ...selectedPrincipalAccount,
          inviteId: item.customerDetails.customerId,
          principalWorkspaceId: workspaceId,
          spaceName: item.customerDetails.companyName,
        })
      );

      setCurrentSelectedIndex(isSameItem ? null : index);
    },
    [currentSelectedIndex, selectedPrincipalAccount]
  );

  const onEndReached = useCallback(() => {
    if (!nextPageTokenRef.current || !hasNextPage) return;
    if (searchKey) return;

    if (hasAppliedFilters(MobileSiftScreen.CUSTOMER_THREADS, appliedFilters)) {
      const filters = buildCustomerThreadFilter(appliedFilters || {});
      fetchThreadData(false, filters);
    } else {
      fetchThreadData(false);
    }
  }, [hasNextPage, searchKey, appliedFilters]);

  // Effects
  useEffect(() => {
    fetchThreadFilters({
      workspaceId,
      body: { filter: { channelType: 'C', status: {} } },
      params: { sellerWorkspaceId: workspaceId },
    });
  }, []);

  useEffect(() => {
    const filters = buildCustomerThreadFilter(appliedFilters || {});
    nextPageTokenRef.current = undefined;
    fetchThreadData(true, filters);
  }, [appliedFilters]);

  useEffect(() => {
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);

    if (searchKey && searchKey.length > 2) {
      searchTimeoutRef.current = setTimeout(() => {
        fetchSearchThreads({
          searchKey,
          sellerWorkspaceId: workspaceId,
        });
      }, 500);
    } else if (!searchKey) {
      nextPageTokenRef.current = undefined;
      fetchThreadData(true);
    }

    return () => {
      if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    };
  }, [searchKey]);

  useEffect(() => {
    if (
      searchKey &&
      searchKey.length > 2 &&
      searchResponse.data?.customerThreads
    ) {
      const searchResults = searchResponse.data.customerThreads.map(
        (thread) => ({
          id: thread.id,
          phone: thread.phone || '',
          customerDetails: {
            name: thread.name || '',
            companyName: thread.companyName || '',
            isActive: true,
            customerId: thread.customer?.id || '',
          },
        })
      );
      setConvertedThreads(searchResults);
    } else {
      const defaultThreads = threads.map((thread) => ({
        id: thread.id,
        phone: '',
        customerDetails: {
          name: thread.name || '',
          companyName: thread.name || '',
          isActive: Boolean(thread.customer?.isActive),
          customerId: thread.customer?.id || '',
        },
      }));
      setConvertedThreads(defaultThreads);
    }
  }, [searchResponse.data, searchKey, threads]);

  // Cleanup
  useEffect(() => {
    return () => {
      dispatch(
        updateMobileFiltersByScreen({
          screen: MobileSiftScreen.CUSTOMER_THREADS,
          loading: true,
          filter: {},
        })
      );
      dispatch(
        clearMobileAppliedFiltersByScreen({
          screen: MobileSiftScreen.CUSTOMER_THREADS,
        })
      );
      dispatch(updatedBuyerSelectedIds(null));
      setCurrentSelectedIndex(null);
      nextPageTokenRef.current = undefined;
    };
  }, []);

  // Back handler
  useEffect(() => {
    const onBackPress = () => handleGoBack();
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress
    );

    return () => backHandler.remove();
  }, []);

  return {
    convertedThreads,
    isLoadingThreads,
    isSearchLoading: searchResponse.isLoading,
    threads,
    handleGoBack,
    handleCustomerPress,
    onEndReached,
    hasNextPage,
    searchKey,
  };
};
