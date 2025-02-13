import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React from 'react';
import { ImageSourcePropType, View } from 'react-native';
import { Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetModalWrapper, GradientButton, Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { PNGS } from '../../assets';
import { Strings } from '../../constants';

interface Props {
  onSuccess: () => void;
}
export const StockConfirmModal = React.forwardRef<BottomSheetModal, Props>(
  ({ onSuccess }, ref) => {
    const bottomInset = useSafeAreaInsets().bottom;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], [bottomInset]);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const onClose = () => {
      ref?.current?.dismiss();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        snapPoints={animatedSnapPoints}
        bottomInset={bottomInset}
        onBackdropPress={onClose}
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
              {Strings.STOCK_CONFIRMATION_TEXT}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesRegular16,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {Strings.PROCEED_TEXT}
            </Text>
          </View>
          <GradientButton
            text={Strings.I_CONFIRM}
            gradientColor={Array(2).fill(colors['lightTheme'].black)}
            containerStyle={[
              globalStyles.p16,
              globalStyles.alCentJcCenter,
              globalStyles.mB16,
              globalStyles.borderRd12,
            ]}
            onPress={onSuccess}
          />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
