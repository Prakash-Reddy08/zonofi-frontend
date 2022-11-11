import React from 'react';
import { StyleSheet } from 'react-native';
import { Button, colors } from '@zonofi/field-collection-design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import {
  CheckOutType,
  getDefaultOnNull,
  getValueFromKey,
  ManualTabs,
  PaymentMode,
  RecordPaymentInputFormKeys,
  Strings,
} from '@zonofi/zono-money-helpers';
import {
  getAmountPaid,
  getManualFormSelectedTab,
  getManualFormValid,
  getManualPaymentForm,
  getSelectedCustomerInfo,
  getTeamMember,
  getUnpaidInvoiceItemArray,
  store,
  updateCheckOutType,
  updateOfflinePaymentDetails,
  updatePaymentRequestId,
  useRecordPaymentMutation,
  useAppSelector,
} from '@zonofi/zono-money-store';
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
      dispatch(updateCheckOutType(CheckOutType.OFFLINE));
      navigate();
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
            ? moment(
                getValueFromKey(RecordPaymentInputFormKeys.CHQDAY, formValues)
                  ?.value,
                'DD/MM/YYYY'
              )?.format('YYYY-MM-DD hh:mm')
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
      text={
        !response.isLoading
          ? Strings.COLLECT_PAYMENT
          : Strings.COLLECTING_PAYMENT
      }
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
      text={
        !response.isLoading
          ? Strings.COLLECT_PAYMENT
          : Strings.COLLECTING_PAYMENT
      }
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
