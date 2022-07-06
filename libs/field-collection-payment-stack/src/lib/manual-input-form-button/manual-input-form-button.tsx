import React from 'react';
import { StyleSheet } from 'react-native';
import { Button } from '@zonofi/field-collection-design-system';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import {
  getDefaultOnNull,
  getValueFromKey,
  ManualTabs,
  PaymentMode,
  RecordPaymentInputFormKeys,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';
import {
  getManualFormSelectedTab,
  getManualFormValid,
  getManualPaymentForm,
  getSelectedCustomerInfo,
  getTeamMember,
  getUnpaidInvoiceItemArray,
  store,
  useRecordPaymentMutation,
} from '@zonofi/store';
import moment from 'moment';
import _ from 'lodash';

interface ManualInputFormButtonProps {
  navigate: () => void;
}
export const ManualInputFormButton: React.FC<ManualInputFormButtonProps> = ({
  navigate,
}) => {
  const isValid = useAppSelector(getManualFormValid);
  const formValues = getManualPaymentForm(store.getState());
  const clearedInvoices = useAppSelector(getUnpaidInvoiceItemArray);
  const selectedTab = useAppSelector(getManualFormSelectedTab);
  const teamMember = getTeamMember(store.getState());
  const selectedCustomerInfo = getSelectedCustomerInfo(store.getState());
  const [post, response] = useRecordPaymentMutation();

  React.useEffect(() => {
    if (response.isSuccess) {
      navigate();
    }
  }, [response]);

  const getMode = () => {
    return selectedTab === ManualTabs.CHQ ? true : false;
  };

  const totalAmount = !_.isEmpty(clearedInvoices)
    ? clearedInvoices.map((val) => val.invoiceAmount).reduce((p, c) => p + c)
    : 0;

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
          getMode() && _.isEmpty(formValues)
            ? getValueFromKey(RecordPaymentInputFormKeys.CHQNUMBER, formValues)
                ?.value
            : '',
        instrumentDate:
          getMode() && _.isEmpty(formValues)
            ? getValueFromKey(RecordPaymentInputFormKeys.CHQDAY, formValues)
                ?.value
            : '',
        bankName:
          getMode() && _.isEmpty(formValues)
            ? getValueFromKey(
                RecordPaymentInputFormKeys.BANK_BRANCH_NAME,
                formValues
              )?.value
            : '',
        invoice: clearedInvoices.map((x) => {
          return { docNumber: x.docNumber };
        }),
        automatedInvoiceClearance: false,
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
      style={styles.button}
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
