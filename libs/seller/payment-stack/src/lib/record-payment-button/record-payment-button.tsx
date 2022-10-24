import { Button } from '@zonofi/seller-design-system';
import {
  addQRImage,
  getAmountToPay,
  getCustomerInvoiceItemData,
  getUnpaidInvoicesItems,
  showToast,
  updatePaymentRequestId,
  useCreatePaymentWithOutTokenMutation,
  useRecordPaymentMutation,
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
  PaymentProvider,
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
}

export const RecordPaymentButton: React.FC<RecordPaymentButtonProps> = ({
  formKey,
  formValues,
  navigate,
  isValid,
}) => {
  const [post, response] = useRecordPaymentMutation();
  const dispatch = useDispatch();
  const customerItem = useAppSelector(getCustomerInvoiceItemData);
  const amountToPay = useAppSelector(getAmountToPay);
  const clearedInvoices = useAppSelector(getUnpaidInvoicesItems);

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
    console.log(response, 'RESPO123');
    if (
      response.isSuccess &&
      !_.isNil(
        response.data

        // response.data?.qrImage,
        // response.data.paymentRequestId,
      )
    ) {
      // if (response.data.qrImage) {
      //   dispatch(addQRImage(response.data.qrImage));
      //   dispatch(
      //     updatePaymentRequestId(
      //       response.data.paymentRequestId
      //     )
      //   );
      navigate();
      // }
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

  return (
    <View style={styles.buttonContainer}>
      <Button
        variant={'gradient'}
        text={Strings.RECORD_PAYMENT}
        onPress={onCollectPayment}
        isLoading={response?.isLoading}
        disabled={!isValid}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: { paddingVertical: hvp(10) },
});

export default RecordPaymentButton;
