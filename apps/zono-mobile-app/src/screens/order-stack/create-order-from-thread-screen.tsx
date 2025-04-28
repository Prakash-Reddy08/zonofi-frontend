import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, FlatList, View } from 'react-native';
import { FiltersPayload, useGetThreadsListFromApi } from '@zonofi/chats-common';
import {
  AllContactsData,
  BooleanFilterKeys,
  MobileSiftScreen,
  ThreadListChannel,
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
import {
  AnimatedSearchBar,
  CampaignCustomerLoader,
  CustomerItemView,
  EmptyStateView,
  OrderStackNavProps,
  SVGS,
  ScreenWrapper,
  SmartFilter,
  SmartFilterRef,
  Strings,
  TopHeader,
  buildCustomerThreadFilter,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { useFocusEffect } from '@react-navigation/native';
import { ActivityIndicator } from 'react-native-paper';
import { isEmpty } from 'lodash';

export const CreateOrderFromThreadScreen: React.FC<
  OrderStackNavProps<'CreateOrderFromThreadScreen'>
> = ({ navigation, route }) => {
  const flatListRef = useRef<FlatList>(null);
  const filterRef = useRef<SmartFilterRef>(null);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [currentSelectedIndex, setCurrentSelectedIndex] = useState<
    number | null
  >(null);

  const { fetchThreadsData, isLoadingThreads } = useGetThreadsListFromApi();
  const nextPageTokenRef = useRef<string | undefined>();

  const [fetchThreadFilters] = useGetThreadFiltersMutation();
  const [fetchSearchThreads, searchResponse] = useLazySearchThreadsQuery();

  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CUSTOMER_THREADS)
  );

  const searchKey = useAppSelector(getSearchKey);
  const [convertedThreads, setConvertedThreads] = useState<AllContactsData[]>(
    []
  );
  const [threads, setThreads] = useState<ThreadListChannel[] | undefined>([]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(updatedBuyerSelectedIds(null));
        setCurrentSelectedIndex(null);
      };
    }, [])
  );

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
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
  };

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => handleGoBack();
      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => {
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
      };
    }, [])
  );

  const fetchData = (appliedFilters?: FiltersPayload) => {
    fetchThreadsData({
      channelType: 'C',
      nextPageToken: nextPageTokenRef.current,
      ...(appliedFilters ? { filters: appliedFilters } : {}),
    }).then((response) => {
      setThreads((prev) => [...prev, ...response?.data]);
      nextPageTokenRef.current = response?.nextPage;
    });
  };

  useEffect(() => {
    const filters = buildCustomerThreadFilter(appliedFilters || {});
    //reset before filter
    nextPageTokenRef.current = undefined;
    fetchData(filters);
  }, [appliedFilters]);

  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    if (searchKey && searchKey.length > 2) {
      searchTimeoutRef.current = setTimeout(() => {
        fetchSearchThreads({
          searchKey,
          sellerWorkspaceId: workspaceId,
        });
      }, 500);
    } else if (!searchKey) {
      //reset after search clear
      nextPageTokenRef.current = undefined;
      fetchData();
    }

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchKey]);

  useEffect(() => {
    dispatch(
      updateMobileFiltersByScreen({
        screen: MobileSiftScreen.CUSTOMER_THREADS,
        loading: true,
        filter: {},
      })
    );
    fetchThreadFilters({
      workspaceId,
      body: {
        filter: { channelType: 'C', status: {} },
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, []);

  useEffect(() => {
    if (
      searchResponse.data?.customerThreads &&
      searchKey &&
      searchKey.length > 2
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
    } else if (threads && threads?.length > 0) {
      const newConvertedThreads = threads?.map((thread) => ({
        id: thread.id,
        phone: '',
        customerDetails: {
          name: thread?.name || '',
          companyName: thread?.name || '',
          isActive: Boolean(thread?.customer?.isActive),
          customerId: thread?.customer?.id || '',
        },
      }));
      setConvertedThreads(newConvertedThreads);
    }
  }, [searchResponse.data, searchKey, threads]);

  const handleCustomerPress = useCallback(
    (item: AllContactsData, index: number) => {
      const isSameItem = currentSelectedIndex === index;
      dispatch(
        updatedBuyerSelectedIds({
          id: item?.id,
          isSingleSelection: true,
        })
      );
      dispatch(updateCurrentChannel(item?.id));
      dispatch(
        updateSelectedPrincipal({
          ...selectedPrincipalAccount,
          inviteId: item?.customerDetails?.customerId,
          principalWorkspaceId: workspaceId,
          spaceName: item?.customerDetails?.companyName,
        })
      );

      if (!isSameItem && flatListRef.current) {
        flatListRef.current.scrollToIndex({
          index,
          animated: true,
          viewPosition: 0.45,
        });
      }
      setCurrentSelectedIndex(isSameItem ? null : index);
    },
    [currentSelectedIndex]
  );

  const onEndReached = () => {
    if (nextPageTokenRef.current) {
      fetchData();
    }
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
    >
      <TopHeader
        headerText={Strings.CREATE_ORDER}
        onCrossPress={handleGoBack}
        subHeaderText={Strings.SELECT_CUSTOMER_TO_CREATE}
        truncateText={false}
      />

      <View style={[globalStyles.m16, globalStyles.flex1]}>
        <AnimatedSearchBar
          placeholder={Strings.SEARCH_CUSTOMER}
          showSearchIcon
          iconColor={colors['lightTheme'].dimGray}
          placeholderTextColor={colors['lightTheme'].dimGray}
          placeHolderStyle={[
            globalStyles.ttHovesRegular16,
            globalStyles.height40,
            globalStyles.pV0,
          ]}
          ICON_SIZE={17}
          autoFocus={false}
          searchParentViewStyle={{
            ...globalStyles.pH16,
            ...globalStyles.pT16,
            ...globalStyles.pB12,
            ...globalStyles.borderRdTop12,
            backgroundColor: colors['lightTheme'].white,
          }}
          hideVerticalSpace
          hideCancel
          showFilter
          onShowFilterPress={() => filterRef?.current?.openFilterModal()}
        />
        {(isLoadingThreads && isEmpty(threads)) || searchResponse.isLoading ? (
          <CampaignCustomerLoader length={10} />
        ) : (
          <View>
            <FlatList
              ref={flatListRef}
              data={convertedThreads}
              keyExtractor={(item) => item?.id?.toString()}
              renderItem={({ item, index }) => (
                <CustomerItemView
                  key={index}
                  item={item}
                  index={index}
                  datalength={convertedThreads?.length}
                  onCustomerPress={(item) => {
                    handleCustomerPress(item, index);
                  }}
                  showSelection
                  labelStyles={globalStyles.ttHovesMedium12}
                  selectionMode="single"
                />
              )}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                isLoadingThreads ? (
                  <ActivityIndicator
                    size={'small'}
                    color={colors['lightTheme'].secondaryBlack}
                    style={[globalStyles.mT10]}
                  />
                ) : null
              }
              contentContainerStyle={[
                globalStyles.pB100,
                globalStyles.borderRdBottom12,
              ]}
              ListEmptyComponent={() => (
                <EmptyStateView
                  icon={<SVGS.NoProduct />}
                  headerText={Strings.NO_CUSTOMERS_FOUND}
                />
              )}
              onEndReachedThreshold={0.2}
              onEndReached={onEndReached}
              keyboardShouldPersistTaps="handled"
              onScrollToIndexFailed={({ index, averageItemLength }) => {
                flatListRef.current?.scrollToOffset({
                  offset: index * averageItemLength,
                  animated: true,
                });
                setTimeout(() => {
                  flatListRef.current?.scrollToIndex({ index, animated: true });
                }, 100);
              }}
            />
          </View>
        )}
      </View>
      <SmartFilter
        ref={filterRef}
        screen={MobileSiftScreen.CUSTOMER_THREADS}
        booleanFilterFields={[BooleanFilterKeys.UnreadMessages]}
      />
    </ScreenWrapper>
  );
};
