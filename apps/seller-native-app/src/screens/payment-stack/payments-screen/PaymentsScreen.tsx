import { PaymentStackNavProps } from '../../../navigation';
import React, { useEffect, useState } from 'react';
import {
  colors,
  DatePicker,
  fontConfig,
  GradientView,
} from '@zonofi/seller-design-system';
import {
  CustomerPaymentList,
  FiltersBottomModalSheet,
  PaymentSummaryCard,
} from '@zonofi/seller-payment-stack';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  getBottomSheetModalState,
  getDateFilters,
  getKycStatus,
  SelectedDateFilterType,
  toggleBottomSheetModal,
  updateEkycModalState,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { useDispatch } from 'react-redux';
import { ScrollView } from 'react-native';
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import _ from 'lodash';
import { KYCStatus } from '@zonofi/shared';
import { EkycBottomModal } from '@zonofi/seller-onboarding-stack';

export const PaymentsScreen: React.FC<
  PaymentStackNavProps<'PaymentsScreen'>
> = ({ navigation }) => {
  const navigate = (id: string) => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.PAYMENT_DETAILS_SCREEN, {
      paymentId: id,
    });
  };

  const dispatch = useDispatch();
  const dateFilterDates =
    useAppSelector(getDateFilters)[SelectedDateFilterType.PAYMENT];
  const bottomSheetModalState = useAppSelector(getBottomSheetModalState);

  useEffect(() => {
    dispatch(toggleBottomSheetModal(false));
  }, []);
  const kycStatus = useAppSelector(getKycStatus);

  useEffect(() => {
    if (kycStatus !== KYCStatus.APPROVED) {
      dispatch(updateEkycModalState(true));
      //@ts-ignore
      navigation.navigate(SELLER_NATIVE_APP_ROUTES.KYCSTACK);
    }
  }, [kycStatus]);

  return (
    <GradientView>
      <DatePicker currentSegment={SelectedDateFilterType.PAYMENT} />
      <ScrollView>
        <PaymentSummaryCard dateFilterDates={dateFilterDates} />
        <View style={styles.textView}>
          <Text style={styles.text}>{Strings.ALL_PAYMENTS}</Text>
        </View>
        <CustomerPaymentList
          navigate={navigate}
          dateFilterDates={{
            startDate: dateFilterDates.startDate,
            endDate: dateFilterDates.endDate,
          }}
        />
      </ScrollView>
      {bottomSheetModalState && <FiltersBottomModalSheet />}
    </GradientView>
  );
};

const styles = StyleSheet.create({
  text: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.white.color,
  },
  textView: {
    marginLeft: wp(3),
    marginVertical: hp(1),
  },
});
