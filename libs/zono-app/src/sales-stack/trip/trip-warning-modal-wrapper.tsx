import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { forwardRef, Ref } from 'react';
import { View, Text, ImageSourcePropType, Image } from 'react-native';
import { BottomSheetModalWrapper, GradientButton } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH } from '../../constants';
import { PNGS } from '../../assets';

interface TripWarningModalWrapperProps {
  heading: string;
  prompt: string;
  buttonText: string;
  isLoading?: boolean;
  onButtonPress: () => void;
  onCloseModal?: () => void;
  enablePanDownToClose?: boolean;
}

const IMAGE_HEIGHT = 228;
const IMAGE_WIDTH = 135;

export const TripWarningModalWrapper = forwardRef(
  (
    {
      heading,
      prompt,
      buttonText,
      onButtonPress,
      isLoading = false,
      onCloseModal = () => {},
      enablePanDownToClose = true,
    }: TripWarningModalWrapperProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedSnapPoints,
      handleContentLayout,
      animatedContentHeight,
      animatedHandleHeight,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={[
          globalStyles.mB12,
          {
            backgroundColor: colors['lightTheme'].silverSand,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
        onBackdropPress={onCloseModal}
        onBackAction={onCloseModal}
        enablePanDownToClose={enablePanDownToClose}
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
          <View style={[globalStyles.alignItemsCenter, globalStyles.gap24]}>
            <Image
              source={PNGS.Danger as ImageSourcePropType}
              width={IMAGE_WIDTH}
              height={IMAGE_HEIGHT}
            />
            <View style={[globalStyles.alignItemsCenter, globalStyles.gap12]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium20,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {heading}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesRegular16,
                  globalStyles.textAlignCenter,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {prompt}
              </Text>
            </View>
            <GradientButton
              gradientColor={Array(2).fill(colors['lightTheme'].black)}
              containerStyle={[
                globalStyles.mB16,
                globalStyles.p16,
                globalStyles.alCentJcCenter,
                globalStyles.borderRd12,
              ]}
              onPress={onButtonPress}
              isLoading={isLoading}
              disabled={isLoading}
              text={buttonText}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
