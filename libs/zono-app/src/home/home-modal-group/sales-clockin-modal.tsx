import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import moment from 'moment';
import React from 'react';
import { Image, ImageSourcePropType, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PNGS } from '../../assets';
import { BottomSheetModalWrapper, GradientButton, Text } from '../../common';
import { useGetCurrentTime, useGetSalesClockIn } from '../../hooks';
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../constants';

const IMG_SIZE = 165;
interface Props {
  onSuccess?: () => void;
}

export const SalesClockinModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const { onSuccess } = props;
    const bottomInsets = useSafeAreaInsets().bottom;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], [bottomInsets]);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const onClose = () => ref?.current?.close();
    const { currentTime } = useGetCurrentTime();
    const onSuccessHandler = () => {
      onSuccess?.();
      onClose();
    };
    const { onSalesClockinNout, isLoading } = useGetSalesClockIn({
      onSuccess: onSuccessHandler,
      onError: onClose,
    });

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        bottomInset={bottomInsets}
        onBackdropPress={onClose}
        onDismiss={onClose}
      >
        <BottomSheetView
          style={[globalStyles.flex1, globalStyles.pH20]}
          onLayout={handleContentLayout}
        >
          <View style={[globalStyles.alCentJcCenter, globalStyles.gap12]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold18,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {Strings.CONFIRM_CLOCK_IN}
            </Text>
            <Image
              source={PNGS.ClockTimer as ImageSourcePropType}
              style={{ height: IMG_SIZE, width: IMG_SIZE }}
            />
            <Text
              style={[
                globalStyles.ttHovesDemiBold32,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {formatTime(currentTime)}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium17,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {moment().format('dddd, DD MMM YYYY')}
            </Text>
          </View>
          <GradientButton
            onPress={() => onSalesClockinNout(currentTime)}
            isLoading={isLoading}
            text={Strings.CLOCK_IN_2}
            disabled={isLoading}
            gradientColor={Array(2).fill(colors['lightTheme'].black)}
            containerStyle={[
              globalStyles.mB16,
              globalStyles.mT32,
              globalStyles.alignItemsCenter,
              globalStyles.borderRd10,
              globalStyles.pV16,
            ]}
          />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

// Function to format time as HH : MM : SS AM/PM
const formatTime = (date: Date) => {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();
  const isAM = hours < 12;

  // Convert to 12-hour format
  hours = hours % 12 || 12; // Convert 0 to 12 for midnight

  // Pad minutes and seconds with leading zeros if necessary
  const minutesPadded = minutes < 10 ? `0${minutes}` : minutes;
  const secondsPadded = seconds < 10 ? `0${seconds}` : seconds;
  const hoursPadded = hours < 10 ? `0${hours}` : hours;

  const amPm = isAM ? 'AM' : 'PM';
  return `${hoursPadded} : ${minutesPadded} : ${secondsPadded} ${amPm}`;
};
