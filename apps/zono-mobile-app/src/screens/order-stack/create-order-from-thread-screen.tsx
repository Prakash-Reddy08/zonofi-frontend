import { useCallback, useMemo } from 'react';
import { FlatList, TextInput, View } from 'react-native';
import { ChannelCustomType } from '@zonofi/chats-common';
import {
  AllContactsData,
  MobileSiftScreen,
  dispatch,
  updatedBuyerSelectedIds,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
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
      },
    }));
  }, [threads]);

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

      <View style={[globalStyles.m16]}>
        {isLoadingThreads && threadLength === 0 ? (
          <CampaignCustomerLoader
            length={10}
            containerStyle={{ ...globalStyles.borderRdTop12 }}
          />
        ) : (
          <View>
            <View style={[globalStyles.flexRow]}>
              <TextInput
                style={{
                  flex: 1,
                  fontSize: 16,
                  paddingVertical: 0,
                  height: 36,
                  width: ACTUAL_WIDTH * 0.6,
                }}
                placeholder={'Search...'}
                onChangeText={() => {}}
                value={''}
                placeholderTextColor="#999"
              />
            </View>
            <FlatList
              data={convertedThreads}
              keyExtractor={(item) => item?.id?.toString()}
              renderItem={({ item, index }) => (
                <CustomerItemView
                  item={item}
                  index={index}
                  datalength={convertedThreads?.length}
                  onCustomerPress={(id: string) =>
                    dispatch(updatedBuyerSelectedIds(id))
                  }
                  showSelection
                  labelStyles={globalStyles.ttHovesMedium12}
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
            />
          </View>
        )}
      </View>
    </ScreenWrapper>
  );
};
