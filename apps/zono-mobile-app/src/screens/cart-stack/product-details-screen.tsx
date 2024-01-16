import React, { useEffect } from 'react';
import { QuickLinksStackNavProps } from '../../navigation';
import { View } from 'react-native';
import {
  colors,
  globalStyles,
  ProductDetailsTab,
  ProductOtherDetailsTab,
  AddToCart,
  Toast,
  AddToCartVariant,
  Route,
  TabView,
  ZONOAPPROUTES,
  SceneMap,
  Strings,
} from '@zonofi/zono-app';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';

export const ProductDetailsScreen: React.FC<
  QuickLinksStackNavProps<'ProductDetailsScreen'>
> = ({ route }) => {
  const pvId = route?.params?.id;

  const [fetch, response] = useGetProductsListMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  useEffect(() => {
    fetch({
      workspaceId: selectedPrincipal.principalWorkspaceId,
      body: {
        includeFacets: true,
        includeDivisions: true,
        includeCfas: true,
        productVariantId: pvId,
      },
      params: {
        pageNo: 1,
        pageSize: 1,
        customerId: selectedPrincipal?.inviteId,
      },
    });
  }, [selectedPrincipal]);

  const product = response?.data?.products[0]?.productVariants[0];

  const sceneList: Route[] = [
    { key: 'first', title: Strings.DETAILS },
    { key: 'second', title: Strings.OTHER_DETAILS },
  ];

  const FirstRoute = () => <ProductDetailsTab productDetails={product} />;

  const SecondRoute = () => <ProductOtherDetailsTab productDetails={product} />;

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  return (
    <React.Fragment>
      <TabView
        currScreenName={ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN}
        SceneList={sceneList}
        renderScene={renderScene}
        tabBarConfig={{
          height: 32,
          safeMargins: 24,
          tabsTextColor:
            colors['lightTheme'].productsScreenTabHeaderColors.tabsTextColor,
          tabSliderTextColor:
            colors['lightTheme'].productsScreenTabHeaderColors
              .tabSliderTextColor,
          tabViewBackgroundColor:
            colors['lightTheme'].productsScreenTabHeaderColors
              .tabViewBackgroundColor,
          tabSliderBackgroundColor:
            colors['lightTheme'].productsScreenTabHeaderColors
              .tabSliderBackgroundColor,
          tabContainerStyle: [globalStyles.mV12],
          tabViewTextColor:
            colors['lightTheme'].productsScreenTabHeaderColors.tabViewTextColor,
          showBack: false,
        }}
        tabBarBackgroundColor={colors['lightTheme'].transparent}
      />
      <View
        style={[
          globalStyles.p12,
          globalStyles.mT10,
          globalStyles.alignSelfStretch,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <AddToCart selectedOrder={product} variant={AddToCartVariant.DETAILS} />
      </View>
      <Toast />
    </React.Fragment>
  );
};
