import React, { Ref, forwardRef } from 'react';
import { TouchableOpacity, View } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import LottieView from 'lottie-react-native';
import { LOTTIE } from '../assets';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { Divider } from 'react-native-paper';
import { BottomSheetModalWrapper, Text } from '../common';

interface CongratulationsCartModalProps {
  ordersCount?: number;
  navigateToOrders?: () => void;
  isRecommended?: boolean;
  isFromCampaign?: boolean;
}

export const CongratulationsCartModal = forwardRef(
  (props: CongratulationsCartModalProps, ref: Ref<BottomSheetModal>) => {
    const lottieViewHeight = ACTUAL_HEIGHT * 0.18;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const {
      ordersCount = 0,
      navigateToOrders,
      isFromCampaign = false,
      isRecommended = false,
    } = props;

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
        onDismiss={navigateToOrders}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.flex1]}
        >
          <LottieView
            source={LOTTIE.SuccessTick}
            autoPlay
            loop
            style={{ height: lottieViewHeight, width: ACTUAL_WIDTH }}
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
                globalStyles.ttHovesBold20,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {isRecommended
                ? Strings.PRODUCTS_ADDED_TO_CART
                : Strings.CONGRATULATIONS}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.textAlignCenter,
                { color: colors['lightTheme'].grey },
              ]}
            >
              <Text style={[{ color: colors['lightTheme'].textPrimary }]}>
                {isRecommended
                  ? Strings.X_RECOMM_PROD.replace('X', ordersCount.toString())
                  : `${ordersCount} ${
                      ordersCount <= 1
                        ? Strings.ORDERS.slice(0, 5)
                        : Strings.ORDERS
                    } `}
              </Text>
              {isRecommended
                ? Strings.ADDED_SUCCESSFULLY
                : Strings.CREATED_SUBMITTED_SUCCESS}
            </Text>
          </View>
          <View>
            <Divider style={[globalStyles.divider, globalStyles.mT10]} />
            <TouchableOpacity
              onPress={navigateToOrders}
              style={[globalStyles.pV12, globalStyles.alignItemsCenter]}
            >
              <Text
                style={[
                  globalStyles.ttHovesBold16,
                  { color: colors['lightTheme'].primary },
                ]}
              >
                {Strings.DONE}
              </Text>
            </TouchableOpacity>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
