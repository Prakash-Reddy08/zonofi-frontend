import React, { useContext, useState } from 'react';
import { NewSwitchTabs, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { BulkImports } from '../BulkImports';
import { ERPDataSync } from '../ERPDataSync/erp-data-sync';
import './index.scss';
import { useLocation } from 'react-router-dom';
import { AppsIntegration } from '../apps-integration/apps-integration';

export const ImportSettingsLayout: React.FC = () => {
  const location = useLocation();
  const { theme } = useContext(ThemeContext);
  const [selectedTab, setSelectedTab] = useState(2);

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
        <NewSwitchTabs
          tabs={[
            {
              tabName: 'Data Sync',
              tabIcon: SHARED_SVGS.Synchronize,
            },
            { tabName: 'Imports' },
            {
              tabName: 'Apps',
              tabIcon: SHARED_SVGS.AppsAndConsent,
            },
          ]}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
      </div>
      {/* {selectedTab === 0 ? <BulkImports /> : <ERPDataSync />} */}
      {selectedTab === 0 ? (
        <ERPDataSync />
      ) : selectedTab === 1 ? (
        <BulkImports />
      ) : (
        <AppsIntegration />
      )}
    </div>
  );
};
