import React from 'react';
import { BackHandler, Animated as RNAnimated } from 'react-native';
import {
  ACTUAL_WIDTH,
  CustomerCFAsDivisionSelectionModal,
  CustomerFirmAddressView,
  CustomerFirmCFAsDivisionView,
  CustomerFirmDetailsView,
  FloatingButton,
  ScreenWrapper,
  Strings,
  TabView,
  ZONOAPPROUTES,
  colors,
  useCustomerFirmDetails,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { CustomerStackNavProps } from '@zonofi/zono-app';
import {
  dispatch,
  updateSellerCustomerDetails,
} from '@zonofi/seller-rtk-store';

const SLIDER_MARGIN = 25;
const SLIDER_HEIGHT = 36;
const SAFE_MARGINS = SLIDER_MARGIN * 2;

export const CustomerFirmDetailsScreen: React.FC<
  CustomerStackNavProps<'CustomerFirmDetailsScreen'>
> = ({ navigation, route }) => {
  const headerTransparentOnScroll = new RNAnimated.Value(0);
  const customerCFAsSelectionModalRef = React.useRef<BottomSheetModal>(null);

  const initialPage = route?.params?.initialPage || 0;
  const inviteId = route?.params?.inviteId || '';

  const { firmList, isUserAllowedToEditCustomer, handleSavePress } =
    useCustomerFirmDetails(inviteId);

  const FirstRoute = () => {
    return (
      <CustomerFirmDetailsView
        onFirmSaveDetails={(firmDetails) => {
          handleSavePress(firmDetails);
        }}
      />
    );
  };

  const SecondRoute = () => {
    return (
      <CustomerFirmAddressView
        onAddressSaveDetails={(addressDetails) => {
          handleSavePress(addressDetails);
        }}
      />
    );
  };

  const ThirdRoute = () => {
    return (
      <>
        <CustomerFirmCFAsDivisionView
          onCfasDivisionSave={(cfasDivisionSave) => {
            handleSavePress(cfasDivisionSave, 'savecfa');
          }}
          onCfasDivisionRemove={(onCfasDivisionRemove) => {
            handleSavePress(onCfasDivisionRemove, 'removecfa');
          }}
        />
        <CustomerCFAsDivisionSelectionModal
          ref={customerCFAsSelectionModalRef}
          onBackdropPress={() => customerCFAsSelectionModalRef.current?.close()}
          onClose={() => customerCFAsSelectionModalRef.current?.close()}
          onPreviewButtonPress={(selectedItems) => {
            customerCFAsSelectionModalRef.current?.close();
            navigation.navigate(ZONOAPPROUTES.CUSTOMER_CFA_PREVIEW_SCREEN, {
              data: selectedItems,
            });
          }}
        />
        {isUserAllowedToEditCustomer && (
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
            onFloatingButtonPress={() => {
              customerCFAsSelectionModalRef.current?.present();
            }}
          />
        )}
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

  const handleBackAction = () => {
    dispatch(updateSellerCustomerDetails(null));
    navigation.goBack();
    return true;
  };

  React.useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackAction,
    );

    return () => {
      backHandler.remove();
    };
  }, []);

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].grey97Opacity }]}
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
          truncateText: false,
          onGoBack: handleBackAction,
        }}
        viewBackgroundColor={colors['lightTheme'].background}
        headerTransparentOnScroll={headerTransparentOnScroll}
        initialPagePosition={initialPage}
      />
    </ScreenWrapper>
  );
};
