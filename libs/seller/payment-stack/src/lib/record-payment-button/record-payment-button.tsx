import { useBottomSheetModal } from '@gorhom/bottom-sheet';
import { Button } from '@zonofi/seller-design-system';
import {
  addQRImage,
  getAmountToPay,
  getCustomerInvoiceItemData,
  getSelectedInvoicesItems,
  showToast,
  updatePaymentMode,
  updatePaymentRequestId,
  useRecordPaymentMutation,
  PaymentMode as Mode,
} from '@zonofi/seller-rtk-store';
import { FormKeys, Strings, useAppSelector } from '@zonofi/seller-utilities';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';
import {
  areNil,
  ErrorVariants,
  FormValue,
  getDefaultOnNull,
  getValueFromKey,
  PaymentMode,
  RecordPaymentInputFormKeys,
} from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface RecordPaymentButtonProps {
  formKey: FormKeys;
  formValues: FormValue[];
  navigate: () => void;
  isValid: boolean;
  isManualForm: boolean;
  amountValid: boolean;
}

export const RecordPaymentButton: React.FC<RecordPaymentButtonProps> = ({
  formKey,
  formValues,
  navigate,
  isValid,
  isManualForm,
  amountValid,
}) => {
  const [post, response] = useRecordPaymentMutation();
  const dispatch = useDispatch();
  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  const amountToPay = useAppSelector(getAmountToPay);
  const clearedInvoices = useAppSelector(getSelectedInvoicesItems);
  const { dismiss } = useBottomSheetModal();

  const onCollectPayment = () => {
    if (customerItem.sellerWorkspaceId && customerItem.inviteId) {
      post({
        sellerWorkspaceId: customerItem.sellerWorkspaceId,
        inviteId: customerItem.inviteId,
        paymentDate: moment().format('YYYY-MM-DD'),
        paymentMode: !(formKey === FormKeys.ChequeForm)
          ? PaymentMode.CASH
          : PaymentMode.CHEQUE,
        amountPaid: amountToPay,
        currencyCode: 'INR',
        instrumentNumber:
          formKey === FormKeys.ChequeForm && !_.isEmpty(formValues)
            ? getValueFromKey(RecordPaymentInputFormKeys.CHQNUMBER, formValues)
                ?.value
            : '',
        instrumentDate:
          formKey === FormKeys.ChequeForm && !_.isEmpty(formValues)
            ? getValueFromKey(RecordPaymentInputFormKeys.CHQDAY, formValues)
                ?.value
            : '',
        bankName:
          formKey === FormKeys.ChequeForm && !_.isEmpty(formValues)
            ? getValueFromKey(
                RecordPaymentInputFormKeys.BANK_BRANCH_NAME,
                formValues
              )?.value
            : '',
        narration: getDefaultOnNull(
          getValueFromKey(RecordPaymentInputFormKeys.NOTES, formValues)?.value
        ),
        invoice: clearedInvoices.map((x) => {
          return { docNumber: x.docNumber };
        }),
        automatedInvoiceClearance: true,
      });
    }
  };

  useEffect(() => {
    console.log(response, 'response');
    if (response.isSuccess && !_.isNil(response.data)) {
      dispatch(updatePaymentMode(Mode.OFFLINE));
      dispatch(updatePaymentRequestId(response?.data?.id ?? ''));
      dismiss();
      navigate();
    } else if (response.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: response?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [response]);

  const isValidPayment = () => {
    if (isManualForm)
      if (formKey === FormKeys.CashForm) return amountValid;
      else return amountValid && isValid;
    else if (formKey === FormKeys.ChequeForm) return isValid;
    else return true;
  };

  return (
    <View style={styles.buttonContainer}>
      <Button
        variant={isValidPayment() ? 'gradient' : 'plain'}
        text={Strings.RECORD_PAYMENT}
        onPress={onCollectPayment}
        isLoading={response?.isLoading}
        disabled={!isValidPayment()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: { paddingVertical: hvp(10) },
});

export default RecordPaymentButton;
