import { Plan } from './hooks/use-payment-modal';
import './plan-card.scss';
import React from 'react';
interface PlanCardProps {
  plan: Plan;
  isSuccess: boolean;
  price: string;
  onChangePlan?: () => void;
}
export const PlanCard: React.FC<PlanCardProps> = ({
  plan,
  isSuccess,
  price,
  onChangePlan,
}) => {
  return (
    <div className={`payment-plan-card ${plan.suggested ? 'suggested' : ''}`}>
      {plan.suggested && !isSuccess && (
        <div className="payment-suggested-badge primary-font-regular">
          Suggested
        </div>
      )}
      <img className="payment-plan-icon" src={plan.icon} alt="" />
      <div className="payment-plan-details">
        <h4 className="primary-font-semibold">{plan.name}</h4>
        <p className="primary-font-regular">{plan.description}</p>
        <div className="payment-plan-price">
          {plan.id === 'corporate' ? (
            <div className="primary-font-bold">Set Up + Monthly Fee</div>
          ) : (
            <div className="primary-font-bold">
              <span className="payment-plan-price-value"></span>
              {price}{' '}
              <span className="primary-font-regular payment-plan-price-month">
                /month
              </span>
            </div>
          )}
        </div>
      </div>
      <div className="payment-plan-card-bottom">
        {isSuccess ? (
          <div className="payment-live-now primary-font-regular">Live Now</div>
        ) : (
          <div
            className="payment-change-plan primary-font-regular"
            onClick={onChangePlan}
            style={{ cursor: 'pointer' }}
          >
            Change Plan
          </div>
        )}
      </div>
    </div>
  );
};
