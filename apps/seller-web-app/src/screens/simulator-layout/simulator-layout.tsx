import React, { useState } from 'react';
import './simulator-layout.scss';
import {
  dispatch,
  getChosenPlanInMyAccount,
  Plan,
  updateChosenPlanInMyAccount,
  updateInfoModal,
  updateIsPaymentModalOpen,
  updateOverlay,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { InfoModalEnum } from '@zonofi/seller-rtk-store';
import { CustomRadio, plans } from '@zonofi/seller-components';
import { ZoButton } from '@zonofi/zo-components';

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
  const [chosenPlan, setChosenPlan] = useState(plans[0]);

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
            } primary-font-bold`}
          >
            {leftBodyHeading}
          </span>
          {(!contentIndex || contentIndex !== 5) && (
            <div className="simulator-layout-left-body-description">
              <div className="simulator-layout-left-body-description-items">
                {leftBodyItems?.map((item: BodyItem) => {
                  return (
                    <div className="body-description-item">
                      {item?.image}
                      <span className="body-description-item-heading primary-font-semibold">
                        {item?.title}
                      </span>
                      <span className="body-description-item-content primary-font-regular">
                        {item?.description}
                      </span>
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
                      chosenPlan?.id === plan?.id ? 'selected' : ''
                    }`}
                    key={plan?.id}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setChosenPlan(plan);
                    }}
                  >
                    {plan?.id === chosenPlan?.id && (
                      <div className="simulator-layout-left-body-plans-plan-border" />
                    )}
                    {plan?.id === 'entrepreneur' && (
                      <span className="simulator-layout-left-body-plans-plan-suggested">
                        Suggested
                      </span>
                    )}
                    <div className="simulator-layout-left-body-plans-plan-content">
                      <div className="simulator-layout-left-body-plans-plan-content-data">
                        <img
                          src={plan.icon}
                          alt={`plan-${plan?.id}-icon`}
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
                              {plan?.id === 'corporate'
                                ? 'Set Up + Monthly Fee'
                                : `₹${plan?.priceINR}`}
                            </span>
                            {plan?.id !== 'corporate' && '/month'}
                          </span>
                        </div>
                      </div>
                      <CustomRadio
                        key={plan?.id}
                        checked={plan?.id === chosenPlan?.id}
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
                    {plan?.id === 'entrepreneur' && (
                      <>
                        <div className="simulator-layout-left-body-plans-plan-divider" />
                        <span className="simulator-layout-left-body-plans-plan-entrepreneur-description primary-font-regular">
                          <span className="primary-font-semibold bullets">
                            <span>✓</span>{' '}
                            <span className="content">
                              *Additional usage billed ₹10/ active
                              customer/month.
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
            <button
              onClick={(e) => {
                e.preventDefault();
                dispatch(updateInfoModal(InfoModalEnum.ZO_SYNC_INFO_MODAL));
              }}
              style={{
                background: '#32A7E8',
                color: '#ffffff',
                fontSize: '14px',
                lineHeight: '20px',
                borderRadius: '4px',
                padding: '4px 6px',
                boxSizing: 'border-box',
              }}
            >
              Open ZoSync Info Modal
            </button>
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
