import React, { useState, useContext, useMemo } from 'react';
import Button from '@mui/material/Button';
import './myPlanCreditsData.scss';
import { ThemeContext, colors } from '@zonofi/shared';
import { SVGS } from '../Assets';
import { LinearProgress } from '@mui/material';
import { Tooltip } from '@mui/material';
import { TopUpModalDetails } from './components/topUpModalDetails';
import {
  BillingAndPlanDetailsResponse,
  useLazyGetBillingAndPlanDetailsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';

interface MyPlanCreditsDataProps {
  getCreditAndBillilngAPIResponse: ReturnType<
    typeof useLazyGetBillingAndPlanDetailsQuery
  >[1];
}
export const MyPlanCreditsData: React.FC<MyPlanCreditsDataProps> = ({
  getCreditAndBillilngAPIResponse,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState('');
  const isLoading = useMemo(
    () => getCreditAndBillilngAPIResponse.isLoading,
    [getCreditAndBillilngAPIResponse]
  );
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
    };
  }, [getCreditAndBillilngAPIResponse.data]);

  console.log(
    'plan47',
    getCreditAndBillilngAPIResponse.data,
    planAndSubscriptionDetails,
    accountBalance,
    messageConsumption,
    orderConsumption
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
                {moment(
                  planAndSubscriptionDetails?.subscription?.nextBillingAt || ''
                ).format('DD MMM YYYY')}
              </span>
            </div>
          </div>
          <Button
            className="managePlan"
            style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
            variant="text"
          >
            Manage Plan <img width={20} height={20} src={SVGS.RightArrowIcon} />
          </Button>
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
                /quarter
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
              <span>Plan credits valid till 31 Mar 2025</span>
            </div>
          </div>
          <Button
            className="managePlan"
            style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
            variant="text"
          >
            View Transactions{' '}
            <img width={20} height={20} src={SVGS.RightArrowIcon} />
          </Button>
        </div>
        <div className="topUp_sec">
          <span className="MessagesCredits">
            <span className="content">
              Messages Credits
              <Tooltip title="Messages Credits" arrow>
                <img width={20} height={20} src={SVGS.InfoIcon} />
              </Tooltip>
            </span>
            <span
              className="price"
              style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
            >
              {getFormattedAmount(
                accountBalance?.find((x) => x?.balanceType === 'consumptions')
                  ?.amount
              )}
            </span>
          </span>
          <span className="OrderCredits">
            <span className="content">
              Order Credits
              <Tooltip title="Order Credits" arrow>
                <img width={20} height={20} src={SVGS.InfoIcon} />
              </Tooltip>
            </span>
            <span
              className="price"
              style={{ fontFamily: theme.fontConfig.semiBold.fontFamily }}
            >
              {getFormattedAmount(
                accountBalance?.find((x) => x?.balanceType === 'transactions')
                  ?.amount
              )}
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
        <div className="linearProgress message">
          <span className="message_content">
            <span className="left">Messages</span>
            <span className="right">
              Used{' '}
              {`${getFormattedAmount(
                accountBalance?.find((x) => x?.balanceType === 'consumptions')
                  ?.totalCredit -
                  accountBalance?.find((x) => x?.balanceType === 'consumptions')
                    ?.amount
              )}/${getFormattedAmount(
                accountBalance?.find((x) => x?.balanceType === 'consumptions')
                  ?.totalCredit
              )}`}
            </span>
          </span>
          <LinearProgress
            variant="determinate"
            value={44}
            sx={{
              height: '8px',
              borderRadius: '30px',
              width: '100%',
              [`&.MuiLinearProgress-colorPrimary`]: {
                backgroundColor: '#D9D9D9',
              },
              [`& .MuiLinearProgress-bar1Determinate`]: {
                borderRadius: 5,
                backgroundColor: '#8C3CFF',
              },
            }}
          />
          <span className="msgDetails">
            <span className="utility">
              <span className="dots">•</span>Utility:{' '}
              {`${getFormattedAmount(
                Number(messageConsumption?.total_utility_conversation_charge)
              )}`}{' '}
              •{' '}
              {`${
                planAndSubscriptionDetails?.addons?.find(
                  (x) => x?.name === 'Utility'
                )?.price ?? 0
              }/message`}{' '}
              <Tooltip
                title={`Utility: ${getFormattedAmount(
                  Number(messageConsumption?.total_utility_conversation_charge)
                )} •  ${`${
                  planAndSubscriptionDetails?.addons?.find(
                    (x) => x?.name === 'Utility Messages '
                  )?.price ?? 0
                }/message`}`}
                arrow
              >
                <img width={20} height={20} src={SVGS.InfoIcon} />
              </Tooltip>
            </span>{' '}
            •
            <span className="marketing">
              <span className="dots">•</span>Marketing:{' '}
              {`${getFormattedAmount(
                Number(messageConsumption?.total_marketing_conversation_charge)
              )}`}{' '}
              •{' '}
              {`${
                planAndSubscriptionDetails?.addons?.find(
                  (x) => x?.name === 'Maketing Messages'
                )?.price ?? 0
              }/message`}{' '}
              <Tooltip
                title={`Marketing: ${getFormattedAmount(
                  Number(
                    messageConsumption?.total_marketing_conversation_charge
                  )
                )} •  ${`${
                  planAndSubscriptionDetails?.addons?.find(
                    (x) => x?.name === 'Maketing Messages'
                  )?.price ?? 0
                }/message`}`}
                arrow
              >
                <img width={20} height={20} src={SVGS.InfoIcon} />
              </Tooltip>
            </span>
          </span>
          {/* <span className="msgDetails outIn">
            <span className="outbound">
              <span className="icon">
                <img src={SVGS.LeftUpIcon} width={12} height={12} />
              </span>
              Outbound: 4,98,384
            </span>{' '}
            •
            <span className="inbound">
              <span className="icon">
                <img src={SVGS.LeftDownIcon} width={12} height={12} />
              </span>
              Inbound: 9,38,828
            </span>
          </span> */}
        </div>
        <div className="orders_section">
          <span className="message_content">
            <span className="left">Orders test</span>
            <span className="right">
              {' '}
              Used{' '}
              {`${getFormattedAmount(
                accountBalance?.find((x) => x?.balanceType === 'transactions')
                  ?.totalCredit -
                  accountBalance?.find((x) => x?.balanceType === 'transactions')
                    ?.amount
              )}/${getFormattedAmount(
                accountBalance?.find((x) => x?.balanceType === 'transactions')
                  ?.totalCredit
              )}`}
            </span>
          </span>
          <LinearProgress
            variant="determinate"
            value={44}
            sx={{
              height: '8px',
              borderRadius: '30px',
              width: '100%',
              [`&.MuiLinearProgress-colorPrimary`]: {
                backgroundColor: '#D9D9D9',
              },
              [`& .MuiLinearProgress-bar1Determinate`]: {
                borderRadius: 5,
                backgroundColor: '#D99100',
              },
            }}
          />
          <span className="orderPrice_sec">
            <span className="order">
              <span className="icon"></span>Orders received:{' '}
              {`${orderConsumption?.totalOrderCount ?? 0}`}
            </span>{' '}
            •
            <span className="price">
              <span className="icon"></span>Price per order:{' '}
              {`${getFormattedAmount(
                planAndSubscriptionDetails?.addons?.find(
                  (x) => x?.name === 'Order'
                )?.price ?? 0
              )}/message`}
            </span>
          </span>
        </div>
      </div>
      <TopUpModalDetails
        isOpen={isTopUpModalOpen}
        onClose={() => setIsTopUpModalOpen(false)}
        onConfirm={(amount) => {
          console.log('Top up with:', amount);
          setIsTopUpModalOpen(false);
          // handle actual top-up logic
        }}
        amount={topUpAmount}
        setAmount={setTopUpAmount}
      />
    </div>
  );
};
