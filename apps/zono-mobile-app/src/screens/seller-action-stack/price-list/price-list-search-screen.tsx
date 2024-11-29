import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  Divider,
  TopHeader,
  colors,
  globalStyles,
  EmptyStateView,
  SVGS,
  ListShimmerLoader,
  ACTUAL_HEIGHT,
  ProductsScreenFilterModal,
  AppliedFilters,
  CategoriesComponent,
  CustomerProductList,
  Strings,
  usePriceListSearch,
  NextActionButton,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { startCase } from 'lodash';
import { SellerActionStackNavProps } from '@zonofi/zono-app';

export const PriceListSearchScreen: React.FC<
  SellerActionStackNavProps<'PriceListSearchScreen'>
> = ({ navigation }) => {
  const {
    channel,
    customerProductsList,
    productsFilterModalRef,
    config,
    pageNo,
    refreshing,
    searchKey,
    savedProductIds,
    onRefresh,
    handleEndReached,
    handlePresentModalPress,
    onItemPress,
    onButtonPress,
    addProductsToPriceListAPIResponse,
    onBackPress,
    isProductEditable,
  } = usePriceListSearch();

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.PRODUCT_CATALOGUE}
        onGoBack={onBackPress}
        subHeaderText={`Send Prices List/… /${channel?.channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
        onFilterClick={handlePresentModalPress}
      />
      <View style={[{ backgroundColor: colors['lightTheme'].white }]}>
        <AnimatedSearchBar
          placeholder={Strings.SEARCH}
          hideCancel
          showSearchIcon
          iconColor={colors['lightTheme'].secondaryBlack}
          placeholderTextColor={colors['lightTheme'].textSecondary}
          placeHolderStyle={[
            globalStyles.ttHovesMedium16,
            globalStyles.pH10,
            globalStyles.height40,
            globalStyles.pV0,
          ]}
          ICON_SIZE={16}
          autoFocus={false}
        />
      </View>
      <Divider
        style={[{ backgroundColor: colors['lightTheme'].grey50Opacity }]}
      />
      <AppliedFilters
        openFilters={() => {
          handlePresentModalPress();
        }}
      />
      {config.loading && pageNo === 1 ? (
        <ListShimmerLoader
          paddingTop={10}
          height={ACTUAL_HEIGHT * 0.1}
          width={ACTUAL_WIDTH * 0.9}
        />
      ) : (
        <>
          <CategoriesComponent />
          <FlatList
            data={customerProductsList}
            keyExtractor={(item) => item.productVariantId.toString()}
            renderItem={({ item, index }) => (
              <CustomerProductList
                item={item}
                index={index}
                onItemPress={onItemPress}
              />
            )}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps={'handled'}
            ListFooterComponent={
              config.paginatedLoading && searchKey === '' ? (
                <ActivityIndicator
                  size={'large'}
                  color={colors['lightTheme'].secondaryBlack}
                  style={[globalStyles.mT5]}
                />
              ) : null
            }
            contentContainerStyle={[{ flexGrow: 1 }, globalStyles.pB50]}
            ListEmptyComponent={() => (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                isIcon={false}
                headerText={Strings.NO_PRODUCT_FOUND}
                headerStyle={[
                  globalStyles.ttHovesMedium16,
                  {
                    color: colors['lightTheme'].black,
                  },
                ]}
                subHeaderText={
                  isProductEditable
                    ? Strings.ADD_X_PRODUCT_TO_CATAALOG.replace('X', searchKey)
                    : undefined
                }
                subHeaderStyle={{
                  maxWidth: ACTUAL_WIDTH * 0.5,
                  color: colors['lightTheme'].darkGrey,
                }}
                containerStyle={[globalStyles.alCentJcCenter]}
                isShowButton={isProductEditable}
                onButtonPress={() => {
                  navigation.navigate(ZONOAPPROUTES.ADD_PRODUCT_SCREEN, {
                    isForCurrentCustomer: true,
                  });
                }}
                buttonText={Strings.ADD_PRODUCTS.slice(0, -1)}
              />
            )}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            onEndReachedThreshold={0.2}
            onEndReached={handleEndReached}
          />
        </>
      )}
      {savedProductIds.length > 0 && (
        <NextActionButton
          leftText={`${
            savedProductIds.length > 9
              ? savedProductIds.length
              : `0${savedProductIds.length}`
          } ${startCase(Strings.SELELCTED)}`}
          rightActionText={Strings.ADD_TO_PRICE}
          onNextActionPress={onButtonPress}
          showLoader={addProductsToPriceListAPIResponse.isLoading}
        />
      )}
      <ProductsScreenFilterModal ref={productsFilterModalRef} />
    </View>
  );
};
