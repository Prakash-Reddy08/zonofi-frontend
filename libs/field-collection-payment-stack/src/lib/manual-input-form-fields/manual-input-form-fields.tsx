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
import { cloneDeep } from 'lodash';
import React, { useState } from 'react';
import { Button, Platform, StyleSheet, View, Text } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import DateTimePicker from '@react-native-community/datetimepicker';

interface ManualInputFormFieldsProps {
  index: number;
  totalAmount: number;
}

export const ManualInputFormFields: React.FC<ManualInputFormFieldsProps> = ({
  index,
  totalAmount,
}) => {
  const [date, setDate] = useState(new Date(1598051730000));
  const [mode, setMode] = useState('date');
  const [show, setShow] = useState(false);

  const onChange = (event: any, selectedDate: any) => {
    const currentDate = selectedDate;
    setShow(false);
    setDate(currentDate);
  };
  const showMode = (currentMode: React.SetStateAction<string>) => {
    if (Platform.OS === 'android') {
      setShow(false);
      // for iOS, add a button that closes the picker
    }
    setMode(currentMode);
  };

  const showDatepicker = () => {
    showMode('date');
  };

  const dispatch = useDispatch();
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
    // {
    //   key: RecordPaymentInputFormKeys.CHQDAY,
    //   label: Strings.CHEQUE_DATE,
    //   initialValue: '',
    //   inputKeyBoardType: InputKeyboardType.PHONE,
    //   mask: 'DD/MM/YYYY',
    //   maskType: 'datetime',
    //   validationRules: [dateValidation],
    //   backgroundColor: colors.chineseBlack.color,
    //   cursorHidden: false,
    // },
    {
      key: RecordPaymentInputFormKeys.BANK_BRANCH_NAME,
      label: Strings.BANK_BRANCH_NAME,
      initialValue: '',
      validationRules: [valueRequired],
      backgroundColor: colors.chineseBlack.color,
      cursorHidden: false,
    },
    {
      key: RecordPaymentInputFormKeys.NOTES,
      label: Strings.NOTE,
      initialValue: '',
      validationRules: [],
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
            dispatch(updateManualPaymentForm(cloneDeep(values)));
            dispatch(
              updateFormValid(
                values.every((element) => {
                  return element?.isValid;
                })
              )
            );
          }}
        />
      }
      <View>
        <Button onPress={showDatepicker} title="Show date picker!" />
        <Text>selected: {date.toLocaleString()}</Text>
        {show && (
          <DateTimePicker
            testID="dateTimePicker"
            value={date}
            // mode="date"
            maximumDate={new Date(2300, 10, 20)}
            minimumDate={new Date(1950, 0, 1)}
            // mode={mode}
            // is24Hour={true}
            onChange={onChange}
          />
        )}
      </View>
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
      {
        <InputForm
          inputs={InputFormValues.filter(
            (x) => x.key === RecordPaymentInputFormKeys.NOTES
          )}
          onValuesChanged={(values) => {
            dispatch(updateManualPaymentForm(cloneDeep(values)));
            dispatch(
              updateFormValid(
                values.every((element) => {
                  return element?.isValid;
                })
              )
            );
          }}
        />
      }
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
