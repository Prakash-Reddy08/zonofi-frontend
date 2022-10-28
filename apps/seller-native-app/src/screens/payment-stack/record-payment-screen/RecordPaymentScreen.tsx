import { PaymentStackNavProps } from '../../../navigation';
import React, { useState } from 'react';
import {
  Button,
  colors,
  fontConfig,
  GradientView,
} from '@zonofi/seller-design-system';
import {
  CustomerInfoCard,
  InvoiceSettlementList,
  OutstandingCard,
} from '@zonofi/seller-payment-stack';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { FloatingLabelInput } from '@zonofi/zono-money-design-system';
import { SELLER_NATIVE_APP_ROUTES, Strings } from '@zonofi/zono-money-helpers';
import { InputKeyboardType, onlyDigits } from '@zonofi/zono-money-helpers';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { RecordPaymentBottomModalSheet } from '@zonofi/seller-payment-stack';
import { getFormattedDate, useAppSelector } from '@zonofi/seller-utilities';
import { getAmountToPay, updateAmountToPay } from '@zonofi/seller-rtk-store';
import { useDispatch } from 'react-redux';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';

export const RecordPaymentScreen: React.FC<
  PaymentStackNavProps<'RecordPaymentScreen'>
> = ({ navigation }) => {
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const amountToPay = useAppSelector(getAmountToPay);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const navigate = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.PAYMENTSTACK, {
      screen: SELLER_NATIVE_APP_ROUTES.PAYMENT_RECEIPT_SCREEN,
    });
  };
  const dispatch = useDispatch();
  const [dateSelection, setDateSelection] = useState({
    date: new Date(),
  });

  const [openDateRange, setOpenDateRange] = useState(false);
  const [range, setRange] = useState({
    date: dateSelection.date,
  });
  // Date Range Modal
  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [openDateRange]);

  const onConfirm = React.useCallback(
    ({ date }) => {
      setOpenDateRange(false);
      setRange({ date });
      setDateSelection({
        date: date,
      });
    },
    [setOpenDateRange, setRange]
  );
  return (
    <GradientView>
      <CustomerInfoCard displayInvoices={false} displayoutStanding={true} />
      <View>
        <TouchableOpacity
          onPress={() => setOpenDateRange(true)}
          style={styles.dateContainer}
        >
          <Text style={styles.boldText14}>
            {getFormattedDate(dateSelection?.date, 'short-with-year')}
          </Text>
          <Icon
            name="calendar"
            type="font-awesome"
            size={20}
            color={colors.manatee.color}
          />
        </TouchableOpacity>

        <DatePickerModal
          locale="en"
          mode="single"
          visible={openDateRange}
          onDismiss={onDismiss}
          date={range.date}
          onConfirm={onConfirm}
        />
      </View>
      <View style={styles.container}>
        <Text style={styles.regularText}>{Strings.AMOUNT}</Text>
        <FloatingLabelInput
          label={Strings.ENTER_AMOUNT}
          initialValue={amountToPay.toString()}
          validationRules={[onlyDigits]}
          keyboardType={InputKeyboardType.NUMBER}
          onChangeText={(value) => {
            const parsedAmount = parseFloat(value);
            if (!isNaN(parsedAmount)) {
              dispatch(updateAmountToPay(parsedAmount));
            }
          }}
        />
      </View>
      <InvoiceSettlementList amountToPay={amountToPay} />
      <View style={styles.buttonContainer}>
        <Button
          variant={'gradient'}
          text={Strings.NEXT}
          onPress={() => {
            presentModal();
          }}
        />
      </View>
      <RecordPaymentBottomModalSheet
        ref={bottomSheetModalRef}
        navigate={navigate}
      />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: hp(1) },
  buttonContainer: { paddingTop: hp(1) },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
  },
  boldText14: {
    ...fontConfig.default.semiBold,
    fontSize: 14,
    color: colors.white.color,
  },
  dateContainer: {
    marginVertical: hvp(10),
    backgroundColor: colors.darkGunmetal.secondary,
    paddingVertical: hvp(12),
    paddingHorizontal: wvp(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
