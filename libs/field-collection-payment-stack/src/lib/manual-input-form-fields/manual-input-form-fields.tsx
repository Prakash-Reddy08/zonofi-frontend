import {
  FloatingLabelInput,
  fontConfig,
  InputForm,
} from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import {
  chequeNumberValidate,
  dateValidation,
  InputKeyboardType,
  Inputs,
  RecordPaymentInputFormKeys,
  Strings,
  valueRequired,
} from '@zonofi/helpers';
import { updateFormValid, updateManualPaymentForm } from '@zonofi/store';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

interface ManualInputFormFieldsProps {
  index: number;
  totalAmount: number;
}

export const ManualInputFormFields: React.FC<ManualInputFormFieldsProps> = ({
  index,
  totalAmount,
}) => {

  const dispatch = useDispatch();

  useEffect(() => {
    // Just to Reset Values on load
    dispatch(updateFormValid(false));
    dispatch(updateManualPaymentForm([]))
  },[])

  const InputFormValues: Inputs[] = [
    {
      key: RecordPaymentInputFormKeys.CHQNUMBER,
      label: Strings.CHEQUE_NUMBER,
      initialValue: '',
      validationRules: [chequeNumberValidate],
      mask: '999999',
      inputKeyBoardType: InputKeyboardType.PHONE,
      maxLength: 6,
      backgroundColor: colors.chineseBlack.color,
      cursorHidden: false,
    },
    {
      key: RecordPaymentInputFormKeys.CHQDAY,
      label: Strings.CHEQUE_DATE,
      initialValue: '',
      inputKeyBoardType: InputKeyboardType.PHONE,
      mask: 'DD/MM/YYYY',
      maskType: 'datetime',
      validationRules: [dateValidation],
      backgroundColor: colors.chineseBlack.color,
      cursorHidden: false,
    },
    {
      key: RecordPaymentInputFormKeys.BANK_BRANCH_NAME,
      label: Strings.BANK_BRANCH_NAME,
      initialValue: '',
      validationRules: [valueRequired],
      backgroundColor: colors.chineseBlack.color,
      cursorHidden: false,
    },
  ];

  return index === 1 ? (
    <View style={styles.form}>
      <FloatingLabelInput
        mode="flat"
        label={Strings.AMOUNT}
        prefixText={Strings.RUPEE_SIGN}
        disabled={true}
        initialValue={totalAmount.toLocaleString()}
        outlineColor={colors.chineseBlack.color}
        validationRules={[]}
        keyboardType={InputKeyboardType.PHONE}
        backgroundColor={colors.chineseBlack.color}
      />
      {
        <InputForm
          inputs={InputFormValues}
          onValuesChanged={(values) => {
            values.map((v) => v?.isValid).reduce((p, c) => p && c) &&
              dispatch(updateManualPaymentForm(values));
            dispatch(
              updateFormValid(
                values.every((element) => {
                  return element.isValid;
                })
              )
            );
          }}
        />
      }

      <FloatingLabelInput
        mode="flat"
        label={Strings.NOTE}
        placeholder={''}
        initialValue={''}
        outlineColor={colors.chineseBlack.color}
        validationRules={[]}
        keyboardType={InputKeyboardType.TEXT}
        backgroundColor={colors.chineseBlack.color}
        height={hp(12)}
        multiline={true}
        cursorHidden={false}
      />
    </View>
  ) : (
    <View style={styles.form}>
      <FloatingLabelInput
        mode="flat"
        label={Strings.AMOUNT}
        prefixText={Strings.RUPEE_SIGN}
        disabled={true}
        initialValue={totalAmount.toLocaleString()}
        outlineColor={colors.chineseBlack.color}
        validationRules={[valueRequired]}
        keyboardType={InputKeyboardType.PHONE}
        backgroundColor={colors.chineseBlack.color}
      />

      <FloatingLabelInput
        mode="flat"
        label={Strings.NOTE}
        placeholder={''}
        initialValue={''}
        outlineColor={colors.chineseBlack.color}
        validationRules={[]}
        keyboardType={InputKeyboardType.TEXT}
        backgroundColor={colors.chineseBlack.color}
        height={hp(12)}
        multiline={true}
        cursorHidden={false}
      />
    </View>
  );
};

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
