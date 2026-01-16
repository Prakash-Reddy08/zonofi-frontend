import React from 'react';
import { NetworkStatus, PaymentCard, CommonButton } from '@zonofi/seller-hub';
import {
  useAppSelector,
  getSelectedItems,
  Payment,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';
import { ScreenWrapper } from '../layout';
import './daybook-screen-payment-selected.scss';

export const DaybookScreenPaymentSelected: React.FC = () => {
  const navigate = useNavigate();
  const selectedPayment = useAppSelector(getSelectedItems);

  const onSendPress = () => {};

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
            onPress={onSendPress}
            spinnerColor="white"
            buttonStyle="view-selected-payment-footer--button"
          />
        </div>
      )}
    </>
  );
};
