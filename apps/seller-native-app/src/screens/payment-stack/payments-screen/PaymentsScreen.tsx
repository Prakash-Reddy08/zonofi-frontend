import { PaymentStackNavProps } from '../../../navigation';
import React, { useEffect } from 'react';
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
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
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
import _ from 'lodash';
import { KYCStatus } from '@zonofi/shared';

export const PaymentsScreen: React.FC<
  PaymentStackNavProps<'PaymentsScreen'>
> = ({ navigation }) => {
  const navigate = (id: string) => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.PAYMENT_DETAILS_SCREEN,
      params: {
        paymentId: id,
      },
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
      if ([KYCStatus.REJECTED, KYCStatus.SUBMIT].includes(kycStatus)) {
        //@ts-ignore
        navigation.navigate(SELLER_NATIVE_APP_ROUTES.KYCSTACK, {
          screen: SELLER_NATIVE_APP_ROUTES.KYC_SUBMISSION_SCREEN,
        });
      }
      //@ts-ignore
      navigation.navigate(SELLER_NATIVE_APP_ROUTES.KYCSTACK);
      dispatch(updateEkycModalState(true));
    }
  }, [kycStatus]);
  const { width } = useWindowDimensions();

  return (
    <GradientView>
      <DatePicker currentSegment={SelectedDateFilterType.PAYMENT} />
      <ScrollView
        nestedScrollEnabled={true}
        scrollEnabled={true}
        bounces={false}
        contentContainerStyle={[styles.scrollContainer]}
        scrollEventThrottle={1}
      >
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
  scrollContainer: {
    // alignItems: 'center',
    minHeight: hp('100%'),
    flexGrow: 1,
    flex: 1,
  },
});
