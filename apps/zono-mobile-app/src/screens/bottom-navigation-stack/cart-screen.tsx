import React, { useMemo } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import {
  ActivityIndicator,
  Button,
  Modal,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import LottieView from 'lottie-react-native';
import { Text } from 'react-native';
import {
  ACTUAL_WIDTH,
  BlurBackground,
  CheckoutModal,
  ImportSourceEnum,
  LOTTIE,
  OrderDetailsAccordion,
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
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { BlurView } from '@react-native-community/blur';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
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
  const [bottomModalvIEW, setBottomModalvIEW] = React.useState(true);
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
  const activeOffsetX = [-999, 999];
  const activeOffsetY = [-20, 20];
  const {
    animatedHandleHeight,
    animatedSnapPoints,
    animatedContentHeight,
    handleContentLayout,
  } = useBottomSheetDynamicSnapPoints(snapPoints);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const handleCloseModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.dismiss();
  }, []);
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
  //   const manualData = cartData.filter(
  //     (x) => x.importSource === ImportSourceEnum.MANUAL
  //   );
  //   manualData[0]?.lines?.reverse();
  //   return manualData;
  // }, [cartData]);

  const uploadOrders = useMemo(() => {
    const uploadData = cartData?.filter(
      (x) => x.importSource === ImportSourceEnum.UPLOAD
    );
    return uploadData?.sort((a, b) => {
      return b.uploadedDate.localeCompare(a.uploadedDate);
    });
  }, [cartData]);
  // const emailOrders = useMemo(() => {
  //   const emailData = cartData.filter(
  //     (x) => x.importSource === ImportSourceEnum.EMAIL
  //   );
  //   return emailData.sort((a, b) => {
  //     return b.uploadedDate.localeCompare(a.uploadedDate);
  //   });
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
      <View style={[globalStyles.flexRow]}>
        <Button title="open" onPress={handlePresentModalPress} />
        <Button title="close" onPress={handleCloseModalPress} />
      </View>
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
            {/* <View style={{ flex: 1, backgroundColor: 'red' }}>
            <Text>TEERRRR</Text>
          </View> */}
            <ScrollView contentContainerStyle={[globalStyles.mH12]}>
              <View
                style={[
                  globalStyles.borderRd8,
                  globalStyles.p12,
                  { backgroundColor: colors['lightTheme'].secondary },
                ]}
              >
                <Text
                  style={[
                    globalStyles.poppinBold16,
                    { color: colors['lightTheme'].textPrimary },
                  ]}
                >
                  Manual Order
                </Text>
              </View>
            </ScrollView>
          </View>
          <View style={{ width: ACTUAL_WIDTH }}>
            <UploadOrderView
              uploadOrders={uploadOrders}
              onPressNavigation={onNavigationToPoDetails}
            />
          </View>
          <View style={{ width: ACTUAL_WIDTH }}>
            <View style={{ flex: 1, backgroundColor: 'green' }}>
              <Text>MEERRRR</Text>
            </View>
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
          setBottomModalvIEW(false);
          setIsVisible(false);
        }}
      />
      <BottomSheetModal
        ref={bottomSheetModalRef}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
        onChange={(index) => {
          console.log(index);
        }}
      >
        <BottomSheetView onLayout={handleContentLayout}>
          {bottomModalvIEW ? (
            <OrderDetailsAccordion
              legderData={{
                grossOrderValue: 100000,
                netOrderValue: 150000,
                schemeSavings: 50000,
                tax: 2500,
                totalOrderValue: 150000,
              }}
              onPress={() => {
                setIsVisible(true);
              }}
            />
          ) : (
            <View>
              <LottieView
                source={LOTTIE.SuccessTick}
                autoPlay
                loop
                style={{ height: 300 }}
              />
              <View
                style={[
                  globalStyles.flexColAlCenterJcCenter,
                  globalStyles.pH30,
                  globalStyles.pV20,
                ]}
              >
                <Text
                  style={[
                    globalStyles.poppinBold20,
                    { color: colors['lightTheme'].textPrimary },
                  ]}
                >
                  {'Congratulations!'}
                </Text>
                <Text
                  style={[
                    globalStyles.poppinMedium14,
                    { color: colors['lightTheme'].grey },
                  ]}
                >
                  <Text style={[{ color: colors['lightTheme'].textPrimary }]}>
                    12 Orders
                  </Text>
                  {` has been created and submitted successfully.`}
                </Text>
              </View>
              <Divider style={[globalStyles.divider]} />
              <TouchableOpacity>
                <Text
                  style={[
                    globalStyles.poppinBold16,
                    { color: colors['lightTheme'].crayolaBlue },
                  ]}
                >
                  Done
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </BottomSheetView>
      </BottomSheetModal>
    </SafeAreaView>
  );
};
