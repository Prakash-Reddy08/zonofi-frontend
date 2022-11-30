import {
  PaymentStackNavProps,
  RecordPaymentStackNavProps,
} from '../../../navigation';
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
} from '@zonofi/seller-payment-stack';
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { FloatingLabelInput } from '@zonofi/zono-money-design-system';
import {
  minAmountValidate,
  SELLER_NATIVE_APP_ROUTES,
  Strings,
} from '@zonofi/zono-money-helpers';
import { InputKeyboardType, onlyDigits } from '@zonofi/zono-money-helpers';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { RecordPaymentBottomModalSheet } from '@zonofi/seller-payment-stack';
import { getFormattedDate, useAppSelector } from '@zonofi/seller-utilities';
import {
  ErrorVariants,
  getAmountToPay,
  getSelectedInvoicesItems,
  showToast,
  updateAmountToPay,
} from '@zonofi/seller-rtk-store';
import { useDispatch } from 'react-redux';
import _ from 'lodash';
import { DatePickerModal } from 'react-native-paper-dates';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

export const RecordPaymentScreen: React.FC<
  RecordPaymentStackNavProps<'RecordPaymentScreen'>
> = ({ navigation }) => {
  const dispatch = useDispatch();
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const amountToPay = useAppSelector(getAmountToPay);
  const presentModal = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const selectedInvoices = useAppSelector(getSelectedInvoicesItems);
  const presentModalCheck = () => {
    if (!_.isEmpty(selectedInvoices)) {
      presentModal();
    } else {
      dispatch(
        showToast({
          responseStatus: 'Please select minimum of one invoice',
          message: 'Select Invoice',
          type: ErrorVariants?.WARNING,
          canDisplay: true,
        })
      );
    }
  };
  const [valid, setvalid] = useState(true);

  const navigate = () => {
    //@ts-ignore
    navigation.navigate(SELLER_NATIVE_APP_ROUTES.PAYMENT_RECEIPT_SCREEN);
  };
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
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        keyboardVerticalOffset={30}
        enabled={true}
        behavior="padding"
      >
        {/* <ScrollView> */}
        {/* <KeyboardAwareScrollView extraScrollHeight={hp(3)} enableOnAndroid={true}> */}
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
            validationRules={[onlyDigits, minAmountValidate]}
            keyboardType={InputKeyboardType.NUMBER}
            onChangeText={(value) => {
              const parsedAmount = parseFloat(value);
              if (!isNaN(parsedAmount)) {
                dispatch(updateAmountToPay(parsedAmount));
              }
            }}
            onValidate={(isValid, text) => {
              setvalid(isValid);
            }}
            cursorHidden={false}
          />
        </View>
        <InvoiceSettlementList amountToPay={amountToPay} />
        <View style={styles.buttonContainer}>
          <Button
            variant={valid ? 'gradient' : 'plain'}
            text={Strings.NEXT}
            onPress={presentModalCheck}
            disabled={!valid}
          />
        </View>
        <RecordPaymentBottomModalSheet
          ref={bottomSheetModalRef}
          navigate={navigate}
        />
        {/* </KeyboardAwareScrollView> */}
        {/* </ScrollView> */}
      </KeyboardAvoidingView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: hp(1) },
  buttonContainer: {
    // paddingTop: hp(1),
  },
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
