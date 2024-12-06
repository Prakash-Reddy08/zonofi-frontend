import { GetString } from '@zonofi/zo-components';
import React, { useState } from 'react';
import { Analytics } from '../views/analytics';
import { CampaignDetails } from '@zonofi/seller-rtk-store';

interface CampaignAnalyticsProps {
  campaginDetails: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
}

export const CampaignAnalytics: React.FC<CampaignAnalyticsProps> = ({
  campaginDetails,
}) => {
  return (
    <div className="view-campaign-analytics">
      <div className="view-campaign-analytics-header">
        <div className="view-campaign-analytics-analytics-ab-test">
          <GetString
            text={'Analytics'}
            fontStyle={'semibold'}
            fontSize="14px"
            style={{
              padding: '8px 8px',
            }}
          />
        </div>
      </div>
      <Analytics data={campaginDetails} />
    </div>
  );
};
