import { GetString } from '@zonofi/zo-components';
import React from 'react';

export const CampaignInformation = () => {
  return (
    <div className="campaign-detail-info">
      <div className="campaign-detail-info-desc">
        <GetString
          text="Campaign Name"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        <GetString text="New Products Launch Campaign" />
      </div>
      <div className="campaign-detail-info-desc">
        <GetString
          text="Customers"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        <GetString text="24" />
      </div>
      <div className="campaign-detail-info-desc">
        <GetString
          text="Products"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        <GetString text="10" />
      </div>
      <div className="campaign-detail-info-desc">
        <GetString
          text="Created Date"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        <GetString text="19 oct 2024" />
      </div>
      <div className="campaign-detail-info-desc">
        <GetString
          text="Published Date"
          fontStyle="semibold"
          fontSize="12px"
          fontColor="#8C8C8C"
        />
        <GetString text="19 oct 2024" />
      </div>
    </div>
  );
};
