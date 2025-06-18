import { GetString } from '@zonofi/zo-components';
import React, { useState } from 'react';

import { CampaignDetails } from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import './campaign-tabs.scss';

interface CampaignTabsProps {
  setSelectedTab: React.Dispatch<React.SetStateAction<string>>;
  selectedTab: string;
}

export const CampaignTabs: React.FC<CampaignTabsProps> = ({
  setSelectedTab,
  selectedTab,
}) => {
  const tabs = [
    {
      tabName: 'Analytics',
      tabIcon: SHARED_SVGS.GraphIcon,
    },
    {
      tabName: 'Customers',
      tabIcon: SHARED_SVGS.CustomersIcon,
    },
    {
      tabName: 'Products',
      tabIcon: SHARED_SVGS.ProductIcon,
    },
  ];

  return (
    <div className="view-campaign-tabs-container">
      {tabs?.map((x) => (
        <div
          className={
            x?.tabName === selectedTab
              ? 'view-campaign-selected-tab'
              : 'view-campaign-tab-default'
          }
          onClick={() => {
            setSelectedTab(x?.tabName);
          }}
        >
          <CustomSvg
            svg={x.tabIcon}
            height={16}
            width={16}
            colors={{
              fill: x?.tabName === selectedTab ? '#32A7E8' : '#000000',
            }}
          />

          <GetString
            text={x?.tabName}
            fontStyle={'semibold'}
            fontSize="14px"
            style={{
              ...globalStyles.mL8,
            }}
          />
        </div>
      ))}
    </div>
  );
};
