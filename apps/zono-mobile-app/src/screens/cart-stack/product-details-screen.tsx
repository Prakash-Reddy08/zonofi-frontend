import React, { useEffect } from 'react';
import { QuickLinksStackNavProps } from '../../navigation';
import {
  View,
  Animated as RNAnimated,
  TouchableOpacity,
  Text,
} from 'react-native';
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
  Header,
} from '@zonofi/zono-app';
import {
  dispatch,
  getSelectedPrincipalAccount,
  hideToast,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';

export const ProductDetailsScreen: React.FC<
  QuickLinksStackNavProps<'ProductDetailsScreen'>
> = ({ route, navigation }) => {
  const pvId = route?.params?.id;

  const [fetch, response] = useGetProductsListMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const headerTransparentOnScroll = new RNAnimated.Value(0);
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
    <React.Fragment>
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
          subHeaderText: selectedPrincipal.spaceName,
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
        {response.data?.products?.length > 0 && (
          <AddToCart
            selectedOrder={product}
            variant={AddToCartVariant.DETAILS}
          />
        )}
      </View>
      <Toast onCrossPress={() => dispatch(hideToast())} />
    </React.Fragment>
  );
};
