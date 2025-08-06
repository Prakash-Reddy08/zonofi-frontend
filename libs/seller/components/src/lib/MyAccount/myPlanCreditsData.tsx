import React, { useContext, useMemo } from 'react';
import Button from '@mui/material/Button';
import './myPlanCreditsData.scss';
import { SHARED_PNGS, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { SVGS } from '../Assets';
import { Tooltip } from '@mui/material';
import {
  BillingAndPlanDetailsResponse,
  getAccountBalance,
  getWorkspaceId,
  useAppSelector,
  useLazyGetBillingAndPlanDetailsQuery,
  useLazyGetBusinessPlanDetailsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
import { Z_SVGS } from '@zonofi/seller-design-system';
import PlanSelection from './PlanSelection';
import { ZoButton } from '@zonofi/zo-components';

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

const plans: Plan[] = [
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
    id: 'mid-size-business',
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

interface MyPlanCreditsDataProps {
  getCreditAndBillilngAPIResponse: ReturnType<
    typeof useLazyGetBillingAndPlanDetailsQuery
  >[1];
  openTopupModal: () => void;
  setSelectedTab: (val: number) => void;
}

export const MyPlanCreditsData: React.FC<MyPlanCreditsDataProps> = ({
  getCreditAndBillilngAPIResponse,
  openTopupModal,
  setSelectedTab,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const accountBalanceFromStore = useAppSelector(getAccountBalance);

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
  const [plansAPI, plansAPIResponse] = useLazyGetBusinessPlanDetailsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  React.useEffect(() => {
    plansAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, []);

  const subscribedPlanId =
    getCreditAndBillilngAPIResponse?.data?.planAndSubscriptionDetails?.planId;
  const subscribedPlan = plansAPIResponse.data?.plans.find(
    (plan) => plan.plan_code === subscribedPlanId
  );
  const subscribedPlanName = subscribedPlan?.name;
  const subscribedPlanIdd = subscribedPlan?.name
    .trim()
    .toLowerCase()
    .replace(/ /g, '-');
  const subscribedPlanIcon = plans.find(
    (plan) => plan.id === subscribedPlanIdd
  )?.icon;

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
                {subscribedPlan ? `My Plan` : 'Select Plan'}
              </h3>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: '10px',
            }}
            className="right"
          >
            {/* <ZoButton
              style={{
                border: 'none',
                backgroundColor: 'transparent',
                color: '#32A7E8',
                textAlign: 'right',
                width: 'auto',
              }}
              onClick={() => {
                setSelectedTab(1);
              }}
              label={'Manage Plan'}
              endIcon={<SHARED_SVGS.RightArrowComp />}
              variant="secondary"
            /> */}
          </div>
        </div>
        {subscribedPlan && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              borderBottom: '1px solid rgba(217, 217, 217, 0.8509803922)',
              margin: '0px 20px 22px 20px',
              paddingBottom: '20px',
              // marginBottom: '22px',
            }}
          >
            <div>
              <img
                src={subscribedPlanIcon}
                width={100}
                alt="subscribedPlanIcon"
              />
            </div>
            <div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <h4
                  style={{
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    margin: 0,
                  }}
                >
                  {planAndSubscriptionDetails?.subscription?.subscriptionName ||
                    ''}
                </h4>

                <span
                  style={{
                    color: '#8C8C8C',
                    fontVariantNumeric: 'lining-nums proportional-nums',
                    fontFamily: 'Segoe-UI-VF',
                    fontSize: 14,
                    lineHeight: '20px',
                    fontWeight: 400,
                  }}
                >
                  {getFormattedAmount(
                    Number(planAndSubscriptionDetails?.subscription?.amount)
                  )}{' '}
                  /Month • Valid till{' '}
                  {moment(
                    planAndSubscriptionDetails?.subscription?.currentTermEndsAt
                  ).format('DD MMM YYYY')}
                </span>
                <span
                  style={{
                    color: '#8C8C8C',
                    fontVariantNumeric: 'lining-nums proportional-nums',
                    fontFamily: 'Segoe-UI-VF',
                    fontSize: 14,
                    lineHeight: '20px',
                    fontWeight: 400,
                  }}
                >
                  {`Remaining   `}
                  {moment(
                    planAndSubscriptionDetails?.subscription?.currentTermEndsAt
                  ).diff(moment())}{' '}
                  {`  days`}
                </span>
              </div>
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
        )}
        {!subscribedPlan && (
          <div
            style={{
              color: '#262626',
              fontFamily: 'Segoe-UI-VF',
              fontSize: 16,
              lineHeight: '22px',
              fontWeight: 400,
              fontVariantNumeric: 'lining-nums proportional-nums',
              margin: '20px 20px 22px 20px',
            }}
          >
            Choose a plan from below to activate your account.
          </div>
        )}
        {!subscribedPlan && (
          <PlanSelection
            getCreditAndBillilngAPIResponse={getCreditAndBillilngAPIResponse}
          />
        )}
        {/* <div className="planName_sec">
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
        </div> */}
      </div>
      {subscribedPlan && (
        <div className="credit_sec">
          <div className="topSec">
            <div className="left">
              <span className="icon">
                <img width={20} height={20} src={SVGS.WalletIcon} />
              </span>
              <div className="content">
                <h3
                  style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
                >
                  Credits
                </h3>
                {/* <span>
                  Plan credits valid till{' '}
                  {planAndSubscriptionDetails?.subscription?.currentTermEndsAt
                    ? moment(
                        planAndSubscriptionDetails?.subscription
                          ?.currentTermEndsAt || ''
                      ).format('DD MMM YYYY')
                    : '-'}
                </span> */}
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '10px',
              }}
              className="right"
            >
              <ZoButton
                style={{
                  border: 'none',
                  backgroundColor: 'transparent',
                  color: '#32A7E8',
                  textAlign: 'right',
                  width: 'auto',
                }}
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
                •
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
              <span className="serviceDetails">
                {/* <span className="service">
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
                </span> */}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
