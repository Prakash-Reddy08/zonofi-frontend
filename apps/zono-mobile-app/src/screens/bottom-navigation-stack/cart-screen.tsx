import React, { useMemo } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { ActivityIndicator, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  CheckoutModal,
  CongratulationsCartModal,
  EmailOrderView,
  ImportSourceEnum,
  ManualOrderView,
  OrderDetailsCheckoutModal,
  ScrollCarousel,
  SectionSliderAll,
  UploadOrderView,
  ZONOAPPROUTES,
  colors,
  getSliderSelectedWidth,
  globalStyles,
} from '@zonofi/zono-app';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

const SAFE_MARGINS = 24;
const WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;
export const CartScreen: React.FC<
  BottomNavigationStackNavProps<'CartScreen'>
> = ({ navigation }) => {
  const x = useSharedValue(0);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetch, response] = useLazyListCartQuery();
  const [selectedTab, setSelectedTab] = React.useState(0);
  const [isVisible, setIsVisible] = React.useState(false);
  const orderDetailsCheckouModalRef = React.useRef<BottomSheetModal>(null);
  const congratulationsCartModalRef = React.useRef<BottomSheetModal>(null);
  const showOrderDetailsCheckOutModal = () => {
    orderDetailsCheckouModalRef?.current?.present();
  };
  const hideOrderDetailsCheckOutModal = () => {
    orderDetailsCheckouModalRef?.current?.dismiss();
  };
  const showCongratulationsCartModal = () => {
    congratulationsCartModalRef?.current?.present();
  };
  const hideCongratulationsCartModal = () => {
    congratulationsCartModalRef?.current?.dismiss();
  };
  const sliderRef = React.useRef(null);
  const texts = ['Manual Order', 'Upload Order', 'Email Order'];
  const measurements = getSliderSelectedWidth(SAFE_MARGINS, texts.length);
  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollTo({
      x: ACTUAL_WIDTH * index,
      y: 0,
      animated: true,
    });
    setSelectedTab(index);
  };
  const getCartList = () => {
    const customerId = selectedPrincipal?.inviteId;
    if (
      !_.isNil(customerId) &&
      !_.isNil(selectedPrincipal?.principalWorkspaceId)
    ) {
      fetch({
        workspaceId: selectedPrincipal?.principalWorkspaceId,
        body: {
          customerId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  };

  React.useEffect(() => {
    getCartList();
    showOrderDetailsCheckOutModal();
  }, [selectedPrincipal]);

  const onNavigationToPoDetails = (id: string) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.PO_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const cartData = response.currentData?.files;

  // const manualOrders = useMemo(() => {
  //   if (!_.isNil(cartData) && !_.isEmpty(cartData)) {
  //     const manualData = cartData?.filter(
  //       (x) => x.importSource === ImportSourceEnum.MANUAL
  //     );
  //     manualData[0]?.lines?.reverse();
  //     return manualData;
  //   }
  // }, [cartData]);

  const uploadOrders = useMemo(() => {
    if (!_.isNil(cartData) && !_.isEmpty(cartData)) {
      const uploadData = cartData?.filter(
        (x) => x.importSource === ImportSourceEnum.UPLOAD
      );
      return uploadData?.sort((a, b) => {
        return b.uploadedDate.localeCompare(a.uploadedDate);
      });
    }
  }, [cartData]);

  // const emailOrders = useMemo(() => {
  //   if (!_.isNil(cartData) && !_.isEmpty(cartData)) {
  //     const emailData = cartData?.filter(
  //       (x) => x.importSource === ImportSourceEnum.EMAIL
  //     );
  //     return emailData?.sort((a, b) => {
  //       return b.uploadedDate.localeCompare(a.uploadedDate);
  //     });
  //   }
  // }, [cartData]);

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        globalStyles.alignItemsCenter,
        {
          backgroundColor: colors['lightTheme'].tertiary,
        },
      ]}
    >
      <SectionSliderAll
        sharedValue={x}
        sideEffects={onNextClick}
        height={32}
        safeMargins={SAFE_MARGINS}
        texts={texts}
        slideTextColor={colors['lightTheme'].grey}
        sliderTextColor={colors['lightTheme'].textTertiary}
        slideBackgroundColor={colors['lightTheme'].secondary}
        sliderBackgroundColor={colors['lightTheme'].crayolaBlue}
        selectedTab={selectedTab}
        containerStyle={[globalStyles.mV12]}
      />

      {response.isFetching ? (
        <ActivityIndicator />
      ) : (
        <ScrollCarousel
          ref={sliderRef}
          onScroll={(index) => {
            const selectedWidth = measurements.selectedWidth * index;
            x.value = withSpring(selectedWidth);
            setSelectedTab(index);
          }}
        >
          <View style={{ width: ACTUAL_WIDTH }}>
            <ManualOrderView />
          </View>
          <View style={{ width: ACTUAL_WIDTH }}>
            <UploadOrderView
              uploadOrders={uploadOrders}
              onPressNavigation={onNavigationToPoDetails}
            />
          </View>
          <View style={{ width: ACTUAL_WIDTH }}>
            <EmailOrderView />
          </View>
        </ScrollCarousel>
      )}
      <CheckoutModal
        header="Confirmation!"
        isVisible={isVisible}
        subTexts={[
          {
            highlight: true,
            text: '2 upload orders',
          },
          {
            highlight: false,
            text: 'with 24 product will check out.',
          },
        ]}
        variant="success"
        cancelButtonOnPress={() => {
          setIsVisible(false);
        }}
        primaryButtonOnPress={() => {
          setIsVisible(false);
        }}
      />
      <CongratulationsCartModal
        ordersCount={12}
        ref={congratulationsCartModalRef}
      />
      <OrderDetailsCheckoutModal
        ref={orderDetailsCheckouModalRef}
        onPress={() => {
          setIsVisible(true);
        }}
      />
    </SafeAreaView>
  );
};
