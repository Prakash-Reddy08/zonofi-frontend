import { Plan } from '@zonofi/seller-rtk-store';
import './plan-card.scss';
import React from 'react';
import { useGetPlansData } from '@zonofi/seller-utilities';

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
  const { getPlansIcon, isEnterprisePlan } = useGetPlansData();

  return (
    <div className={`payment-plan-card ${plan.suggested ? 'suggested' : ''}`}>
      {plan.suggested && !isSuccess && (
        <div className="payment-suggested-badge primary-font-regular">
          Suggested
        </div>
      )}
      <img
        className="payment-plan-icon"
        src={getPlansIcon(plan.plan_code)}
        alt=""
      />
      <div className="payment-plan-details">
        <h4 className="primary-font-semibold">{plan.name}</h4>
        <p className="primary-font-regular">{plan.description}</p>
        <div className="payment-plan-price">
          {isEnterprisePlan(plan.plan_code) ? (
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
