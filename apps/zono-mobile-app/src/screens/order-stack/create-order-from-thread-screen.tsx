import { useRef } from 'react';
import { FlatList, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';

import { BooleanFilterKeys, MobileSiftScreen } from '@zonofi/seller-rtk-store';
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
  useGetThreadListForOrder,
  Text,
  getMetricValue,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';

export const CreateOrderFromThreadScreen: React.FC<
  OrderStackNavProps<'CreateOrderFromThreadScreen'>
> = () => {
  const flatListRef = useRef<FlatList>(null);
  const filterRef = useRef<SmartFilterRef>(null);

  const {
    convertedThreads,
    isLoadingThreads,
    isSearchLoading,
    handleGoBack,
    handleCustomerPress,
    onEndReached,
    searchKey,
  } = useGetThreadListForOrder();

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

      <View style={[globalStyles.mH16, globalStyles.mT16, globalStyles.flex1]}>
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
          onShowFilterPress={() => filterRef.current?.openFilterModal()}
        />

        {(isLoadingThreads && isEmpty(convertedThreads)) || isSearchLoading ? (
          <CampaignCustomerLoader length={10} />
        ) : (
          <>
            {searchKey && !isSearchLoading && (
              <View
                style={[
                  { backgroundColor: colors['lightTheme'].white },
                  globalStyles.pL16,
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    { color: colors['lightTheme'].black },
                  ]}
                >{`${getMetricValue(
                  convertedThreads?.length
                )} Result Found`}</Text>
              </View>
            )}

            <FlatList
              ref={flatListRef}
              data={convertedThreads}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item, index }) => (
                <CustomerItemView
                  key={index}
                  item={item}
                  index={index}
                  datalength={convertedThreads.length}
                  onCustomerPress={() => handleCustomerPress(item, index)}
                  showSelection
                  labelStyles={globalStyles.ttHovesMedium12}
                  selectionMode="single"
                />
              )}
              showsVerticalScrollIndicator={false}
              ListFooterComponent={
                isLoadingThreads ? (
                  <ActivityIndicator
                    size="small"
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
          </>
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
