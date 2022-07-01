import {
  FloatingLabelInput,
  fontConfig,
  InputForm,
} from '@zonofi/design-system';
import { Button, colors } from '@zonofi/field-collection-design-system';
import {
  FormValue,
  getDefaultOnNull,
  getValueFromKey,
  InputKeyboardType,
  Inputs,
  ManualTabs,
  PaymentMode,
  RecordPaymentInputFormKeys,
  Strings,
  useAppSelector,
  valueRequired,
} from '@zonofi/helpers';
import { getSelectedCustomerInfo, getTeamMember, getUnpaidInvoiceItemArray, useRecordPaymentMutation } from '@zonofi/store';
import _ from 'lodash';
import moment from 'moment';
import React, {
  forwardRef,
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  NativeScrollEvent,
} from 'react-native';
import Animated, {
  Easing,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ManualPaymentInfoFormProps {
  navigateToPaymentSuccessScreen: (paymentId: string) => void;
}

export const ManualPaymentInfoForm: React.FC<ManualPaymentInfoFormProps> = forwardRef(
  ({  navigateToPaymentSuccessScreen}, ref) => {
    const primaryTab = useSharedValue(1);
    const secondaryTab = useSharedValue(0);
    const card = useSharedValue(0);
    const tabs = [ManualTabs.CASH, ManualTabs.CHQ];
    const [post, response] = useRecordPaymentMutation();
    const [mode, setMode] = useState(ManualTabs.CASH);
    const [formValues, setFormValues] = useState<FormValue[]>([]);
    const [formValid, setFormValid] = useState(false);
  

    const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
    const AnimatedView = Animated.createAnimatedComponent(View);
    const sliderRef = React.useRef(null);
    const H1 = hp(47);
    const H2 = hp(77);
    const teamMember = useAppSelector(getTeamMember);
    const selectedCustomerInfo = useAppSelector(getSelectedCustomerInfo);

    const isFormValid = () =>{
      return formValid;
    }


    const increaseHeight = () => {
      card.value = withTiming(1, {
        duration: 500,
        easing: Easing.linear,
      });
    };

    const decreaseHeight = () => {
      card.value = withTiming(0, {
        duration: 500,
        easing: Easing.linear,
      });
    };

    const togglePrimaryTab = () => {
      primaryTab.value = withTiming(1, {
        duration: 500,
        easing: Easing.linear,
      });
      secondaryTab.value = withTiming(0, {
        duration: 500,
        easing: Easing.linear,
      });
    };

    const toggleSecondaryTab = () => {
      secondaryTab.value = withTiming(1, {
        duration: 500,
        easing: Easing.linear,
      });
      primaryTab.value = withTiming(0, {
        duration: 500,
        easing: Easing.linear,
      });
    };

    const primaryTabStyle = useAnimatedStyle(() => {
      const backgroundColor = interpolateColor(
        primaryTab.value,
        [0, 1],
        ['transparent', colors.zomp.color]
      );
      return {
        backgroundColor,
      };
    }, [primaryTab]);

    const secondaryTabStyle = useAnimatedStyle(() => {
      const backgroundColor = interpolateColor(
        secondaryTab.value,
        [0, 1],
        ['transparent', colors.zomp.color]
      );
      return {
        backgroundColor,
      };
    }, [secondaryTab]);

    const cardStyle = useAnimatedStyle(() => {
      const height = interpolate(card.value, [0, 1], [H1, H2]);
      return {
        height,
      };
    }, [card]);

    const onNextClick = (index: number) => {
      setTimeout(() => {
        sliderRef?.current.scrollTo({
          x: wp(100) * index,
          y: 0,
          animated: true,
        });
      }, 20);
    };

    const onMomentumScrollEnd = (nativeEvent: NativeScrollEvent) => {
      const position = nativeEvent.contentOffset.x;
      const index = Math.round(position / wp(100));
      if (index === 0) {
        togglePrimaryTab();
        decreaseHeight();
      } else {
        toggleSecondaryTab();
        increaseHeight();
      }
    };
    React.useImperativeHandle(ref, () => ({ handlePayment, isFormValid }));

    const clearedInvoices = useAppSelector(getUnpaidInvoiceItemArray);
    const totalAmount = !_.isEmpty(clearedInvoices)
    ? clearedInvoices.map((val) => val.invoiceAmount).reduce((p, c) => p + c)
    : 0;

    //TODO: Change the Logic 
    useEffect(() => {
      if (mode === ManualTabs.CHQ) 
        setIsValid(true);
      else 
        setIsValid(true);
    }, [mode]);

    useEffect(() => {
      if(response?.isSuccess && response?.data){
        navigateToPaymentSuccessScreen('');
      }
      //else dispatch
    },
    [response])

    const handlePayment = () => {


      if(teamMember?.senderWorkspace?.id && selectedCustomerInfo?.inviteId){
        post({
          sellerWorkspaceId: teamMember?.senderWorkspace?.id,
          inviteId: selectedCustomerInfo?.inviteId,
          paymentDate: moment().format('YYYY-MM-DD'),
          paymentMode: ManualTabs.CASH ? PaymentMode.CASH : PaymentMode.CHEQUE,
          amountPaid: totalAmount,
          currencyCode: 'INR',
          instrumentNumber:
            mode === ManualTabs.CHQ
              ? getValueFromKey(RecordPaymentInputFormKeys.CHQNUMBER, formValues)
                  ?.value
              : '',
          instrumentDate:
            mode === ManualTabs.CHQ
              ? getValueFromKey(RecordPaymentInputFormKeys.CHQDAY, formValues)
                  ?.value
              : '',
          bankName:
            mode === ManualTabs.CHQ
              ? getValueFromKey(
                  RecordPaymentInputFormKeys.BANK_BRANCH_NAME,
                  formValues
                )?.value
              : '',
          invoice: clearedInvoices.map((x) => {return { docNumber: x.docNumber}}),
          automatedInvoiceClearance: false,
          teamMemberId: getDefaultOnNull(teamMember?.teamInviteId),
        });
      }
     
    };

    const InputFormValues: Inputs[] = [
      {
        key: RecordPaymentInputFormKeys.CHQNUMBER,
        label: Strings.CHEQUE_NUMBER,
        initialValue: '',
        validationRules: [valueRequired],
        backgroundColor: colors.chineseBlack.color,
      },
      {
        key: RecordPaymentInputFormKeys.CHQDAY,
        label: Strings.CHEQUE_DATE,
        initialValue: '',
        validationRules: [valueRequired],
        backgroundColor: colors.chineseBlack.color,
      },
      {
        key: RecordPaymentInputFormKeys.BANK_BRANCH_NAME,
        label: Strings.BANK_BRANCH_NAME,
        initialValue: '',
        validationRules: [valueRequired],
        backgroundColor: colors.chineseBlack.color,
      },
    ];

    const onPrimaryTab = () => {
      togglePrimaryTab();
      onNextClick(0);
      decreaseHeight();
      setMode(ManualTabs.CASH);
    };

    const onSecondaryTab = () => {
      toggleSecondaryTab();
      onNextClick(1);
      increaseHeight();
      setMode(ManualTabs.CHQ);
    };

    return (
      <AnimatedView style={[styles.card, cardStyle]}>
        <Text style={styles.cardHeader}>{Strings.SELECT_CASH_OR_CHQ}</Text>
        <View style={styles.tabsContainer}>
          <AnimatedPressable
            style={[styles.primaryTab, primaryTabStyle]}
            onPress={onPrimaryTab}
          >
            <Text style={styles.tabText}>{Strings.CASH_PAMNT}</Text>
          </AnimatedPressable>
          <AnimatedPressable
            style={[styles.secondaryTab, secondaryTabStyle]}
            onPress={onSecondaryTab}
          >
            <Text style={styles.tabText}>{Strings.CHQ}</Text>
          </AnimatedPressable>
        </View>
        <ScrollView
          horizontal
          ref={sliderRef}
          showsHorizontalScrollIndicator={false}
          snapToInterval={wp(100) - wp(2)}
          onMomentumScrollEnd={({ nativeEvent }) => {
            onMomentumScrollEnd(nativeEvent);
          }}
        >
          {tabs.map((value) => {
            return (
              <View key={value} style={styles.form}>
                <FloatingLabelInput
                  mode='flat'
                  label={Strings.AMOUNT}
                  prefixText={Strings.RUPEE_SIGN}
                  disabled={true}
                  initialValue={totalAmount.toString()}
                  outlineColor={colors.chineseBlack.color}
                  validationRules={[valueRequired]}
                  keyboardType={InputKeyboardType.PHONE}
                  backgroundColor={colors.chineseBlack.color}
                />

                {value === ManualTabs.CHQ && (
                  <InputForm
                    inputs={InputFormValues}
                    // onValuesChanged={(values) => {}}
                    onValuesChanged={(values) => {
                      setFormValues(values);
                      setFormValid(
                        values.every((element) => {
                          return element.isValid;
                        })
                      );
                    }}
                  />
                )}

                <FloatingLabelInput
                  mode='flat'
                  label={Strings.NOTE}
                  placeholder={''}
                  initialValue={''}
                  outlineColor={colors.chineseBlack.color}
                  validationRules={[]}
                  keyboardType={InputKeyboardType.TEXT}
                  backgroundColor={colors.chineseBlack.color}
                  height={hp(20)}
                  multiline={true}
                />
              </View>
            );
          })}
        </ScrollView>
      </AnimatedView>
    );
  }
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.charlestonGrey.color,
    padding: hp(1.5),
    borderRadius: 10,
  },
  cardHeader: {
    ...fontConfig.default.circularStdBold,
    fontSize: 18,
    color: colors.white.color,
    marginBottom: hp(1),
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.eerieBlack.color,
    padding: hp(1.5),
    borderRadius: 10,
  },
  primaryTab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: hp(1),
    marginRight: hp(1),
    borderRadius: 10,
  },
  secondaryTab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: hp(1),
    borderRadius: 10,
  },
  tabText: {
    ...fontConfig.default.circularStdBold,
    color: colors.white.color,
    fontSize: 14,
  },
  form: { padding: hp(1.5) },
  button: {
    paddingVertical: hp(3),
    borderRadius: 10,
    marginVertical: hp(2),
  },
});
