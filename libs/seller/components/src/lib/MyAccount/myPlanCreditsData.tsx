import React, { useContext, useEffect, useMemo, useState } from 'react';
import Button from '@mui/material/Button';
import './myPlanCreditsData.scss';
import { CustomSvg, ThemeContext } from '@zonofi/shared';
import { SVGS } from '../Assets';
import { LinearProgress } from '@mui/material';
import { Tooltip } from '@mui/material';
import {
  BillingAndPlanDetailsResponse,
  getWorkspaces,
  useAppSelector,
  useLazyGetBillingAndPlanDetailsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
import { Z_SVGS } from '@zonofi/seller-design-system';

interface MyPlanCreditsDataProps {
  getCreditAndBillilngAPIResponse: ReturnType<
    typeof useLazyGetBillingAndPlanDetailsQuery
  >[1];
  setIsTopUpModalOpen: (val: boolean) => void;
  setSelectedTab: (val: number) => void;
}
export const MyPlanCreditsData: React.FC<MyPlanCreditsDataProps> = ({
  getCreditAndBillilngAPIResponse,
  setIsTopUpModalOpen,
  setSelectedTab,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const workspaces = useAppSelector(getWorkspaces);

  const lowBalance = useMemo(() => {
    return workspaces && workspaces?.[0]?.balance < 1000 ? true : false;
  }, [workspaces]);

  const {
    planAndSubscriptionDetails,
    accountBalance,
    messageConsumption,
    orderConsumption,
  } = useMemo(() => {
    const data =
      getCreditAndBillilngAPIResponse.data as BillingAndPlanDetailsResponse;
    return {
      ...data,
      accountBalance: Number(data?.accountBalance?.balance),
    };
  }, [getCreditAndBillilngAPIResponse]);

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

  console.log(
    'plan47',
    getCreditAndBillilngAPIResponse.data,
    planAndSubscriptionDetails,
    accountBalance,
    messageConsumption,
    orderConsumption,
    consumptionAmountsList
  );

  return (
    <div
      className="myPlanAndCredits"
      style={{ fontFamily: theme.fontConfig.regular.fontFamily }}
    >
      <div className="myPlan_sec">
        <div className="topSec">
          <div className="left">
            <span className="icon">
              <img width={20} height={20} src={SVGS.MyPlanIcon} />
            </span>
            <div className="content">
              <h3 style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}>
                My Plan
              </h3>
              <span>
                Valid till{' '}
                {planAndSubscriptionDetails?.subscription?.currentTermEndsAt
                  ? moment(
                      planAndSubscriptionDetails?.subscription
                        ?.currentTermEndsAt || ''
                    ).format('DD MMM YYYY')
                  : '-'}
              </span>
            </div>
          </div>
          {/* <Button
            className="managePlan"
            style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
            variant="text"
          >
            Manage Plan <img width={20} height={20} src={SVGS.RightArrowIcon} />
          </Button> */}
        </div>
        <div className="planName_sec">
          <div className="left_sec">
            <span className="planName">Plan Name</span>
            <div className="head">
              <h4 style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}>
                {planAndSubscriptionDetails?.subscription?.subscriptionName ||
                  ''}
              </h4>
              <span className="actionIcon">
                {planAndSubscriptionDetails?.subscription?.status || ''}
              </span>
            </div>
            <span className="content">
              <span>
                {planAndSubscriptionDetails?.subscription?.amount || '-'}
                /Quarter
              </span>
              •
              <span>
                Auto-renews in{' '}
                {`${
                  planAndSubscriptionDetails?.subscription?.interval ?? '-'
                } ${
                  planAndSubscriptionDetails?.subscription?.interval_unit ?? '-'
                }`}
              </span>
            </span>
          </div>
          {/* <div className="right_sec">
            <span className="paymentMethod">Payment Method</span>
            <span className="cardDetails">
              <img width={20} height={20} src={SVGS.VisaIcon} /> **** 4933
            </span>
          </div> */}
        </div>
        <div className="planIncludes_sec">
          <span className="content">Plan Includes</span>
          <ul>
            {(planAndSubscriptionDetails?.subscription?.description ?? '-')
              .split('\n')
              .map((line, index) => (
                <li
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                  }}
                >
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
      </div>
      <div className="credit_sec">
        <div className="topSec">
          <div className="left">
            <span className="icon">
              <img width={20} height={20} src={SVGS.WalletIcon} />
            </span>
            <div className="content">
              <h3 style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}>
                Credits
              </h3>
              <span>
                Plan credits valid till{' '}
                {planAndSubscriptionDetails?.subscription?.currentTermEndsAt
                  ? moment(
                      planAndSubscriptionDetails?.subscription
                        ?.currentTermEndsAt || ''
                    ).format('DD MMM YYYY')
                  : '-'}
              </span>
            </div>
          </div>
          {/* <Button
            className="managePlan"
            style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
            variant="text"
            onClick={() => setSelectedTab(1)}
          >
            View Transactions{' '}
            <img width={20} height={20} src={SVGS.RightArrowIcon} />
          </Button> */}
        </div>
        <div className="topUp_sec">
          <span className="MessagesCredits">
            <span className="content">
              Credits
              <Tooltip title="Messages Credits" arrow>
                <img width={20} height={20} src={SVGS.InfoIcon} />
              </Tooltip>
            </span>
            <span
              className="price"
              style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
            >
              {getFormattedAmount(Number(accountBalance || 0))}
            </span>
          </span>
          <Button
            className="topUp_btn"
            variant="contained"
            style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
            onClick={() => setIsTopUpModalOpen(true)}
          >
            Top Up
          </Button>
        </div>
        {lowBalance && (
          <div className="low-balance-nudge">
            <div className="warning-icon-container">
              <Z_SVGS.WarningBlack width={20} height={20} />
            </div>
            <span className="primary-font-regular">
              You’re low on credits. You won’t be able to place orders or send
              messages soon. Top up now to keep things running smoothly.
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
                Used{' '}
                {getFormattedAmount(
                  Number(messageConsumption?.total_charge) +
                    Math.abs(Number(orderConsumption?.amountSpent))
                )}
                /
                {getFormattedAmount(
                  Number(
                    accountBalance + Number(messageConsumption?.total_charge)
                  )
                )}
              </span>
            </div>
            <div className="linearProgress-container-bar">
              {consumptionAmountsList.slice(0, -1).map((value, index, arr) => {
                const percentage =
                  (Math.abs(Number(value?.amount)) /
                    (Number(accountBalance || 0) +
                      Number(messageConsumption?.total_charge) +
                      -1 * Number(orderConsumption?.amountSpent))) *
                  100;
                console.log(percentage, 'return the percentage');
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
              <span className="utility">
                <span className="dots">•</span>Utility: ₹0.12/message{' '}
                <Tooltip
                  title={`Utility: ${getFormattedAmount(
                    Number(
                      messageConsumption?.total_utility_conversation_charge
                    )
                  )} •  ${`${
                    planAndSubscriptionDetails?.addons?.find(
                      (x) => x?.name === 'Utility Messages '
                    )?.price ?? '₹0.12'
                  }/message`}`}
                  arrow
                >
                  <img width={20} height={20} src={SVGS.InfoIcon} />
                </Tooltip>
              </span>{' '}
              •
              <span className="marketing">
                <span className="dots">•</span>Marketing: ₹0.88/message{' '}
                <Tooltip
                  title={`Marketing: ${getFormattedAmount(
                    Number(
                      messageConsumption?.total_marketing_conversation_charge
                    )
                  )} •  ${`${
                    planAndSubscriptionDetails?.addons?.find(
                      (x) => x?.name === 'Maketing Messages'
                    )?.price ?? '₹0.88'
                  }/message`}`}
                  arrow
                >
                  <img width={20} height={20} src={SVGS.InfoIcon} />
                </Tooltip>
              </span>
            </span>
            <span className="orderDetails">
              <span className="order">
                <span className="dots">•</span>Orders:{' '}
                {getFormattedAmount(
                  Number(planAndSubscriptionDetails?.perOrderPrice || '20')
                )}
                /order
                <Tooltip
                  title={`Orders: ${getFormattedAmount(
                    -1 * Number(orderConsumption?.amountSpent)
                  )} •  ${`${getFormattedAmount(
                    Number(planAndSubscriptionDetails?.perOrderPrice || '20')
                  )}/order`}`}
                  arrow
                >
                  <img width={20} height={20} src={SVGS.InfoIcon} />
                </Tooltip>
              </span>
            </span>
            <span className="serviceDetails">
              <span className="service">
                <span className="dots">•</span>Service: No Charge/message{' '}
                <Tooltip
                  title={`Service: ${getFormattedAmount(
                    Number(
                      messageConsumption?.total_marketing_conversation_charge
                    )
                  )} •  ${`${
                    planAndSubscriptionDetails?.addons?.find(
                      (x) => x?.name === 'Maketing Messages'
                    )?.price ?? '₹4'
                  }/message`}`}
                  arrow
                >
                  <img width={20} height={20} src={SVGS.InfoIcon} />
                </Tooltip>
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
