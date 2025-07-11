import React, { forwardRef, Ref, useCallback } from 'react';
import { View, Text, Image, ImageSourcePropType } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper, GradientButton } from '../../common';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { globalStyles, colors } from '../../styles';
import { PNGS } from '../../assets';

interface TripConfirmModalWrapperProps {
  onClose?: () => void;
  isLoading?: boolean;
  onButtonPress: () => void;
  buttonText: string;
  confirmationText: string;
  subText?: string;
  onPanClose?: () => void;
}

export const TripConfirmModalWrapper = forwardRef(
  (
    {
      onClose = () => {},
      isLoading = false,
      onButtonPress,
      buttonText,
      confirmationText,
      subText,
      onPanClose,
    }: TripConfirmModalWrapperProps,
    ref: Ref<BottomSheetModal>
  ) => {
    // dynamict layout
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(['CONTENT_HEIGHT']);
    const bottomInset = useSafeAreaInsets().bottom;

    const handleSheetChange = useCallback(
      (index: number) => {
        if (index === -1) {
          onPanClose?.();
        }
      },
      [onPanClose]
    );

    return (
      <BottomSheetModalWrapper
        ref={ref}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        snapPoints={animatedSnapPoints}
        bottomInset={bottomInset}
        onBackdropPress={onClose}
        enablePanDownToClose
        onChange={handleSheetChange}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            globalStyles.p16,
            globalStyles.alignItemsCenter,
            globalStyles.gap16,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <Image source={PNGS.StockConfirm as ImageSourcePropType} />
          <View style={[globalStyles.gap12, globalStyles.alignItemsCenter]}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.textAlignCenter,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {confirmationText}
            </Text>
            {subText && (
              <Text
                style={[
                  globalStyles.ttHovesRegular16,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                  },
                ]}
              >
                {subText}
              </Text>
            )}
          </View>
          <GradientButton
            text={buttonText}
            isLoading={isLoading}
            disabled={isLoading}
            gradientColor={Array(2).fill(colors['lightTheme'].black)}
            containerStyle={[
              globalStyles.p16,
              globalStyles.alCentJcCenter,
              globalStyles.mB16,
              globalStyles.borderRd12,
            ]}
            onPress={onButtonPress}
          />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
