import { AvailableCurrency, Plan } from './hooks/use-payment-modal';
import { PlanCard } from './plan-card';
import React from 'react';
import './payment-success.scss';
import { ZoButton } from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';
import { updateIsPaymentModalOpen, dispatch } from '@zonofi/seller-rtk-store';
interface PaymentSuccessProps {
  plan: Plan;
  currency: AvailableCurrency;
  onSetupWaba: () => void;
}

export const PaymentSuccess: React.FC<PaymentSuccessProps> = ({
  plan,
  currency,
  onSetupWaba,
}) => {
  const formattedPrice =
    currency === 'INR'
      ? `₹${plan.priceINR.toLocaleString()}`
      : `$${(plan.priceINR / 80).toLocaleString()}`;
  const navigate = useNavigate();
  return (
    <div className="payment-success-modal">
      <div className="header primary-font-bold">Payment Completed</div>
      <div className="content">
        <PlanCard plan={plan} isSuccess price={formattedPrice} />
        <div className="success-info">
          <img
            width={194}
            src="https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/success.gif"
            alt=""
          />
          <div className="success-text">
            <div className="primary-font-semibold">Payment Successful!</div>
            <div style={{ fontSize: '14px', color: '#595959' }}>
              <span className="primary-font-regular">
                Thank you for your payment of {formattedPrice}.{' '}
              </span>
              <br />
              <span className="primary-font-semibold">
                Your {plan.name} plan has been activated and is now live from
                today.
              </span>
            </div>
          </div>
          <ZoButton
            label={'Setup WhatsApp Business Account (WABA)'}
            onClick={() => {
              onSetupWaba();
            }}
            className="payment-success-setup-btn"
          />
          <ZoButton
            label={'Explore the Simulator'}
            onClick={() => {
              dispatch(updateIsPaymentModalOpen(false));
              navigate(ALL_ROUTES.CAMPAIGN_JTBD_TYPE_SELECTION_PAGE.path);
            }}
            variant={'secondary'}
            className="payment-success-explore-btn"
          />
        </div>
      </div>
    </div>
  );
};
