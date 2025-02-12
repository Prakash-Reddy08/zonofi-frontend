import React from 'react';
import { CheckoutModalType } from '../types';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper, GradientButton, Text } from '../common';
import { colors, globalStyles } from '../styles';
import { ImageSourcePropType, View } from 'react-native';
import { Image } from 'react-native';
import { PNGS } from '../assets';
import { Strings } from '../constants';
interface Props {
  type: CheckoutModalType;
}
const IMAGE_HEIGHT = 228;
const IMAGE_WIDTH = 135;

export const CheckoutModal = React.forwardRef<BottomSheetModal, Props>(
  ({ type }, ref) => {
    const onClose = () => ref?.current?.dismiss();
    const {
      animatedSnapPoints,
      handleContentLayout,
      animatedContentHeight,
      animatedHandleHeight,
    } = useBottomSheetDynamicSnapPoints(['CONTENT_HEIGHT']);
    <BottomSheetModalWrapper
      ref={ref}
      snapPoints={animatedSnapPoints}
      handleHeight={animatedHandleHeight}
      contentHeight={animatedContentHeight}
    >
      <BottomSheetView
        onLayout={handleContentLayout}
        style={[
          globalStyles.flex1,
          globalStyles.alignItemsCenter,
          globalStyles.pH16,
          globalStyles.gap24,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <View style={[globalStyles.gap24]}>
          <Image
            source={PNGS.Danger as ImageSourcePropType}
            width={IMAGE_WIDTH}
            height={IMAGE_HEIGHT}
          />
          <View style={[globalStyles.gap12]}>
            <Text style={[globalStyles.ttHovesMedium20]}>
              {Strings.CHECK_OUT}
            </Text>
            <Text style={[globalStyles.ttHovesRegular16]}>
              {Strings.CHECKOUT_PROMPT}
            </Text>
          </View>
          <GradientButton
            containerStyle={[
              globalStyles.mB16,
              globalStyles.p16,
              globalStyles.alCentJcCenter,
            ]}
            onPress={onClose}
            text={Strings.CHECK_OUT}
          />
        </View>
      </BottomSheetView>
    </BottomSheetModalWrapper>;
  }
);
