import { FormKeys } from '@zonofi/seller-utilities';
import { widthPercentageToDPBoundsViewPort } from '@zonofi/shared';
import { FormValue, Inputs } from '@zonofi/zono-money-helpers';
import _, { cloneDeep } from 'lodash';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { widthPercentageToDP } from 'react-native-responsive-screen';
import RecordPaymentButton from '../record-payment-button/record-payment-button';
import { InputForm } from '@zonofi/shared';
import { useDispatch } from 'react-redux';
import {
  updateFormValid,
  updateManualPaymentForm,
} from '@zonofi/seller-rtk-store';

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
  const dispatch = useDispatch();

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
      <RecordPaymentButton
        formKey={formKey}
        navigate={navigate}
        isManualForm={manual}
        amountValid={manualValid}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  form: {
    flexDirection: 'column',
    paddingHorizontal: widthPercentageToDPBoundsViewPort(0.2),
  },
});
