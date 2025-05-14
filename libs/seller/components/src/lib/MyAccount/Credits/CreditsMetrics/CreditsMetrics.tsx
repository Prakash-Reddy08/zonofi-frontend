import { Button, LinearProgress, Tooltip } from '@mui/material';
import { getFormattedAmount } from '@zonofi/common';
import { ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import { SVGS } from '../../../Assets';
import './CreditsMetrics.scss';
import { GetBillingSummaryResponse } from '@zonofi/seller-rtk-store';

interface ICreditsMetricsProps {
  billingSummary: GetBillingSummaryResponse;
}

export const CreditsMetrics: React.FunctionComponent<ICreditsMetricsProps> = (
  props
) => {
  const { billingSummary } = props;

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
            Plan credits will expire on 31 Mar 2025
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
            onClick={() => {}}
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
            {getFormattedAmount(billingSummary?.Balance?.find(item => item.balanceType === 'consumptions')?.amount)}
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
          Used {getFormattedAmount(Number(billingSummary?.consumptionReport?.total_charge))}/ {getFormattedAmount(Number(billingSummary?.Balance?.find(item => item.balanceType === 'consumptions')?.amount))}
        </div>
        <LinearProgress
          variant="determinate"
          value={70}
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
            <span className="dots font-12-regular-quaternary">•</span>Utility: {getFormattedAmount(1000)} •
            ${0.12}/message
          </span>{' '}
          {/* • */}
          <span className="marketing font-12-regular-quaternary">
            <span className="dots font-12-regular-quaternary">•</span>Marketing:{' '}
            {getFormattedAmount(1354)} •  ${0.88}/message
          </span>
        </span>
      </div>
    );
  };
  const renderOrderMetricHeaders = () => {
    return (  <div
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
          {getFormattedAmount(billingSummary?.Balance?.find(item => item.balanceType === 'transactions')?.amount)}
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
    </div>)
  };
  const renderOrderMetricProgress = () => {
    return  <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
    <div
      className="font-14-regular-tertiary"
      style={{ marginBottom: '8px' }}
    >
      Used 2,354.3/ 5,000
    </div>
    <LinearProgress
      variant="determinate"
      value={70}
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
       Price per order: {getFormattedAmount(1000)} 
      </span>{' '}
      {/* • */}
    
    </span>
  </div>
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
            gap: '24px', }}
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
