import { GetString } from '@zonofi/zo-components';
import React, { useState } from 'react';
import { Analytics } from '../views/analytics';
import { CampaignDatePicker } from '../views/campaign-date-picker';
import moment from 'moment';

interface CampaignAnalyticsProps {
  datePicker: CampaignDatePicker;
}

export const CampaignAnalytics: React.FC<CampaignAnalyticsProps> = ({
  datePicker,
}) => {
  const analyticsTab = ['Analytics'];
  const [selectedTab, setSelectedTab] = useState('Analytics');
  return (
    <div className="campaign-analytics">
      <div className="campaign-analytics-header">
        <div className="campaign-analytics-analytics-ab-test">
          {analyticsTab.map((tab) => (
            <GetString
              text={tab}
              fontStyle={tab === selectedTab ? 'semibold' : 'regular'}
              fontColor={tab === selectedTab ? '#2C9AD9' : '#626F86'}
              onClick={() => setSelectedTab(tab)}
              style={{
                cursor: 'pointer',
                padding: '12px 16px',
                borderBottom: tab === selectedTab ? '2px solid #2C9AD9' : '',
              }}
            />
          ))}
        </div>
        <div className="campaign-analytics-date-picker-wrapper">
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
        </div>
      </div>
      {selectedTab === 'Analytics' && <Analytics />}
    </div>
  );
};
