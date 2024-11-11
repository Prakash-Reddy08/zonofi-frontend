import { GetString } from '@zonofi/ui-components';
import React, { useState } from 'react';
import { Analytics } from '../views/analytics';

export const CampaignAnalytics: React.FC = () => {
  const analyticsTab = ['Analytics', 'A/B Testing'];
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
        <div>Date</div>
      </div>
      {selectedTab === 'Analytics' && <Analytics />}
    </div>
  );
};
