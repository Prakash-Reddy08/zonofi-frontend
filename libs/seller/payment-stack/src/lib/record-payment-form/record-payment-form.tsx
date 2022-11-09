import { FormKeys, InputFormValuesNote } from '@zonofi/seller-utilities';
import { widthPercentageToDPBoundsViewPort } from '@zonofi/shared';
import { FormValue, Inputs } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import RecordPaymentButton from '../record-payment-button/record-payment-button';
import { InputForm } from '@zonofi/shared';

interface RecordPaymentFormProps {
  inputs: Inputs[];
  formKey: FormKeys;
  navigate: () => void;
  manual?: boolean;
  manualValid?: boolean;
}

export const RecordPaymentForm: React.FC<RecordPaymentFormProps> = ({
  inputs,
  navigate,
  formKey,
  manual = false,
  manualValid = true,
}) => {
  const fullWidth = widthPercentageToDP(manual ? 95 : 100);
  const defaultFormValues = () => {
    const formValues: FormValue[] = [];
    inputs.forEach((value) => {
      if (value.key) {
        formValues.push({
          key: value.key,
          value: undefined,
          isValid: _.isEmpty(value.validationRules),
        });
      }
    });
    return formValues;
  };
  const [formValues, setFormValues] = React.useState<FormValue[]>(
    defaultFormValues()
  );
  const [isFormValid, setIsFormValid] = React.useState<boolean>(false);

  return (
    <View
      style={[
        styles.form,
        {
          width: fullWidth,
        },
      ]}
    >
      <InputForm
        inputs={inputs}
        values={formValues}
        onValuesChanged={(values) => {
          setFormValues(values);
          setIsFormValid(
            values.every((element) => {
              return element.isValid;
            })
          );
        }}
      />
      <RecordPaymentButton
        formKey={formKey}
        navigate={navigate}
        isValid={isFormValid}
        formValues={formValues}
        isManualForm={manual}
        amountValid={manualValid}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    flexDirection: 'column',
    // width: '99%',
    paddingHorizontal: widthPercentageToDPBoundsViewPort(0.2),
  },
});
