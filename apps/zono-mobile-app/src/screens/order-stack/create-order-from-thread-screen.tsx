import { useCallback, useMemo, useRef, useState } from 'react';
import { FlatList, View } from 'react-native';
import { ChannelCustomType } from '@zonofi/chats-common';
import {
  AllContactsData,
  MobileSiftScreen,
  dispatch,
  updateCustomerChannelIds,
  updatedBuyerSelectedIds,
} from '@zonofi/seller-rtk-store';
import {
  AnimatedSearchBar,
  CampaignCustomerLoader,
  CustomerItemView,
  EmptyStateView,
  OrderStackNavProps,
  SVGS,
  ScreenWrapper,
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
  const [currentSelectedIndex, setCurrentSelectedIndex] = useState<
    number | null
  >(null);
  const { fetchThreadsList, isLoadingThreads, threads } = useGetThreadsList({
    screen: MobileSiftScreen.CUSTOMER_THREADS,
  });

  const threadLength = useMemo(() => {
    return threads.length;
  }, [threads.length]);

  useFocusEffect(
    useCallback(() => {
      if (threadLength === 0) {
        fetchData();
      }
    }, [threadLength])
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(updatedBuyerSelectedIds(null));
        setCurrentSelectedIndex(null);
      };
    }, [])
  );

  const fetchData = () => {
    fetchThreadsList({
      type: ChannelCustomType.CustomerThread,
      refresh: false,
    });
  };

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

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
    (id: string, index: number) => {
      const isSameItem = currentSelectedIndex === index;
      dispatch(
        updatedBuyerSelectedIds({
          id,
          isSingleSelection: true,
        })
      );
      dispatch(
        updateCustomerChannelIds({
          id,
          customerId: String(threads.find((t) => t.id === id)?.customerId),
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
    [threads, currentSelectedIndex]
  );

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
    >
      <TopHeader
        headerText={Strings.CREATE_ORDER}
        onCrossPress={onGoBack}
        subHeaderText={'Select a customer to create'}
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
              placeholder={'Search Customer'}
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
                  onCustomerPress={(id) => {
                    handleCustomerPress(id, index);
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
    </ScreenWrapper>
  );
};
