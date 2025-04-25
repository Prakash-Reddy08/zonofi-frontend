import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, FlatList, View } from 'react-native';
import { ChannelCustomType } from '@zonofi/chats-common';
import {
  AllContactsData,
  BooleanFilterKeys,
  MobileSiftScreen,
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
  colors,
  globalStyles,
  useGetThreadsList,
} from '@zonofi/zono-app';
import { useFocusEffect } from '@react-navigation/native';
import { ActivityIndicator } from 'react-native-paper';

export const CreateOrderFromThreadScreen: React.FC<
  OrderStackNavProps<'CreateOrderFromThreadScreen'>
> = ({ navigation, route }) => {
  const flatListRef = useRef<FlatList>(null);
  const filterRef = useRef<SmartFilterRef>(null);

  const [currentSelectedIndex, setCurrentSelectedIndex] = useState<
    number | null
  >(null);
  const { fetchThreadsList, isLoadingThreads, threads, isFilterApplied } =
    useGetThreadsList({
      screen: MobileSiftScreen.CUSTOMER_THREADS,
    });
  const [fetchThreadFilters] = useGetThreadFiltersMutation();
  const [fetchSearchThreads, searchResponse] = useLazySearchThreadsQuery();

  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CUSTOMER_THREADS)
  );
  const searchKey = useAppSelector(getSearchKey);

  const threadLength = useMemo(() => {
    return threads.length;
  }, [threads.length]);

  const fetchData = () => {
    fetchThreadsList({
      type: ChannelCustomType.CustomerThread,
      refresh: false,
    });
  };

  useFocusEffect(
    useCallback(() => {
      if (threadLength === 0) {
        fetchData();
      }
    }, [threadLength])
  );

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

  // useEffect(() => {
  //   fetchData();
  // }, [isFilterApplied, appliedFilters]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(updatedBuyerSelectedIds(null));
        setCurrentSelectedIndex(null);
      };
    }, [])
  );

  useEffect(() => {
    if (searchKey && searchKey?.length > 2) {
      fetchSearchThreads({
        searchKey,
        sellerWorkspaceId: workspaceId,
      });
    }
  }, [searchKey]);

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

  const onEndReached = () => {
    if (threadLength !== 0) {
      fetchData();
    }
  };

  const convertedThreads: AllContactsData[] = useMemo(() => {
    return threads.map((thread) => ({
      id: thread.id,
      phone: '',
      customerDetails: {
        name: thread.channelName || '',
        companyName: thread.channelName || '',
        telephone: '',
        customerCode: thread.customerCode || '',
        email: '',
        status: '',
        isActive: !thread.isLockedCustomer,
        customerId: thread.customerId || '',
      },
    }));
  }, [threads]);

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
        {isLoadingThreads && threadLength === 0 ? (
          <CampaignCustomerLoader
            length={10}
            containerStyle={{ ...globalStyles.borderRdTop12 }}
          />
        ) : (
          <View>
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
                backgroundColor: colors['lightTheme'].white,
                paddingHorizontal: 16,
                paddingTop: 16,
                paddingBottom: 12,
                borderTopLeftRadius: 12,
                borderTopRightRadius: 12,
              }}
              hideVerticalSpace
              hideCancel
              showFilter
              onShowFilterPress={() => filterRef?.current?.openFilterModal()}
            />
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
              contentContainerStyle={[globalStyles.pB100]}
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
