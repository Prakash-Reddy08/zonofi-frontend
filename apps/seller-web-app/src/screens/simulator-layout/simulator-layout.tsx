import React, { useEffect, useState } from 'react';
import './simulator-layout.scss';
import {
  dispatch,
  Plan,
  updateChosenPlanInMyAccount,
  updateIsPaymentModalOpen,
  updateOverlay,
} from '@zonofi/seller-rtk-store';
import { CustomRadio } from '@zonofi/seller-components';
import { ZoButton } from '@zonofi/zo-components';
import { getAmountByCurrencyCode } from '@zonofi/common';
import { useGetPlansData } from '@zonofi/seller-utilities';

interface BodyItem {
  title: string;
  description: string;
  image: JSX.Element;
}

interface SimulatorLayoutScreenProps {
  contentIndex?: number;
  leftHeading: string;
  leftHeadingIcon: JSX.Element;
  leftBodyHeading: string;
  leftBodyItems: BodyItem[];
  rightHeading: string;
  rightBody: JSX.Element;
}

export const SimulatorLayout: React.FC<SimulatorLayoutScreenProps> = ({
  contentIndex = undefined,
  leftHeading,
  leftHeadingIcon,
  leftBodyHeading,
  leftBodyItems,
  rightHeading,
  rightBody,
}) => {
  const {
    fetchPlans,
    currency,
    plans,
    getPlansIcon,
    isEnterprisePlan,
    isEntrepreneurPlan,
  } = useGetPlansData();
  const [chosenPlan, setChosenPlan] = useState<Plan | null>(null);

  useEffect(() => {
    fetchPlans();
  }, []);

  useEffect(() => {
    if (plans.length > 0) {
      setChosenPlan(plans[0] ?? null);
    }
  }, [plans]);

  return (
    <div className="simulator-layout primary-font-regular">
      <div className="simulator-layout-left">
        <div className="simulator-layout-left-header">
          <span className="simulator-layout-left-header-icon">
            {leftHeadingIcon}
          </span>
          <span className="simulator-layout-left-header-text primary-font-semibold">
            {leftHeading}
          </span>
        </div>
        <div className="simulator-layout-left-seperator" />
        <div className="simulator-layout-left-body">
          <span
            className={`simulator-layout-left-body-heading ${
              contentIndex && contentIndex === 5 ? 'heading-override' : ''
            } primary-font-semibold`}
          >
            {leftBodyHeading}
          </span>
          {(!contentIndex || contentIndex !== 5) && (
            <div className="simulator-layout-left-body-description">
              <div className="simulator-layout-left-body-description-items">
                {leftBodyItems?.map((item: BodyItem) => {
                  return (
                    <div className="body-description-item">
                      <div className="body-description-item-left">
                        {item?.image}
                      </div>
                      <div className="body-description-item-right">
                        <span className="body-description-item-right-heading primary-font-semibold">
                          {item?.title}
                        </span>
                        <span className="body-description-item-right-content primary-font-regular">
                          {item?.description}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          {contentIndex && contentIndex === 5 && (
            <div className="simulator-layout-left-body-plans">
              {plans?.map((plan) => {
                return (
                  <div
                    className={`simulator-layout-left-body-plans-plan ${
                      chosenPlan?.plan_code === plan?.plan_code
                        ? 'selected'
                        : ''
                    }`}
                    key={plan?.plan_code}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setChosenPlan(plan);
                    }}
                  >
                    {plan?.plan_code === chosenPlan?.plan_code && (
                      <div className="simulator-layout-left-body-plans-plan-border" />
                    )}
                    {isEntrepreneurPlan(plan.plan_code) && (
                      <span className="simulator-layout-left-body-plans-plan-suggested">
                        Suggested
                      </span>
                    )}
                    <div className="simulator-layout-left-body-plans-plan-content">
                      <div className="simulator-layout-left-body-plans-plan-content-data">
                        <img
                          src={getPlansIcon(plan.plan_code)}
                          alt={`plan-${plan?.plan_code}-icon`}
                          width={43}
                          height={38}
                        />
                        <div className="simulator-layout-left-body-plans-plan-content-data-text">
                          <span className="simulator-layout-left-body-plans-plan-content-data-text-heading primary-font-semibold">
                            {plan?.name}
                          </span>
                          <span className="simulator-layout-left-body-plans-plan-content-data-text-description primary-font-regular">
                            {plan.description}
                          </span>
                          <span className="simulator-layout-left-body-plans-plan-content-data-text-pricing primary-font-regular">
                            <span className="primary-font-semibold simulator-layout-left-body-plans-plan-content-data-text-pricing-value">
                              {isEnterprisePlan(plan.plan_code)
                                ? 'Set Up + Monthly Fee'
                                : `${getAmountByCurrencyCode(
                                    plan.recurring_price,
                                    currency
                                  )}`}
                            </span>
                            {!isEnterprisePlan(plan.plan_code) && '/month'}
                          </span>
                        </div>
                      </div>
                      <CustomRadio
                        key={plan?.plan_code}
                        checked={plan?.plan_code === chosenPlan?.plan_code}
                        onSelect={() => {
                          setChosenPlan(plan);
                        }}
                        customRadioStyles={{
                          outerBodyStyle: {
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            padding: '4px',
                            boxSizing: 'border-box',
                            borderRadius: '50%',
                            border: '1px solid #32A7E8',
                            backgroundColor: 'transparent',
                          },
                          innerBodyStyle: {
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            borderRadius: '50%',
                            backgroundColor: '#32A7E8',
                          },
                        }}
                      />
                    </div>
                    {isEntrepreneurPlan(plan.plan_code) && (
                      <>
                        <div className="simulator-layout-left-body-plans-plan-divider" />
                        <span className="simulator-layout-left-body-plans-plan-entrepreneur-description primary-font-regular">
                          <span className="primary-font-semibold bullets">
                            <span>✓</span>{' '}
                            <span className="content">
                              *Additional usage billed{' '}
                              {getAmountByCurrencyCode(
                                currency === 'INR' ? 10 : 1,
                                currency
                              )}
                              / active customer/month.
                              <span className="simulator-layout-left-body-plans-plan-entrepreneur-description-link primary-font-regular">
                                {' '}
                                Fair usage policy apply
                              </span>
                            </span>
                          </span>
                          <span className="primary-font-semibold bullets">
                            <span>✓</span>{' '}
                            <span className="content">
                              WABA set up charges - zero. Facebook / Meta
                              charges on Actuals.
                            </span>
                          </span>
                          <span className="primary-font-semibold bullets">
                            <span>✓</span>{' '}
                            <span className="content">
                              Monthly billing starts 15 day after payment.{' '}
                              <span className="primary-font-semibold">
                                No questions asked refund within this period.
                              </span>
                            </span>
                          </span>
                        </span>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          {contentIndex && contentIndex === 5 && (
            <div className="simulator-layout-left-body-footer">
              <ZoButton
                label={'Choose This Plan'}
                onClick={() => {
                  dispatch(updateOverlay(true));
                  dispatch(updateChosenPlanInMyAccount(chosenPlan));
                  dispatch(updateIsPaymentModalOpen(true));
                }}
                className="simulator-layout-left-body-footer-btn primary-font-regular"
              />
            </div>
          )}
        </div>
      </div>
      <div className="simulator-layout-right">
        <div className="simulator-layout-right-header">
          <span className="simulator-layout-right-header-text primary-font-semibold">
            {rightHeading}{' '}
          </span>
          <div className="simulator-layout-right-header-chip">
            Customer View
          </div>
        </div>
        <div className="simulator-layout-right-body">{rightBody}</div>
      </div>
    </div>
  );
};
