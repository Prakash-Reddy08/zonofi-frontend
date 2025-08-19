import { SHARED_PNGS } from '@zonofi/shared';
import { ZoButton, ZoSelect } from '@zonofi/zo-components';
import {
  dispatch,
  getWorkspaceId,
  updateChosenPlanInMyAccount,
  updateIsPaymentModalOpen,
  updateOverlay,
  useAppSelector,
  useLazyGetBillingAndPlanDetailsQuery,
  useLazyGetBusinessPlanDetailsQuery,
} from '@zonofi/seller-rtk-store';
import * as React from 'react';
import './PlanSelection.scss';
import { PlanAndSubscriptionDetails } from '../../../../rtk-store/src/lib/workspace/model';

interface IPlanSelectionProps {
  getCreditAndBillilngAPIResponse: ReturnType<
    typeof useLazyGetBillingAndPlanDetailsQuery
  >[1];
}

interface Plan {
  id: string;
  name: string;
  description: string;
  customers: string;
  priceINR: number;
  priceUSD: number;
  icon: string;
  suggested?: boolean;
  discount?: string;
  planCode?: string;
}

interface Feature {
  icon: string;
  title: string;
  description?: string;
}

const features: Feature[] = [
  {
    icon: SHARED_PNGS.CampaignImg,
    title: 'Campaigns',
  },
  {
    icon: SHARED_PNGS.BotImg,
    title: 'Gen AI Bot Replies',
  },
  {
    icon: SHARED_PNGS.InvoiceImg,
    title: 'Invoices',
  },
  {
    icon: SHARED_PNGS.PaymentImg,
    title: 'Payments',
  },
];

export const plans: Plan[] = [
  {
    id: 'entrepreneur',
    name: 'Entrepreneur',
    description: '0 - 500 Active Customers',
    customers: '0-500',
    priceINR: 5000,
    priceUSD: 60,
    icon: SHARED_PNGS.BusinessmanSolvingCustomrDoubts,
  },
  {
    id: 'small-business',
    name: 'Small Business',
    description: '<2000 Active customers',
    customers: '<2000',
    priceINR: 15000,
    priceUSD: 180,
    icon: SHARED_PNGS.StreetCoffeeStall,
    suggested: true,
  },
  {
    id: 'mid-size',
    name: 'Mid Size Business',
    description: '<4000 Active customers',
    customers: '<4000',
    priceINR: 25000,
    priceUSD: 300,
    icon: SHARED_PNGS.Shop,
  },
  {
    id: 'corporate',
    name: 'Corporate',
    description: 'Large active customers base',
    customers: 'Large base',
    priceINR: 0,
    priceUSD: 0,
    icon: SHARED_PNGS.WareHouse,
    discount: '15% Discount on annual payment',
  },
];

const formatPrice = (priceINR: number, priceUSD: number) => {
  const price = priceINR;
  const symbol = '₹';
  return `${symbol}${price.toLocaleString()}`;
};

const PlanSelection: React.FunctionComponent<IPlanSelectionProps> = ({
  getCreditAndBillilngAPIResponse,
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
            key={plan.id}
            className={`plan-card-in-my-account ${
              index === 0 ? 'suggested' : ''
            }`}
          >
            {index === 0 && (
              <div className="suggested-badge primary-font-regular">
                Suggested
              </div>
            )}

            {/* {plan.discount && (
              <div className="discount-badge primary-font-regular">
                {plan.discount}
              </div>
            )} */}
            <div className="plan-items-layout">
              <img className="plan-icon-in-my-account" src={plan.icon} alt="" />

              <div className="plan-details">
                <h4 className="primary-font-semibold">{plan.name}</h4>
                <p className="primary-font-regular">{plan.description}</p>
                <div className="plan-price">
                  {plan.id === 'corporate' ? (
                    <div className="setup-fee-text">Set Up + Monthly Fee</div>
                  ) : (
                    <div className="price-text">
                      {formatPrice(plan.priceINR, plan.priceUSD)}
                      <span className="price-per-month primary-font-regular">
                        /month
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="plan-card-bottom">
              {plan.id === 'corporate' ? (
                <div className="primary-font-regular plan-card-bottom-extra-details">
                  <p>Avg ₹2.5/ conversation</p>
                  <p>Customer workflow/integration</p>
                  <p>Implementation support</p>
                </div>
              ) : null}
              {plan.name === 'entrepreneur' ? null : (
                <ZoButton
                  label={
                    plan.id === 'corporate' ? 'Contact Us' : 'Choose This Plan'
                  }
                  onClick={() => {
                    dispatch(updateOverlay(true));
                    dispatch(updateIsPaymentModalOpen(true));
                    dispatch(
                      updateChosenPlanInMyAccount({
                        id: plan.id,
                        name: plan.name,
                        description: plan.description,
                        customers: plan.customers,
                        priceINR: plan.priceINR,
                        priceUSD: plan.priceUSD,
                        icon: plan.icon,
                        suggested: plan.suggested,
                        discount: plan.discount,
                        // planCode: plan.id,
                      })
                    );
                  }}
                  variant="primary"
                  className={`plan-btn ${index === 0 ? 'btn-suggested' : ''}`}
                  // isLoading={isLoading && selectedPlan?.id === plan.id}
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
                *Additional usage billed ₹10/ active customer/month.{' '}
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
