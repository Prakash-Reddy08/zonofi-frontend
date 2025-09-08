import { PlanCard } from './plan-card';
import React from 'react';
import './payment-failed.scss';
import { ZoButton } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import { Plan, AvailableCurrency } from './hooks/use-payment-modal';
import { updateIsPaymentModalOpen, dispatch } from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';
interface PaymentFailedProps {
  plan: Plan;
  currency: AvailableCurrency;
  setCurrentScreen: React.Dispatch<React.SetStateAction<string>>;
}

export const PaymentFailed: React.FC<PaymentFailedProps> = ({
  plan,
  currency,
  setCurrentScreen,
}) => {
  const navigate = useNavigate();
  const formattedPrice =
    currency === 'INR'
      ? `₹${plan.priceINR.toLocaleString()}`
      : `$${(plan.priceINR / 80).toLocaleString()}`;

  return (
    <div className="payment-failed-modal">
      <div className="header primary-font-bold">Payment Failed</div>
      <div className="content">
        <PlanCard
          plan={plan}
          isSuccess={false}
          price={formattedPrice}
          onChangePlan={() => {
            setCurrentScreen('planSelection');
          }}
        />
        <div className="failed-info">
          <img width={200} src={SHARED_SVGS.ConnectError} alt="" />
          <div className="failed-text">
            <div
              className="primary-font-semibold"
              style={{ paddingBottom: '4px' }}
            >
              Payment Failed!
            </div>
            <div
              className="primary-font-semibold"
              style={{ fontSize: '14px', color: '#595959' }}
            >
              We couldn't process your payment.
            </div>
            <div
              className="payment-failed-error-container primary-font-regular"
              style={{ fontSize: '14px', color: '#595959', lineHeight: '20px' }}
            >
              Check your connection, payment details, or try another method.
              Contact support if it persists.
            </div>
          </div>
          <ZoButton
            label={'Retry Payment'}
            onClick={() => {
              setCurrentScreen('planSelection');
            }}
            className="payment-failed-setup-btn"
          />
          <ZoButton
            label={'Continue Without Payment'}
            onClick={() => {
              navigate(ALL_ROUTES.CAMPAIGN_JTBD_TYPE_SELECTION_PAGE.path);
              dispatch(updateIsPaymentModalOpen(false));
            }}
            variant={'secondary'}
            className="payment-failed-explore-btn"
          />
        </div>
      </div>
    </div>
  );
};
