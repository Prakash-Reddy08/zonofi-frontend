import React, { useEffect } from 'react';
import { SafeAreaView, Animated as RNAnimated } from 'react-native';
import {
  ACTUAL_WIDTH,
  CustomerCFAsDivisionSelectionModal,
  CustomerFirmAddressView,
  CustomerFirmCFAsDivisionView,
  CustomerFirmDetailsView,
  FloatingButton,
  Strings,
  TabView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  getWorkspace,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';

interface CustomerFirmDetailsScreenProps {
  navigation: any;
}
const SLIDER_MARGIN = 25;
const SLIDER_HEIGHT = 36;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
export const CustomerFirmDetailsScreen: React.FC<
  CustomerFirmDetailsScreenProps
> = ({ navigation }) => {
  const headerTransparentOnScroll = new RNAnimated.Value(0);
  const customerCFAsSelectionModalRef = React.useRef<BottomSheetModal>(null);

  const firmList = [
    { key: 'first', title: Strings.DETAILS },
    { key: 'second', title: Strings.ADDRESS },
    { key: 'third', title: Strings.CFA_DIVISION },
  ];

  const workspaceData = useAppSelector(getWorkspace);
  const workspaceId = workspaceData.id;

  const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
    useLazyGetAllLocationsQuery();

  const FirstRoute = () => {
    return <CustomerFirmDetailsView />;
  };

  const SecondRoute = () => {
    return <CustomerFirmAddressView />;
  };

  const ThirdRoute = () => {
    return (
      <>
        <CustomerFirmCFAsDivisionView />
        <FloatingButton
          iconComponent={
            <Icon
              type={'entypo'}
              name={'plus'}
              color={colors['lightTheme'].white}
              size={22}
            />
          }
          title={Strings.ADD}
          onFloaitngButtonPress={() => {
            fetchCFAsLoaction({
              workspaceId: workspaceId,
              pageNo: 1,
              pageSize: 20,
              sortDirection: 'ASC',
            }),
              customerCFAsSelectionModalRef.current?.present();
          }}
        />
      </>
    );
  };

  const renderFirm = (route: { key: any }) => {
    switch (route.key) {
      case 'first':
        return <FirstRoute />;
      case 'second':
        return <SecondRoute />;
      case 'third':
        return <ThirdRoute />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].grey97Opacity },
      ]}
    >
      <TabView
        currScreenName={ZONOAPPROUTES.CUSTOMER_FIRM_DETAILS_SCREEN}
        SceneList={firmList}
        renderScene={renderFirm}
        tabBarConfig={{
          height: SLIDER_HEIGHT,
          safeMargins: SAFE_MARGINS,
          tabContainerStyle: { marginTop: 20 },
          tabsTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabsTextColor,
          tabSliderTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderTextColor,
          tabViewBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewBackgroundColor,
          tabSliderBackgroundColor:
            colors['lightTheme'].screenTabHeaderColors.tabSliderBackgroundColor,
          tabViewTextColor:
            colors['lightTheme'].screenTabHeaderColors.tabViewTextColor,
          internalItemPaddingHorizontal: 20,
          showHeader: true,
        }}
        headerProps={{
          headerText: Strings.CUSTOMER_FIRM_DETAILS,
          showNavigator: true,
          headerTextWidth: ACTUAL_WIDTH * 0.7,
        }}
        viewBackgroundColor={colors['lightTheme'].background}
        headerTransparentOnScroll={headerTransparentOnScroll}
      />
      <CustomerCFAsDivisionSelectionModal
        ref={customerCFAsSelectionModalRef}
        data={fetchCFAsLoactionResponse.data?.cfas ?? []}
        onBackdropPress={() => customerCFAsSelectionModalRef.current?.close()}
        onClose={() => customerCFAsSelectionModalRef.current?.close()}
        showLoader={
          fetchCFAsLoactionResponse.isLoading ||
          fetchCFAsLoactionResponse.isFetching
        }
      />
    </SafeAreaView>
  );
};
