import { getFormattedAmount } from '@zonofi/common';
import { SHARED_SVGS } from '@zonofi/shared';
import { GetString } from '@zonofi/ui-components';
import React from 'react';

export const Analytics: React.FC = () => {
  const ProgressBar: React.FC<{ percentage: string; bgColor: string }> = ({
    percentage,
    bgColor,
  }) => {
    return (
      <div
        className="campaign-analytics-card-progress"
        style={{ width: percentage + '%', backgroundColor: bgColor }}
      >
        <GetString text={percentage + '%'} />
      </div>
    );
  };
  return (
    <div className="campaign-analytics-card-wrapper">
      <div className="campaign-analytics-card">
        <div className="campaign-analytics-card-header">
          <GetString text={'Campaign Funnel'} fontStyle="semibold" />
          <GetString text="60 Total Customers" />
        </div>
        <div
          className="campaign-analytics-card-content"
          style={{ whiteSpace: 'nowrap' }}
        >
          <div className="campaign-analytics-card-section">
            <GetString
              text="Total Sents"
              fontColor="#595959"
              style={{ padding: '4px' }}
            />
            <GetString
              text="Total Impressions"
              fontColor="#595959"
              style={{ padding: '4px' }}
            />
            <GetString
              text="Total Customers Engaged"
              fontColor="#595959"
              style={{ padding: '4px' }}
            />
            <GetString
              text="Total Customers Ordered"
              fontColor="#595959"
              style={{ padding: '4px' }}
            />
          </div>
          <div
            className="campaign-analytics-card-section"
            style={{ alignItems: 'center', flex: 1 }}
          >
            {ProgressBar({ percentage: '100', bgColor: '#F4ECFF' })}
            {ProgressBar({ percentage: '100', bgColor: '#E3D0FF' })}
            {ProgressBar({ percentage: '60', bgColor: '#CEABFF' })}
            {ProgressBar({ percentage: '40', bgColor: '#B784FF' })}
          </div>
          <div
            className="campaign-analytics-card-section"
            style={{ whiteSpace: 'nowrap' }}
          >
            <GetString text="24" style={{ padding: '4px' }} />
            <GetString text="24" style={{ padding: '4px' }} />
            <GetString text="14" style={{ padding: '4px' }} />
            <GetString text="10" style={{ padding: '4px' }} />
          </div>
        </div>
      </div>
      <div className="campaign-analytics-card">
        <div className="campaign-analytics-card-header">
          <GetString
            text={'Return on Investments (ROI)'}
            fontStyle="semibold"
          />
        </div>
        <div
          className="campaign-analytics-card-content"
          style={{ paddingRight: '16px', gap: '44px' }}
        >
          <img src={SHARED_SVGS.RoiIcon} />
          <div className="campaign-analytics-roi-content">
            <div className="campaign-analytics-roi-content-box">
              <GetString
                text="Campaing Budget"
                fontColor="#8C8C8C"
                fontSize="12px"
                fontStyle="semibold"
              />
              <GetString icon={SHARED_SVGS.ZoCoinIcon} text="48" />
            </div>
            <div
              className="campaign-analytics-roi-content-box"
              style={{ backgroundColor: '#EAF8F2' }}
            >
              <GetString
                text="Total Returns"
                fontColor="#8C8C8C"
                fontSize="12px"
                fontStyle="semibold"
              />
              <GetString
                text={getFormattedAmount(20000)}
                fontStyle="semibold"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
