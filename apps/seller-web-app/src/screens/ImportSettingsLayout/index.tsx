import React, { useContext, useEffect, useState } from 'react';
import {
  NewSwitchTabs,
  NewSwitchTabsProps,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { BulkImports } from '../BulkImports';
import { ERPDataSync } from '../ERPDataSync/erp-data-sync';
import './index.scss';
import { useLocation } from 'react-router-dom';
import { AppsIntegration } from '../apps-integration/apps-integration';
import {
  AppListCodes,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAppsListQuery,
} from '@zonofi/seller-rtk-store';
import {
  availableIntegrationApps,
  IntegrationDetail,
} from '@zonofi/seller-erp-stack';

const defaultTabs = [
  {
    tabName: 'Data Sync',
    tabIcon: SHARED_SVGS.Synchronize,
  },
  { tabName: 'Imports' },
  {
    tabName: 'Apps',
    tabIcon: SHARED_SVGS.AppsAndConsent,
  },
];
export const ImportSettingsLayout: React.FC = () => {
  const location = useLocation();
  const tab = location?.state;
  const workspaceId = useAppSelector(getWorkspaceId);
  const { theme } = useContext(ThemeContext);
  const [selectedTab, setSelectedTab] = useState(tab === 'erp' ? 0 : 2);
  const [appsListAPI, appsListAPTResponse] = useLazyGetAppsListQuery();
  const [tabs, setTabs] = useState<any>(defaultTabs);
  // useEffect(() => {
  //   const value = location?.state;
  //   if (value === 'erp') {
  //     setSelectedTab(1);
  //   } else {
  //     setSelectedTab(0);
  //   }
  // }, []);
  const navigateToDataSyncTab = () => {
    setSelectedTab(0);
  };
  useEffect(() => {
    if (selectedTab === 2) {
      appsListAPI({
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [selectedTab]);

  //   useEffect(() => {
  //     if (tabName) {
  //       const tabIndex = tabs.findIndex((tab) => tab.tabName === tabName);
  //       console.log(tabName, tabIndex, 'TabName');
  //       if (tabIndex !== -1) {
  //         setSelectedTab(tabIndex);
  //       }
  //     }
  //   }, [tabName]);
  useEffect(() => {
    if (tab === 'erp') {
      setSelectedTab(0);
    }
  }, [tab]);
  useEffect(() => {
    if (appsListAPTResponse.isSuccess) {
      if (appsListAPTResponse.data.length > 0) {
        const installedAppsCodes = appsListAPTResponse.data
          .filter((app) => app.isSubscribed)
          .map((app) => ({
            code:
              app.code === AppListCodes.CUSTOM ? AppListCodes.ZOSYNC : app.code,
            id: app.id,
          }));
        const nonDuplicateTabs = Array.from(
          new Set(installedAppsCodes.map((app) => app.code))
        );
        const newTabs = availableIntegrationApps
          .filter((app) => nonDuplicateTabs.includes(app.id))
          .map((app) => {
            return {
              tabName: app.title,
              id: installedAppsCodes?.find(
                (installedApp) => installedApp.code === app.id
              )?.id,
              code: app.id,
            };
          });
        setTabs(() => {
          return [...defaultTabs, ...newTabs];
        });
      }
    }
  }, [appsListAPTResponse]);
  const refreshAppsList = () => {
    appsListAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };
  const navigateToAppsTab = () => {
    setSelectedTab(2);
  };
  return (
    <div className="import-setting">
      <div
        className="import-setting-tabs"
        style={{ ...theme.fontConfig.semiBold }}
      >
        <NewSwitchTabs
          tabs={tabs}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
      </div>
      {/* {selectedTab === 0 ? <BulkImports /> : <ERPDataSync />} */}
      {selectedTab === 0 ? (
        <ERPDataSync />
      ) : selectedTab === 1 ? (
        <BulkImports />
      ) : selectedTab === 2 ? (
        <AppsIntegration
          refreshAppsList={refreshAppsList}
          appListData={appsListAPTResponse.data}
          tabs={tabs}
          setSelectedTab={setSelectedTab}
        />
      ) : (
        <div className="integrated-app">
          <IntegrationDetail
            availableIntegrations={availableIntegrationApps}
            id={tabs[selectedTab]?.code}
            appId={tabs[selectedTab]?.id}
            key={tabs[selectedTab]?.id}
            handleBack={() => {}}
            isInstallView
            navigateToDataSyncTab={navigateToDataSyncTab}
            navigateToAppsTab={navigateToAppsTab}
            appListData={appsListAPTResponse.data}
          />
        </div>
      )}
    </div>
  );
};
