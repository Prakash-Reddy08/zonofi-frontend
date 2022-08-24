import React from 'react';
import { StyleSheet } from 'react-native';
import { Button, colors } from '@zonofi/field-collection-design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import {
  ErrorVariants,
  getDefaultOnNull,
  getValueFromKey,
  ManualTabs,
  PaymentMode,
  RecordPaymentInputFormKeys,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import {
  getAmountPaid,
  getManualFormSelectedTab,
  getManualFormValid,
  getManualPaymentForm,
  getSelectedCustomerInfo,
  getTeamMember,
  getUnpaidInvoiceItemArray,
  showToast,
  store,
  updateOfflinePaymentDetails,
  updatePaymentRequestId,
  useRecordPaymentMutation,
} from '@zonofi/store';
import moment from 'moment';
import _ from 'lodash';
import { useDispatch } from 'react-redux';

interface ManualInputFormButtonProps {
  navigate: () => void;
}
export const ManualInputFormButton: React.FC<ManualInputFormButtonProps> = ({
  navigate,
}) => {
  const isValid = useAppSelector(getManualFormValid);
  const formValues = useAppSelector(getManualPaymentForm);
  const clearedInvoices = useAppSelector(getUnpaidInvoiceItemArray);
  const selectedTab = useAppSelector(getManualFormSelectedTab);
  const teamMember = getTeamMember(store.getState());
  const selectedCustomerInfo = getSelectedCustomerInfo(store.getState());
  const [post, response] = useRecordPaymentMutation();
  const dispatch = useDispatch();
  React.useEffect(() => {
    if (response.isSuccess && !_.isUndefined(response?.data?.id)) {
      dispatch(
        updateOfflinePaymentDetails({
          paymentDate: response?.data?.paymentDate,
          paymentId: response?.data?.paymentRefCode,
        })
      );
      dispatch(updatePaymentRequestId(response?.data?.id));
      navigate();
    }

    if (response.isError) {
      if (response.error) {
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
    }
  }, [response]);

  const getMode = () => {
    return selectedTab === ManualTabs.CHQ ? true : false;
  };
  const totalAmount = useAppSelector(getAmountPaid);

  const handlePayment = () => {
    if (teamMember?.senderWorkspace.id && selectedCustomerInfo?.inviteId) {
      post({
        sellerWorkspaceId: teamMember?.senderWorkspace.id,
        inviteId: selectedCustomerInfo?.inviteId,
        paymentDate: moment().format('YYYY-MM-DD'),
        paymentMode: !getMode() ? PaymentMode.CASH : PaymentMode.CHEQUE,
        amountPaid: totalAmount,
        currencyCode: 'INR',
        instrumentNumber:
          getMode() && !_.isEmpty(formValues)
            ? getValueFromKey(RecordPaymentInputFormKeys.CHQNUMBER, formValues)
                ?.value
            : '',
        instrumentDate:
          getMode() && !_.isEmpty(formValues)
            ? getValueFromKey(RecordPaymentInputFormKeys.CHQDAY, formValues)
                ?.value
            : '',
        bankName:
          getMode() && !_.isEmpty(formValues)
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
        teamMemberId: getDefaultOnNull(teamMember?.teamInviteId),
      });
    }
  };

  return getMode() ? (
    <Button
      text={Strings.COLLECT_PAYMENT}
      isLoading={response.isLoading}
      variant={isValid ? 'gradient' : 'plain'}
      disabled={!isValid}
      style={[
        styles.button,
        !isValid && { backgroundColor: colors.charlestonGrey.color },
      ]}
      onPress={handlePayment}
    />
  ) : (
    <Button
      text={Strings.COLLECT_PAYMENT}
      isLoading={response.isLoading}
      variant="gradient"
      disabled={response.isLoading}
      style={styles.button}
      onPress={handlePayment}
    />
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: hp(3),
    borderRadius: 10,
    marginVertical: hp(2),
  },
});

export default ManualInputFormButton;
