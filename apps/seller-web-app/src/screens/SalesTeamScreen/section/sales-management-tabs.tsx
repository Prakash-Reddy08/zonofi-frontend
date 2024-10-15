import React, { useContext } from 'react';
import { useSaleManagementTabs } from '../hooks/useSalesManagementTabs';
import { ThemeContext } from '@zonofi/shared';

export const SalesManagementTabs = () => {
  const { theme } = useContext(ThemeContext);
  const { tabs, selectedTab, setSelectedTab, getSelectedTabView } =
    useSaleManagementTabs();
  return (
    <div className="sales-detail-screen-management-tabs">
      <div className="sales-detail-screen-tabs">
        {tabs.map((tab) => (
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '16px',
              color: tab === selectedTab ? '#2C9AD9' : '#626F86',
              borderBottom: tab === selectedTab ? '2px solid #2C9AD9' : '',
              padding: '0px 24px 11px 24px',
              cursor: 'pointer',
            }}
            onClick={() => setSelectedTab(tab)}
          >
            {tab}
          </span>
        ))}
      </div>
      {getSelectedTabView()}
    </div>
  );
};
