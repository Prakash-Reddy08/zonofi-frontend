import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getCurrentTrip,
  getFieldAutomationConfig,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  CheckinRestrictedModal,
  CheckInView,
  colors,
  globalStyles,
  SalesStackNavProps,
  ScreenWrapper,
  Strings,
  TopHeader,
} from '@zonofi/zono-app';
import React, { useCallback, useMemo, useRef } from 'react';
import { View } from 'react-native';

export const CheckinScreen: React.FC<SalesStackNavProps<'CheckinScreen'>> = ({
  navigation,
  route,
}) => {
  const trip = useAppSelector(getCurrentTrip);
  const currentChannel = useAppSelector(getCurrentChannel);
  const chatActionDrawer = useAppSelector(getChatActionDrawer);
  const { enableTripStockEntry } =
    useAppSelector(getFieldAutomationConfig) || {};

  const restrictCheckinRef = useRef<BottomSheetModal>(null);

  const restrictCheckin = useMemo(
    () => !trip.tripId || (enableTripStockEntry && !trip.stock.length),
    [enableTripStockEntry, trip.stock.length, trip.tripId],
  );

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
    dispatch(closeChatActionDrawer());
  };

  const handleCheckinSuccess = () => {
    navigation.canGoBack() && navigation.goBack();
    if (route.params?.isOpenChatAction)
      dispatch(
        updateChatActionDrawer({ open: true, type: chatActionDrawer?.type }),
      );
  };

  useFocusEffect(
    useCallback(() => {
      if (restrictCheckin) {
        restrictCheckinRef.current?.present();
      }
    }, [restrictCheckin]),
  );

  return (
    <ScreenWrapper>
      {!restrictCheckin && (
        <View
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          <TopHeader
            headerText={Strings.CHECKIN}
            onCrossPress={handleGoBack}
            subHeaderText={currentChannel?.channelName || 'N/A'}
            subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
          />
          <CheckInView
            onGoBack={handleGoBack}
            handleCheckinSuccess={handleCheckinSuccess}
          />
        </View>
      )}
      <CheckinRestrictedModal
        ref={restrictCheckinRef}
        variant={!trip.tripId ? 'missing-clock-in' : 'missing-stock'}
      />
    </ScreenWrapper>
  );
};
