import { GetString } from '@zonofi/zo-components';
import React, { useState } from 'react';
import { Analytics } from '../views/analytics';
import { CampaignDatePicker } from '../views/campaign-date-picker';
import moment from 'moment';
import { CampaignDetails, Product } from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';

interface CampaignAnalyticsProps {
  datePicker: CampaignDatePicker;
  campaginDetails: {
    isLoading: boolean;
    data?: CampaignDetails;
  };
  productList: Product[];
}

export const CampaignAnalytics: React.FC<CampaignAnalyticsProps> = ({
  datePicker,
  campaginDetails,
  productList,
}) => {
  const analyticsTab = [
    {
      tabName: 'Analytics',
      tabIcon: SHARED_SVGS.GraphIcon,
    },
  ];
  const [selectedTab, setSelectedTab] = useState('Analytics');
  return (
    <div className="campaign-analytics">
      <div className="campaign-analytics-header">
        <div className="campaign-analytics-analytics-ab-test">
          {analyticsTab.map((tab) => (
            <div className="campaign-analytics-tabs-view">
              <CustomSvg
                svg={tab.tabIcon}
                height={16}
                width={16}
                colors={{
                  fill: tab?.tabName === selectedTab ? '#32A7E8' : '#000000',
                }}
              />
              <GetString
                text={tab.tabName}
                fontStyle={tab.tabName === selectedTab ? 'semibold' : 'regular'}
                fontColor={tab.tabName === selectedTab ? '#2C9AD9' : '#626F86'}
                onClick={() => setSelectedTab(tab.tabName)}
                style={{
                  cursor: 'pointer',
                  padding: '14px 8px',
                  borderBottom:
                    tab?.tabName === selectedTab ? '2px solid #2C9AD9' : '',
                }}
              />
            </div>
          ))}
        </div>
        <div className="campaign-analytics-hr-line" />
        {/* <div className="campaign-analytics-date-picker-wrapper">
          <GetString
            text={`${moment(datePicker.startDate).format(
              'DD/MM/YYYY'
            )} - ${moment(datePicker.endDate).format('DD/MM/YYYY')}`}
          />
          <CampaignDatePicker
            popup={datePicker.popup}
            startDate={datePicker.startDate}
            endDate={datePicker.endDate}
            setPopup={datePicker.setPopup}
            setDateSelectionRange={datePicker.setDateSelectionRange}
          />
        </div> */}
      </div>
      {selectedTab === 'Analytics' && (
        <Analytics data={campaginDetails} productsData={productList} />
      )}
    </div>
  );
};
