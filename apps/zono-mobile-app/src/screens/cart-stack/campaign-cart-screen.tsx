import { FlashList } from '@shopify/flash-list/src';
import { getFormattedAmount } from '@zonofi/common';
import {
  getActiveManualPOOrderLines,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  POLineData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  CartScreenModalGroup,
  CartScreenModalGroupRefObject,
  CartStackNavProps,
  colors,
  EmptyStateView,
  globalStyles,
  ListShimmerLoader,
  mapPOLineToProductVariant,
  ProductCardType,
  ProductsInfoCard,
  Strings,
  Text,
  TopHeader,
  ViewCart,
} from '@zonofi/zono-app';
import { camelCase, startCase } from 'lodash';
import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const CampaignCartScreen: React.FC<
  CartStackNavProps<'CampaignCartScreen'>
> = ({ navigation }) => {
  // Redux data
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const manualOrderLines: POLineData[] = useAppSelector(
    getActiveManualPOOrderLines
  );

  const productList = React.useMemo(
    () => mapPOLineToProductVariant(manualOrderLines),
    [manualOrderLines]
  );

  // Ref
  const cartScreenModalGroupRef =
    React.useRef<CartScreenModalGroupRefObject>(null);
  // hooks
  const bottomInsets = useSafeAreaInsets().bottom;
  // data manipulation
  const isLoading = false;
  const totalOrderValue = manualOrderLines?.reduce(
    (totalTax, currentPO) =>
      totalTax + Number(currentPO?.linePriceWithTax ?? 0),
    0
  );

  const cartSchemeSavings = React.useMemo(
    () =>
      manualOrderLines?.reduce(
        (tempSchemeSavings, i) =>
          tempSchemeSavings +
          Number(i?.linePrice || 0) -
          Number(i?.discountedLinePrice || 0),
        0
      ) || 0,
    [manualOrderLines]
  );

  const subHeaderText = React.useMemo(
    () => selectedPrincipal?.customerName || currentChannel?.customerName,
    [currentChannel, selectedPrincipal]
  );

  // handler
  const navigateToCart = () => {};
  const handleGoBack = () => navigation.goBack();
  const handleSearch = () =>
    cartScreenModalGroupRef?.current?.showSearchModal();
  const onCheckoutPress = () => {
    cartScreenModalGroupRef?.current?.showCheckOutModal();
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.CART))}
        onGoBack={handleGoBack}
        subHeaderText={subHeaderText}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        onCartClick={navigateToCart}
        onSearchClick={handleSearch}
      />
      {isLoading ? (
        <ListShimmerLoader />
      ) : (
        <FlashList
          data={productList}
          renderItem={({ item, index }) => {
            return (
              <ProductsInfoCard
                item={item}
                key={index}
                type={ProductCardType.CART}
              />
            );
          }}
          keyExtractor={(item) => item.id?.toString()}
          onEndReachedThreshold={0.3}
          style={[{ marginBottom: 60 }]}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingBottom: 16,
          }}
          estimatedItemSize={130}
          ListEmptyComponent={() => (
            <EmptyStateView headerText={Strings.EMPTY_CART.replace('X', '')} />
          )}
          ListHeaderComponent={() => (
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                globalStyles.pT12,
                globalStyles.pB10,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >{`${productList.length
              .toString()
              .padStart(2, '0')} ${Strings.PRODUCTS.toUpperCase()}`}</Text>
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
      <ViewCart
        totalSkuCounts={productList.length || 0}
        totalOrderValue={totalOrderValue}
        schemeSavings={getFormattedAmount(cartSchemeSavings || 0)}
        onPress={onCheckoutPress}
        buttonText={Strings.CHECK_OUT}
        disabled={!productList.length}
        gradientColors={Object.values(colors['lightTheme'].shadowGreenGradient)}
        topGradientStyles={{ position: 'relative' }}
        gradientStyles={[{ bottom: 4 + bottomInsets }]}
      />
      <CartScreenModalGroup
        isFromCampaign={true}
        navigation={navigation}
        enableOrderDetailsCheckOutModal={false}
        ref={cartScreenModalGroupRef}
      />
    </View>
  );
};
