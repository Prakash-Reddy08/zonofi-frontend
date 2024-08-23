import React, { FC, useEffect, useState } from 'react';
import { View, Animated as RNAnimated } from 'react-native';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  GradientButton,
  PaymentInvoiceView,
  ProductsView,
  Strings,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  Text,
} from '@zonofi/zono-app';
import {
  dispatch,
  getAllSelectedItems,
  getCurrentChannel,
  updateAllSelectedItem,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import { isEmpty } from 'lodash';
import { SellerActionStackNavProps } from 'apps/zono-mobile-app/src/navigation';

export const ListScreen: FC<SellerActionStackNavProps<'ListScreen'>> = ({
  navigation,
  route,
}) => {
  const forceRender = new RNAnimated.Value(0);
  const [totalItems, setTotalItems] = useState<number>(0);
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};
  const allSelectedItems = useAppSelector(getAllSelectedItems);
  const { screenName, type } = route.params;

  useEffect(() => {
    if (screenName === ZONOAPPROUTES.CONVERSATION_SCREEN) {
      dispatch(updateAllSelectedItem({}));
    }
  }, [screenName]);

  const handleContinuePress = () => {
    navigation.navigate(ZONOAPPROUTES.PREVIEW_SCREEN, {
      data: allSelectedItems,
      channel: channel,
      type,
    });
  };

  const handleSearchModalPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.LIST_SEARCH_SCREEN, {
      type,
      isHideAddToCartOrOrder: true,
    });
  };

  const renderView = () => {
    if (type === Strings.INVOICE) {
      return (
        <PaymentInvoiceView
          screen="invoice"
          onTotalInvoicesUpdate={setTotalItems}
          requiredThirdSection={<></>}
          shimmerHeight={ACTUAL_HEIGHT * 0.2}
        />
      );
    }
    return (
      <ProductsView
        screen="product"
        navigation={navigation}
        route={route}
        headerTransparentOnScroll={forceRender}
        paddingbottom={globalStyles.pB80.paddingBottom}
        shimmerHeight={ACTUAL_HEIGHT * 0.2}
        onTotalProductUpdate={setTotalItems}
      />
    );
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={
          type === Strings.INVOICE ? Strings.SEND_INVOICE : Strings.SEND_PRICE
        }
        onGoBack={navigation.canGoBack() && navigation.goBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
        showActions
        onSearchClick={handleSearchModalPress}
      />
      <Divider style={[globalStyles.divider]} />
      <View
        style={[
          globalStyles.pV13,
          {
            backgroundColor: colors['lightTheme'].white,
          },
          globalStyles.mB10,
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.pH16,
            {
              color: colors['lightTheme'].black,
            },
          ]}
        >
          {`${allSelectedItems.length}/${totalItems} ${
            type === Strings.INVOICE
              ? Strings.INVOICE_SELECTED
              : Strings.PRODUCT_SELECTED
          }`}
        </Text>
      </View>
      {renderView()}
      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom10,
          globalStyles.posLeft10,
          globalStyles.posRight10,
        ]}
      >
        <GradientButton
          onPress={handleContinuePress}
          text={Strings.CONTINUE}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={isEmpty(allSelectedItems)}
        />
      </View>
    </View>
  );
};
