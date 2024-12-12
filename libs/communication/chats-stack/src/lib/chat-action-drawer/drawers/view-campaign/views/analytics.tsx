import { getFormattedAmount } from '@zonofi/common';
import { CampaignDetails } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import React from 'react';

interface AnalyticsProps {
  data: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
}

export const Analytics: React.FC<AnalyticsProps> = ({ data }) => {
  const ProgressBar: React.FC<{ percentage: string; bgColor: string }> = ({
    percentage,
    bgColor,
  }) => {
    return (
      <div
        className="view-campaign-analytics-card-progress"
        style={{
          width: `${Math.min(parseFloat(percentage), 100)}%`,
          backgroundColor: bgColor,
        }}
      >
        <GetString text={percentage + '%'} />
      </div>
    );
  };

  const funnel = data?.data?.campaignFunnel;
  console.log(funnel, 'funnel funnel funnel');
  return (
    <div className="view-campaign-analytics-card-wrapper">
      <div className="view-campaign-analytics-card">
        <div className="view-campaign-analytics-card-header">
          <GetString text={'Campaign Funnel'} fontStyle="semibold" />
          <GetString text={`${data?.data?.customerCount} Total Customers`} />
        </div>
        <div
          className="view-campaign-analytics-card-content"
          style={{ whiteSpace: 'nowrap' }}
        >
          <div className="view-campaign-analytics-card-section">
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
            className="view-campaign-analytics-card-section"
            style={{ alignItems: 'center', flex: 1 }}
          >
            {ProgressBar({
              percentage: `${
                funnel?.sentCount?.percentage?.toFixed(2) ??
                funnel?.MESSAGE_SENT?.percentage?.toFixed(2) ??
                0
              }`,
              bgColor: '#F4ECFF',
            })}
            {ProgressBar({
              percentage: `${
                funnel?.MESSAGE_SEEN?.percentage?.toFixed(2) ??
                0
              }`,
              bgColor: '#E3D0FF',
            })}
            {ProgressBar({
              percentage: `${
                funnel?.engagedCount?.percentage?.toFixed(2) ?? 0
              }`,
              bgColor: '#CEABFF',
            })}
            {ProgressBar({
              percentage: `${
                funnel?.orderedCount?.percentage?.toFixed(2) ?? 0
              }`,
              bgColor: '#B784FF',
            })}
          </div>
          <div
            className="view-campaign-analytics-card-section"
            style={{ whiteSpace: 'nowrap' }}
          >
            <GetString
              text={`${
                funnel?.MESSAGE_SENT?.number ??
                funnel?.MESSAGE_DELIVERED?.number ??
                0
              }`}
              style={{ padding: '4px' }}
            />
            <GetString
              text={`${
                funnel?.MESSAGE_SEEN?.number ??
                funnel?.MESSAGE_DELIVERED?.number ??
                0
              }`}
              style={{ padding: '4px' }}
            />
            <GetString
              text={`${funnel?.engagedCount?.number ?? 0}`}
              style={{ padding: '4px' }}
            />
            <GetString
              text={`${funnel?.orderedCount?.number ?? 0}`}
              style={{ padding: '4px' }}
            />
          </div>
        </div>
      </div>
      <div className="view-campaign-analytics-card">
        <div className="view-campaign-analytics-card-header">
          <GetString
            text={'Return on Investments (ROI)'}
            fontStyle="semibold"
          />
        </div>
        <div
          className="view-campaign-analytics-card-content"
          style={{ paddingRight: '16px', gap: '44px' }}
        >
          <img src={SHARED_SVGS.RoiIcon} style={{height: 65, width: 65}} />
          <div className="view-campaign-analytics-roi-content">
            <div className="view-campaign-analytics-roi-content-box">
              <GetString
                text="Campaign Budget"
                fontColor="#8C8C8C"
                fontSize="12px"
                fontStyle="semibold"
              />

              <GetString
                icon={SHARED_SVGS.ZoCoinIcon}
                text={
                  data?.data?.returnOnInvestments?.campaignBudget
                    ? getFormattedAmount(
                        data?.data?.returnOnInvestments?.campaignBudget
                      )
                    : '-'
                }
              />
            </div>
            <div
              className="view-campaign-analytics-roi-content-box"
              style={{ backgroundColor: '#EAF8F2' }}
            >
              <GetString
                text="Total Returns"
                fontColor="#8C8C8C"
                fontSize="12px"
                fontStyle="semibold"
              />
              <GetString
                text={getFormattedAmount(
                  data?.data?.returnOnInvestments?.totalReturn
                )}
                fontStyle="semibold"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
