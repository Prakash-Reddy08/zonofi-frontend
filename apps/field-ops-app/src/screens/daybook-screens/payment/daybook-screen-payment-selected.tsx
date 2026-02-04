import React, { useMemo } from 'react';
import {
  NetworkStatus,
  PaymentCard,
  CommonButton,
  BottomModal,
  SendInvoiceSuccessDrawer,
  FIELD_OPS_ROUTES,
  useSendPayment,
} from '@zonofi/seller-hub';
import {
  useAppSelector,
  getSelectedItems,
  Payment,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';
import { ScreenWrapper } from '../../layout';
import './daybook-screen-payment-selected.scss';

export const DaybookScreenPaymentSelected: React.FC = () => {
  const navigate = useNavigate();
  const selectedPayment = useAppSelector(getSelectedItems);

  const payments = useMemo(
    () =>
      selectedPayment?.map((item) => ({
        id: item.id,
        inviteId: item.inviteId,
        amountPaid: item.amountPaid,
        paymentDate: item.paymentDate,
        paymentRefCode: item.paymentRefCode,
        paymentMode: item.paymentMode,
        invoices: item.invoices,
      })) ?? [],
    [selectedPayment]
  );

  const { sendPayment, isLoading, showSuccessModal, onSuccessClose } =
    useSendPayment(payments, () => navigate(FIELD_OPS_ROUTES.PAYMENT));

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Send Payment',
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
          ],
        }}
      >
        <div className="view-selected-payment">
          {selectedPayment?.map((payment: Payment) => {
            return <PaymentCard key={payment.id} item={payment} />;
          })}
        </div>
      </ScreenWrapper>
      {selectedPayment.length > 0 && (
        <div className="view-selected-payment-footer">
          <CommonButton
            text={'Send'}
            onPress={sendPayment}
            loading={isLoading}
            spinnerColor="white"
            buttonStyle="view-selected-payment-footer--button"
            spinnerSize={20}
          />
        </div>
      )}
      <BottomModal
        children={
          <SendInvoiceSuccessDrawer
            successHeading={'Payment Sent Successfully!'}
            successDescription={`${selectedPayment?.length} Payment${
              selectedPayment?.length > 1 ? 's have' : ' has'
            } been sent successfully`}
          />
        }
        isVisible={showSuccessModal}
        onLeftAction={onSuccessClose}
        showHeader={false}
        showDivider={false}
      />
    </>
  );
};
