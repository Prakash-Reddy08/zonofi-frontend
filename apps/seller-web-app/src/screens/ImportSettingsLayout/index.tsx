import React, { useContext, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { BulkImports } from '../BulkImports';
import { ERPDataSync } from '../ERPDataSync/erp-data-sync';
import './index.scss';

export const ImportSettingsLayout: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const [selectedTab, setSelectedTab] = useState(0);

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
