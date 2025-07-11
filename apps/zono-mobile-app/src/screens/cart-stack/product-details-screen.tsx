import React, { useEffect } from 'react';
import { QuickLinksStackNavProps, ScreenWrapper } from '@zonofi/zono-app';
import { View, Animated as RNAnimated } from 'react-native';
import {
  colors,
  globalStyles,
  ProductDetailsTab,
  ProductOtherDetailsTab,
  AddToCart,
  AddToCartVariant,
  Route,
  TabView,
  ZONOAPPROUTES,
  SceneMap,
  Strings,
  InviteUserType,
} from '@zonofi/zono-app';
import {
  getIsDistributorFlow,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  ProductVariants,
  useAppSelector,
  useGetLoggedInUserType,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';

export const ProductDetailsScreen: React.FC<
  QuickLinksStackNavProps<'ProductDetailsScreen'>
> = ({ route }) => {
  const pvId = route?.params?.id;

  const [fetch, productsResponse] = useGetProductsListMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const isDistributor = useGetLoggedInUserType() === InviteUserType.DISTRIBUTOR;
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);
  const headerTransparentOnScroll = new RNAnimated.Value(0);
  const loggedInUserType = useGetLoggedInUserType();
  useEffect(() => {
    fetch({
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
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
      },
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    });
  }, [selectedPrincipal, workspaceId]);

  let product: ProductVariants = productsResponse?.data?.products?.[0]
    ?.productVariants?.[0] as ProductVariants;
  const cfaId =
    (loggedInUserType === 'cfa' ? product?.cfas?.[0]?.cfaId : '') || undefined;
  product = {
    ...product,
    isLocked: cfaId ? !product?.isActiveForOrderCfaIds?.includes(cfaId) : false,
  };

  const isShowAddToCart =
    isDistributor || (isDistributorFlow && !product?.isLocked);

  const sceneList: Route[] = [
    { key: 'first', title: Strings.DETAILS },
    { key: 'second', title: Strings.OTHER_DETAILS },
  ];

  const FirstRoute = (props) => (
    <ProductDetailsTab
      productDetails={product}
      absoluteHeaderHeight={props?.absoluteHeaderHeight}
      headerTransparentOnScroll={headerTransparentOnScroll}
    />
  );

  const SecondRoute = (props) => (
    <ProductOtherDetailsTab
      productDetails={product}
      absoluteHeaderHeight={props?.absoluteHeaderHeight}
      headerTransparentOnScroll={headerTransparentOnScroll}
    />
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  return (
    <ScreenWrapper>
      <TabView
        currScreenName={ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN}
        SceneList={sceneList}
        renderScene={renderScene}
        tabBarConfig={{
          height: 32,
          safeMargins: 24,
          tabsTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabsTextColor,
          tabSliderTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderTextColor,
          tabViewBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewBackgroundColor,
          tabSliderBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderBackgroundColor,
          tabContainerStyle: [globalStyles.mT10],
          tabViewTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewTextColor,
          showBack: false,
          showHeader: true,
        }}
        tabBarBackgroundColor={colors['lightTheme'].transparent}
        headerTransparentOnScroll={headerTransparentOnScroll}
        headerProps={{
          headerText: Strings.PRODUCT_DETAILS,
          showNavigator: true,
          subHeaderText: selectedPrincipal?.spaceName || '',
        }}
      />
      <View
        style={[
          globalStyles.p12,
          globalStyles.mT10,
          globalStyles.alignSelfStretch,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        {productsResponse?.isSuccess && isShowAddToCart && (
          <AddToCart
            selectedOrder={product}
            variant={AddToCartVariant.DETAILS}
          />
        )}
      </View>
    </ScreenWrapper>
  );
};
