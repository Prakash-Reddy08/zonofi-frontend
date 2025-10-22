import { SHARED_PNGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import {
  dispatch,
  updateChosenPlanInMyAccount,
  updateIsPaymentModalOpen,
  updateOverlay,
  Plan,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import './PlanSelection.scss';
import { getAmountByCurrencyCode } from '@zonofi/common';

interface IPlanSelectionProps {
  plans: Plan[];
  getPlansIcon: (plan: string) => string;
  currency: string;
  isEnterprisePlan: (plan: string) => boolean;
  isEntrepreneurPlan: (plan: string) => boolean;
}

const PlanSelection: React.FC<IPlanSelectionProps> = ({
  plans,
  getPlansIcon,
  currency,
  isEnterprisePlan,
  isEntrepreneurPlan,
}) => {
  return (
    <div className="plan-content">
      <div className="plan-content-top-in-my-account">
        <div className="pricing-modal-header">
          <h2 className="pricing-header-text">
            Simple pricing. Single product. Unlimited users
          </h2>
        </div>
        {/* <div className="plans-grid"> */}
        {plans.map((plan, index) => (
          <div
            key={plan.plan_code}
            className={`plan-card-in-my-account ${
              index === 0 ? 'suggested' : ''
            }`}
          >
            {index === 0 && (
              <div className="suggested-badge primary-font-regular">
                Suggested
              </div>
            )}

            <div className="plan-items-layout">
              <img
                className="plan-icon-in-my-account"
                src={getPlansIcon(plan.plan_code)}
                alt=""
              />

              <div className="plan-details">
                <h4 className="primary-font-semibold">{plan.name}</h4>
                <p className="primary-font-regular">{plan.description}</p>
                <div className="plan-price">
                  {isEnterprisePlan(plan.plan_code) ? (
                    <div className="setup-fee-text">Set Up + Monthly Fee</div>
                  ) : (
                    <div className="price-text">
                      {getAmountByCurrencyCode(plan.recurring_price, currency)}
                      <span className="price-per-month primary-font-regular">
                        /month
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="plan-card-bottom">
              {isEnterprisePlan(plan.plan_code) ? (
                <div className="primary-font-regular plan-card-bottom-extra-details">
                  <p>Avg ₹2.5/ conversation</p>
                  <p>Customer workflow/integration</p>
                  <p>Implementation support</p>
                </div>
              ) : null}
              {isEntrepreneurPlan(plan.plan_code) ? null : (
                <ZoButton
                  label={
                    isEnterprisePlan(plan.plan_code)
                      ? 'Contact Us'
                      : 'Choose This Plan'
                  }
                  onClick={() => {
                    dispatch(updateOverlay(true));
                    dispatch(updateIsPaymentModalOpen(true));
                    dispatch(updateChosenPlanInMyAccount(plan));
                  }}
                  variant="primary"
                  className={`plan-btn ${index === 0 ? 'btn-suggested' : ''}`}
                />
              )}
            </div>
          </div>
        ))}
        {/* </div> */}
        <div className="additional-info-in-my-account">
          <div className="info-item right-bordered-in-my-account">
            <img
              className="info-icon"
              width={32}
              alt=""
              src={SHARED_PNGS.RupeeImg}
            />
            <div>
              <span className="info-text-bold">
                *Additional usage billed{' '}
                {getAmountByCurrencyCode(currency === 'INR' ? 10 : 1, currency)}
                / active customer/month.{' '}
              </span>
              <a
                href="https://www.zotok.ai/fairusagepolicy"
                className="primary-font-regular"
              >
                Fair usage policy apply
              </a>
            </div>
          </div>

          <div className="info-item right-bordered-in-my-account">
            <img
              className="info-icon"
              width={32}
              alt=""
              src={SHARED_PNGS.FreeImg}
            />
            <div className="info-text">
              <span className="info-text-bold">
                WABA set up charges - zero.
              </span>{' '}
              Facebook / Meta charges on Actuals.
            </div>
          </div>

          <div className="info-item">
            <img
              className="info-icon"
              width={32}
              alt=""
              src={SHARED_PNGS.CalendarImg}
            />
            <div className="info-text">
              Monthly billing starts 15 day after payment.{' '}
              <strong className="info-text-bold">
                No questions asked refund within this period.
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanSelection;
