import React, { useEffect } from 'react';
import { QuickLinksStackNavProps } from '../../navigation';
import { View } from 'react-native';
import {
  ACTUAL_WIDTH,
  colors,
  globalStyles,
  ProductDetailsTab,
  ProductOtherDetailsTab,
  AddToCart,
  Toast,
  ScrollCarouselRef,
  AddToCartVariant,
  Route,
  TabView,
  ZONOAPPROUTES,
  SceneMap,
  Strings,
} from '@zonofi/zono-app';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSharedValue } from 'react-native-reanimated';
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
          tabsTextColor: colors['lightTheme'].textSecondary,
          tabSliderTextColor: colors['lightTheme'].white,
          tabViewBackgroundColor: colors['lightTheme'].white,
          tabSliderBackgroundColor: colors['lightTheme'].crayolaBlue,
          tabContainerStyle: [globalStyles.mV12],
          tabViewTextColor: colors['lightTheme'].textSecondary,
          showBack: false,
        }}
        tabBarBackgroundColor={colors['lightTheme'].transparent}
      />
      <View
        style={[
          globalStyles.width100,
          globalStyles.p12,
          globalStyles.topBorderR8,
          globalStyles.posAbsolute,
          globalStyles.posBottom0,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <AddToCart selectedOrder={product} variant={AddToCartVariant.DETAILS} />
      </View>
      <Toast />
    </React.Fragment>
  );
};
