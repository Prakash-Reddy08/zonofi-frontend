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
  getSelectedPrincipalAccount,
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

  const AboveTabBarComponent = () => {
    return (
      <View style={[globalStyles.flexRowAlCenter, globalStyles.pV12]}>
        <TouchableOpacity
          onPress={() => {
            navigation.canGoBack() && navigation.goBack();
          }}
          style={[globalStyles.mH4, globalStyles.pB4]}
        >
          <Icon
            name="left"
            type="antdesign"
            size={25}
            color={colors['lightTheme'].iconThree}
          />
        </TouchableOpacity>
        <Text
          style={[
            globalStyles.poppinSemiBold18,
            { color: colors['lightTheme'].textFive },
          ]}
        >
          {Strings.PRODUCT_DETAILS}
        </Text>
      </View>
    );
  };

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
          tabContainerStyle: [globalStyles.mV10],
          tabViewTextColor:
            colors['lightTheme'].productsScreenTabHeaderColors.tabViewTextColor,
          showBack: false,
          aboveTabBarComponent: AboveTabBarComponent,
        }}
        tabBarBackgroundColor={colors['lightTheme'].transparent}
        headerTransparentOnScroll={headerTransparentOnScroll}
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
