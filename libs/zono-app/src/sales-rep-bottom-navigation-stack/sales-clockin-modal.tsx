import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import moment from 'moment';
import React from 'react';
import { Image, ImageSourcePropType, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PNGS } from '../assets';
import { BottomSheetModalWrapper, GradientButton, Text } from '../common';
import { useGetCurrentTime } from '../hooks';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useSalesClockInNOutMutation,
} from '@zonofi/seller-rtk-store';

interface Props {}

export const SalesClockinModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const bottomInsets = useSafeAreaInsets().bottom;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], [bottomInsets]);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const { currentTime } = useGetCurrentTime();
    const sellerWorkspaceId = useAppSelector(getWorkspaceId);
    const userData = useAppSelector(getUserData);
    const [salesClockIn, salesClockInRes] = useSalesClockInNOutMutation();
    const onClose = () => ref.current?.close();
    const onClockInNOut = (isClockin?: boolean) => {
      salesClockIn({
        parms: {
          sellerWorkspaceId,
        },
        body: {
          teamMemberId: userData.inviteId,
          date: moment(currentTime).format('YYYY-MM-DD'),
          ...(isClockin
            ? { clockInTime: moment(currentTime).format('HH:mm:ss') }
            : { clockOutTime: moment(currentTime).format('HH:mm:ss') }),
        },
      });
    };

    React.useEffect(() => {
      if (salesClockInRes.isSuccess) {
        onClose();
      }
    }, [salesClockInRes]);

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
              style={{ height: 165, width: 165 }}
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
            onPress={() => onClockInNOut(true)}
            isLoading={salesClockInRes.isLoading}
            text={'Clock in'}
            disabled={salesClockInRes.isLoading}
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
