import React, { useContext, useEffect, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { BulkImports } from '../BulkImports';
import { ERPDataSync } from '../ERPDataSync/erp-data-sync';
import './index.scss';
import { useLocation } from 'react-router-dom';

export const ImportSettingsLayout: React.FC = () => {
  const location = useLocation();
  const { theme } = useContext(ThemeContext);
  const [selectedTab, setSelectedTab] = useState(1);

  // useEffect(() => {
  //   const value = location?.state;
  //   if (value === 'erp') {
  //     setSelectedTab(1);
  //   } else {
  //     setSelectedTab(0);
  //   }
  // }, []);

  return (
    <div className="import-setting">
      <div
        className="import-setting-tabs"
        style={{ ...theme.fontConfig.semiBold }}
      >
        <span
          className={`import-setting-tab ${selectedTab === 0 && ' active-tab'}`}
          onClick={() => setSelectedTab(0)}
        >
          Import Source
        </span>
        <span
          className={`import-setting-tab ${selectedTab === 1 && ' active-tab'}`}
          onClick={() => setSelectedTab(1)}
        >
          ERP Data Sync
        </span>
      </div>
      {selectedTab === 0 ? <BulkImports /> : <ERPDataSync />}
    </div>
  );
};
