import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  dispatch,
  getCheckinCustomer,
  getCurrentTripWithStock,
  updateCheckinCustomer,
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
import React, { useEffect, useRef } from 'react';
import { View } from 'react-native';

export const CheckinScreen: React.FC<SalesStackNavProps<'CheckinScreen'>> = ({
  navigation,
}) => {
  const trip = useAppSelector(getCurrentTripWithStock);
  const checkinCustomer = useAppSelector(getCheckinCustomer);

  const restrictCheckinRef = useRef<BottomSheetModal>(null);

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
    if (!trip?.tripId) {
      dispatch(updateCheckinCustomer(null));
    }
  };

  useEffect(() => {
    if (!trip.tripId || !trip.stock.length) {
      restrictCheckinRef.current?.present();
    }
  }, [trip]);

  return (
    <>
      {trip.tripId && (
        <View
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          <TopHeader
            headerText={Strings.CHECKIN}
            onCrossPress={handleGoBack}
            subHeaderText={checkinCustomer?.name || 'N/A'}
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
