import { Button, LinearProgress } from '@mui/material';
import { getFormattedAmount } from '@zonofi/common';
import * as React from 'react';
import './CreditsMetrics.scss';
import { GetBillingSummaryResponse } from '@zonofi/seller-rtk-store';
import moment from 'moment';

interface ICreditsMetricsProps {
  billingSummary: GetBillingSummaryResponse;
  setIsTopUpModalOpen: (val: boolean) => void;
}

export const CreditsMetrics: React.FunctionComponent<ICreditsMetricsProps> = (
  props
) => {
  const { billingSummary, setIsTopUpModalOpen } = props;
  const orderCredit = Number(
    [billingSummary?.Balance]?.find(
      (item) => item?.balanceType === 'transactions'
    )?.totalCredit
  );
  const orderAmount = Number(
    [billingSummary?.Balance]?.find(
      (item) => item?.balanceType === 'transactions'
    )?.amount
  );
  const orderUsed = orderCredit - orderAmount;
  const messageCredit = Number(
    [billingSummary?.Balance]?.find(
      (item) => item?.balanceType === 'consumptions'
    )?.totalCredit
  );
  const renderHeader = () => {
    return (
      <div
        style={{
          display: 'flex',
          width: '100%',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
        }}
      >
        <div className="font-16-bold-black">
          Credits
          <div className="font-12-regular-primary">
            Plan credits will expire on{' '}
            {moment(billingSummary?.expiresOn).format('DD MMM YYYY')}
          </div>
        </div>
        <div>
          <Button
            variant="contained"
            style={{
              textTransform: 'none',
              background:
                'linear-gradient(93.07deg, #32A7E8 6.97%, #8C3CFF 113.11%)',
              width: '125px',
            }}
            onClick={() => {
              setIsTopUpModalOpen(true);
            }}
          >
            <div className="font-14-bold-white">Top Up</div>
          </Button>
        </div>
      </div>
    );
  };

  const renderMessageMetricHeaders = () => {
    return (
      <div
        style={{
          display: 'flex',
          width: '100%',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="font-14-regular-primary">Message Credits</div>
          <div
            style={{
              color: '#0067FF',
              fontFamily: 'Standerd',
              fontSize: '20px',
              fontStyle: 'normal',
              fontWeight: '700',
              lineHeight: '28px' /* 140% */,
            }}
          >
            {' '}
            {getFormattedAmount(
              [billingSummary?.Balance]?.find(
                (item) => item?.balanceType === 'consumptions'
              )?.amount
            )}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="font-14-regular-primary">Total Messages</div>
          <div
            style={{
              color: '#454545',
              fontFamily: 'Standerd',
              fontSize: '20px',
              fontStyle: 'normal',
              fontWeight: '700',
              lineHeight: '28px' /* 140% */,
            }}
          >
            {billingSummary?.consumptionReport?.total_count}
          </div>
        </div>
      </div>
    );
  };

  const renderMessageMetricProgress = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
        <div
          className="font-14-regular-tertiary"
          style={{ marginBottom: '8px' }}
        >
          Used{' '}
          {getFormattedAmount(
            Number(billingSummary?.consumptionReport?.total_charge)
          )}
          /{' '}
          {getFormattedAmount(
            Number(
              [billingSummary?.Balance]?.find(
                (item) => item?.balanceType === 'consumptions'
              )?.amount
            )
          )}
        </div>
        <LinearProgress
          variant="determinate"
          value={
            billingSummary?.consumptionReport
              ?.total_utility_conversation_count / messageCredit
          }
          sx={{
            height: '8px',
            borderRadius: '30px',
            marginBottom: '8px',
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
          <span className="utility font-12-regular-quaternary">
            <span className="dots font-12-regular-quaternary">•</span>Utility:{' '}
            {getFormattedAmount(
              Number(
                billingSummary?.consumptionReport
                  ?.total_utility_conversation_charge
              )
            )}{' '}
            • ₹ {0.12}/message
          </span>{' '}
          {/* • */}
          <span className="marketing font-12-regular-quaternary">
            <span className="dots font-12-regular-quaternary">•</span>Marketing:{' '}
            {getFormattedAmount(
              Number(
                billingSummary?.consumptionReport
                  ?.total_marketing_conversation_charge
              )
            )}{' '}
            • ₹{0.88}/message
          </span>
        </span>
      </div>
    );
  };
  const renderOrderMetricHeaders = () => {
    return (
      <div
        style={{
          display: 'flex',
          width: '100%',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="font-14-regular-primary">Order Credits</div>
          <div
            style={{
              color: '#0067FF',
              fontFamily: 'Standerd',
              fontSize: '20px',
              fontStyle: 'normal',
              fontWeight: '700',
              lineHeight: '28px' /* 140% */,
            }}
          >
            {' '}
            {getFormattedAmount(
              [billingSummary?.Balance]?.find(
                (item) => item?.balanceType === 'transactions'
              )?.amount
            )}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="font-14-regular-primary">Orders received</div>
          <div
            style={{
              color: '#454545',
              fontFamily: 'Standerd',
              fontSize: '20px',
              fontStyle: 'normal',
              fontWeight: '700',
              lineHeight: '28px' /* 140% */,
            }}
          >
            {billingSummary?.orderConsumptionReport?.totalOrderCount}
          </div>
        </div>
      </div>
    );
  };
  const renderOrderMetricProgress = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
        <div
          className="font-14-regular-tertiary"
          style={{ marginBottom: '8px' }}
        >
          Used {getFormattedAmount(orderUsed)} /{' '}
          {getFormattedAmount(orderCredit)}
        </div>
        <LinearProgress
          variant="determinate"
          value={orderUsed / orderCredit}
          sx={{
            height: '8px',
            borderRadius: '30px',
            marginBottom: '8px',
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
        <span className="msgDetails">
          <span className="utility font-12-regular-quaternary">
            Price per order:{' '}
            {getFormattedAmount(Number(billingSummary?.perOrderPrice))}
          </span>{' '}
          {/* • */}
        </span>
      </div>
    );
  };

  const renderMetrics = () => {
    return (
      <div
        style={{
          display: 'flex',
          width: '100%',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            justifyContent: 'space-between',
            alignItems: 'center',
            borderRadius: '8px',
            border: '1px solid #D9D9D9',
            marginRight: '12px',
            padding: '16px',
            boxSizing: 'border-box',
            gap: '24px',
          }}
        >
          {renderMessageMetricHeaders()}
          {renderMessageMetricProgress()}
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            justifyContent: 'space-between',
            alignItems: 'center',
            borderRadius: '8px',
            border: '1px solid #D9D9D9',
            marginRight: '12px',
            padding: '16px',
            boxSizing: 'border-box',
            gap: '24px',
          }}
        >
          {renderOrderMetricHeaders()}
          {renderOrderMetricProgress()}
        </div>
      </div>
    );
  };
  return (
    <div
      style={{
        backgroundColor: 'white',
        padding: '16px',
        width: '100%',
        borderRadius: '8px',
        boxSizing: 'border-box',
        marginBottom: '12px',
      }}
    >
      {renderHeader()}
      {renderMetrics()}
    </div>
  );
};
