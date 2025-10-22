import React, { useContext, useEffect, useMemo } from 'react';
import Button from '@mui/material/Button';
import './myPlanCreditsData.scss';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { SVGS } from '../Assets';
import { Tooltip } from '@mui/material';
import {
  BillingAndPlanDetailsResponse,
  getAccountBalance,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getAmountByCurrencyCode } from '@zonofi/common';
import { Z_SVGS } from '@zonofi/seller-design-system';
import PlanSelection from './PlanSelection';
import { ZoButton } from '@zonofi/zo-components';
import { useGetPlansData } from '@zonofi/seller-utilities';

interface MyPlanCreditsDataProps {
  creditAndBillingData: BillingAndPlanDetailsResponse;
  openTopupModal: () => void;
  setSelectedTab: (val: number) => void;
}

export const MyPlanCreditsData: React.FC<MyPlanCreditsDataProps> = ({
  creditAndBillingData,
  openTopupModal,
  setSelectedTab,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const accountBalanceFromStore = useAppSelector(getAccountBalance);

  const {
    fetchPlans,
    plans,
    getPlansIcon,
    currency,
    isEnterprisePlan,
    isEntrepreneurPlan,
  } = useGetPlansData();

  const {
    planAndSubscriptionDetails,
    accountBalance,
    messageConsumption,
    orderConsumption,
  } = useMemo(() => {
    return {
      ...creditAndBillingData,
      accountBalance: Number(creditAndBillingData?.accountBalance?.balance),
    };
  }, [creditAndBillingData]);

  const consumptionAmountsList = useMemo(() => {
    const totalAmount = Number(messageConsumption?.total_charge);
    const utilityAmount = Number(
      messageConsumption?.total_utility_conversation_charge
    );
    const serviceAmount = Number(
      messageConsumption?.total_service_conversation_charge
    );
    const orderAmount = -1 * Number(orderConsumption?.amountSpent);
    const marketingAmount = Number(
      messageConsumption?.total_marketing_conversation_charge
    );
    return [
      { amount: utilityAmount, color: '#8C3CFF' },
      { amount: marketingAmount, color: '#2ABB7F' },
      { amount: orderAmount, color: '#FFAB00' },
      { amount: serviceAmount, color: '#0067FF' },
      { amount: totalAmount, color: '#D9D9D9' },
    ];
  }, [messageConsumption, orderConsumption]);
  useEffect(() => {
    fetchPlans();
  }, []);

  const { subscribedPlanId, planCurrency } = useMemo(() => {
    const subscribedPlanId = planAndSubscriptionDetails?.planId;
    const planCurrency =
      planAndSubscriptionDetails?.subscription?.currencyCode ?? 'INR';
    return { subscribedPlanId, planCurrency };
  }, [planAndSubscriptionDetails]);

  const { subscribedPlan, subscribedPlanIcon } = useMemo(() => {
    const subscribedPlan = plans.find(
      (plan) => plan.plan_code === subscribedPlanId
    );

    const subscribedPlanIcon = getPlansIcon(subscribedPlan?.plan_code);

    return { subscribedPlan, subscribedPlanIcon };
  }, [plans, subscribedPlanId]);

  const consumptionMetrics: MessageConsumptionProps[] = useMemo(() => {
    const getAddOnPrice = (addon: string) => {
      const values: Record<string, number> = {
        'Utility Messages': 0.12,
        'Marketing Messages': 0.88,
        'Service Messages': 0,
      };
      return (
        planAndSubscriptionDetails?.addons?.find((x) => x.name === addon)
          ?.price ??
        values[addon] ??
        0
      );
    };
    const utility: MessageConsumptionProps = {
      className: 'utility',
      label: 'Utility',
      perMessageCharge: getAddOnPrice('Utility Messages'),
      totalCharge: Number(
        messageConsumption?.total_utility_conversation_charge
      ),
      planCurrency,
    };
    const marketing: MessageConsumptionProps = {
      className: 'marketing',
      label: 'Marketing',
      perMessageCharge: getAddOnPrice('Marketing Messages'),
      totalCharge: Number(
        messageConsumption?.total_marketing_conversation_charge
      ),
      planCurrency,
    };
    const service: MessageConsumptionProps = {
      className: 'service',
      label: 'Service',
      perMessageCharge: getAddOnPrice('Service Messages'),
      totalCharge: Number(
        messageConsumption?.total_service_conversation_charge
      ),
      planCurrency,
    };
    return [utility, marketing, service];
  }, [
    messageConsumption?.total_marketing_conversation_charge,
    messageConsumption?.total_service_conversation_charge,
    messageConsumption?.total_utility_conversation_charge,
    planAndSubscriptionDetails?.addons,
    planCurrency,
  ]);

  return (
    <div
      className="myPlanAndCredits"
      style={{ fontFamily: theme.fontConfig.regular.fontFamily }}
    >
      <div className="myPlan_sec">
        <div className="topSec">
          <div className="left">
            <span className="icon">
              <img width={20} height={20} src={SVGS.MyPlanIcon} alt="" />
            </span>
            <div className="content">
              <h3 style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}>
                {subscribedPlan ? `My Plan` : 'Select Plan'}
              </h3>
            </div>
          </div>
          <div className="right"></div>
        </div>
        {subscribedPlan && (
          <div className="subscribed-plan-container">
            <div>
              <img
                src={subscribedPlanIcon}
                width={100}
                alt="subscribedPlanIcon"
              />
            </div>
            <div className="plan-details-column">
              <h4
                className="plan-title"
                style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
              >
                {planAndSubscriptionDetails?.subscription?.subscriptionName ||
                  ''}
              </h4>

              <span className="plan-description">
                {`${getAmountByCurrencyCode(
                  Number(planAndSubscriptionDetails?.subscription?.amount),
                  planCurrency
                )} /Month • Valid till ${moment(
                  planAndSubscriptionDetails?.subscription?.currentTermEndsAt
                ).format('DD MMM YYYY')}`}
              </span>
              <span className="plan-description">
                {`Remaining   `}
                {moment(
                  planAndSubscriptionDetails?.subscription?.currentTermEndsAt
                ).diff(moment(), 'days')}
                {`  days`}
              </span>
            </div>
          </div>
        )}
        {subscribedPlan && (
          <div className="planIncludes_sec">
            <span className="content">Plan Includes</span>
            <ul>
              {(planAndSubscriptionDetails?.subscription?.description ?? '-')
                .split('\n')
                .map((line, index) => (
                  <li key={index} className="plan-list-item">
                    <img
                      width={20}
                      height={20}
                      src={SVGS.CheckIcon}
                      alt="Check icon"
                    />
                    <span>{line}</span>
                  </li>
                ))}
            </ul>
          </div>
        )}
        {!subscribedPlan && (
          <div className="select-plan-text">
            Choose a plan from below to activate your account.
          </div>
        )}
        {!subscribedPlan && (
          <PlanSelection
            plans={plans}
            getPlansIcon={getPlansIcon}
            currency={currency}
            isEnterprisePlan={isEnterprisePlan}
            isEntrepreneurPlan={isEntrepreneurPlan}
          />
        )}
      </div>
      {subscribedPlan && (
        <div className="credit_sec">
          <div className="topSec">
            <div className="left">
              <span className="icon">
                <img width={20} height={20} src={SVGS.WalletIcon} alt="" />
              </span>
              <div className="content">
                <h3
                  style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
                >
                  Credits
                </h3>
              </div>
            </div>
            <div className="right">
              <ZoButton
                className="transparent-button"
                onClick={() => {
                  setSelectedTab(2);
                }}
                label={'View Transactions'}
                endIcon={<SHARED_SVGS.RightArrowComp />}
                variant="secondary"
              />
            </div>
          </div>
          <div className="topUp_sec">
            <span className="MessagesCredits">
              <span className="content">
                Credits
                <Tooltip title="Messages Credits" arrow>
                  <img width={20} height={20} src={SVGS.InfoIcon} alt="" />
                </Tooltip>
              </span>
              <span
                className="price"
                style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
              >
                {getAmountByCurrencyCode(
                  Number(accountBalance || 0),
                  planCurrency
                )}
              </span>
            </span>
            <Button
              className="topUp_btn"
              variant="contained"
              style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
              onClick={() => openTopupModal()}
            >
              Top Up
            </Button>
          </div>
          {accountBalanceFromStore < 150 && (
            <div className="low-balance-nudge">
              <div className="warning-icon-container">
                <Z_SVGS.WarningBlack width={20} height={20} />
              </div>
              <span className="primary-font-regular">
                Your credit balance is low. Please top up your wallet to ensure
                uninterrupted automated conversations, campaigns, and order
                processing
              </span>
            </div>
          )}
          <div className="linearProgress">
            <div className="linearProgress-container">
              <div className="linearProgress-container-title-holder">
                <span className="linearProgress-container-title-holder-label">
                  Credits Usage
                </span>
                <span className="linearProgress-container-title-holder-usage">
                  {`Used ${getAmountByCurrencyCode(
                    Number(messageConsumption?.total_charge) +
                      Math.abs(Number(orderConsumption?.amountSpent)),
                    planCurrency
                  )}/${getAmountByCurrencyCode(
                    Number(
                      accountBalance + Number(messageConsumption?.total_charge)
                    ),
                    planCurrency
                  )}`}
                </span>
              </div>
              <div className="linearProgress-container-bar">
                {consumptionAmountsList.slice(0, -1).map((value, index) => {
                  const percentage =
                    (Math.abs(Number(value?.amount)) /
                      (Number(accountBalance || 0) +
                        Number(messageConsumption?.total_charge) +
                        -1 * Number(orderConsumption?.amountSpent))) *
                    100;
                  return (
                    <div
                      key={index}
                      className="rupee-segment"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: value?.color,
                      }}
                      title={value?.amount?.toString()}
                    />
                  );
                })}
              </div>
            </div>
            <div className="consumption-details-container">
              <span className="msgDetails">
                {consumptionMetrics.map((item, idx) => (
                  <React.Fragment key={idx}>
                    <MessageConsumption {...item} />•
                  </React.Fragment>
                ))}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface MessageConsumptionProps {
  className: string;
  label: string;
  perMessageCharge: number;
  totalCharge: number;
  planCurrency: string;
}

const MessageConsumption: React.FC<MessageConsumptionProps> = ({
  className,
  label,
  perMessageCharge,
  totalCharge,
  planCurrency,
}) => {
  const perMessagePricing = `${
    perMessageCharge === 0
      ? 'No charge'
      : getAmountByCurrencyCode(perMessageCharge, planCurrency)
  }/message`;

  const totalPricing = `${getAmountByCurrencyCode(
    totalCharge,
    planCurrency
  )}/message`;

  return (
    <span className={className}>
      <span className="dots">•</span>
      {`${label} ${perMessagePricing}`}
      <Tooltip
        title={`${label}: ${totalPricing} •  ${perMessagePricing}`}
        arrow
      >
        <img width={20} height={20} src={SVGS.InfoIcon} alt="" />
      </Tooltip>
    </span>
  );
};
