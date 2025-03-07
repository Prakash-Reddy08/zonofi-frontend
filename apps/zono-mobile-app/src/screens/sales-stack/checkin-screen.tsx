import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';
import {
  dispatch,
  getCurrentChannel,
  getCurrentTrip,
  getFieldAutomationConfig,
  updateCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  CheckinRestrictedModal,
  CheckInView,
  colors,
  globalStyles,
  SalesStackNavProps,
  Strings,
  TopHeader,
} from '@zonofi/zono-app';
import React, { useCallback, useMemo, useRef } from 'react';
import { View } from 'react-native';

export const CheckinScreen: React.FC<SalesStackNavProps<'CheckinScreen'>> = ({
  navigation,
}) => {
  const trip = useAppSelector(getCurrentTrip);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { enableTripStockEntry, disableRetailingWithoutCheckIn } =
    useAppSelector(getFieldAutomationConfig) || {};

  const restrictCheckinRef = useRef<BottomSheetModal>(null);

  const restrictCheckin = useMemo(
    () => !trip.tripId || (enableTripStockEntry && !trip.stock.length),
    [enableTripStockEntry, trip.stock.length, trip.tripId]
  );

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
    if (disableRetailingWithoutCheckIn) {
      dispatch(updateCurrentChannel(''));
    }
  };

  useFocusEffect(
    useCallback(() => {
      if (restrictCheckin) {
        restrictCheckinRef.current?.present();
      }
    }, [restrictCheckin])
  );

  return (
    <>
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
          <CheckInView onGoBack={handleGoBack} />
        </View>
      )}
      <CheckinRestrictedModal
        ref={restrictCheckinRef}
        variant={!trip.tripId ? 'missing-clock-in' : 'missing-stock'}
      />
    </>
  );
};
