import { useBottomSheetModal } from '@gorhom/bottom-sheet';
import { Button } from '@zonofi/seller-design-system';
import {
  getAmountToPay,
  getCustomerInvoiceItemData,
  getSelectedInvoicesItems,
  showToast,
  updatePaymentMode,
  updatePaymentRequestId,
  useRecordPaymentMutation,
  PaymentMode as Mode,
  getPaymentDate,
  getManualPaymentForm,
  getManualFormValid,
} from '@zonofi/seller-rtk-store';
import {
  FormKeys,
  getFormattedDate,
  Strings,
  useAppSelector,
} from '@zonofi/seller-utilities';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';
import {
  ErrorVariants,
  getDefaultOnNull,
  getValueFromKey,
  PaymentMode,
  RecordPaymentInputFormKeys,
} from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface RecordPaymentButtonProps {
  formKey: FormKeys;
  navigate: () => void;
  isManualForm: boolean;
  amountValid: boolean;
}

export const RecordPaymentButton: React.FC<RecordPaymentButtonProps> = ({
  formKey,
  navigate,
  isManualForm,
  amountValid,
}) => {
  const formValues = useAppSelector(getManualPaymentForm);
  const isValid = useAppSelector(getManualFormValid);

  const [post, response] = useRecordPaymentMutation();
  const dispatch = useDispatch();
  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  const amountToPay = useAppSelector(getAmountToPay);
  const clearedInvoices = useAppSelector(getSelectedInvoicesItems);
  const { dismiss } = useBottomSheetModal();
  const date = useAppSelector(getPaymentDate);
  const onCollectPayment = () => {
    if (customerItem.sellerWorkspaceId && customerItem.inviteId) {
      post({
        sellerWorkspaceId: customerItem.sellerWorkspaceId,
        inviteId: customerItem.inviteId,
        paymentDate: getFormattedDate(date, 'date-time-query'),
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
