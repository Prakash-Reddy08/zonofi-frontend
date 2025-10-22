import React, { useContext, useEffect, useState } from 'react';
import { NewSwitchTabs, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
// import { BulkImports } from '../BulkImports/BulkImportedHistory';
import { ERPDataSync } from '../ERPDataSync/erp-data-sync';
import { useLocation } from 'react-router-dom';
import { AppsIntegration } from '../apps-integration/apps-integration';
import {
  AppListCodes,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAppsListQuery,
} from '@zonofi/seller-rtk-store';
import {
  AvailableApps,
  availableIntegrationApps,
  IntegrationDetail,
} from '@zonofi/seller-erp-stack';
import './import-settings.scss';

const defaultTabs = [
  {
    tabName: 'Data Sync',
    tabIcon: SHARED_SVGS.Synchronize,
  },
  // { tabName: 'Imports' },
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
  const [selectedTab, setSelectedTab] = useState(1);
  const [appsListAPI, appsListAPTResponse] = useLazyGetAppsListQuery();
  const [tabs, setTabs] = useState<any>(defaultTabs);
  const [showSetup, setShowSetup] = useState(false);
  const [integrations, setIntegrations] = useState<AvailableApps[]>(
    availableIntegrationApps
  );
  const navigateToDataSyncTab = () => {
    setSelectedTab(0);
  };
  useEffect(() => {
    if (selectedTab === 1) {
      appsListAPI({
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [selectedTab]);

  useEffect(() => {
    if (tab === 'erp') {
      setSelectedTab(0);
    }
  }, [tab]);

  useEffect(() => {
    if (appsListAPTResponse.isSuccess) {
      if (appsListAPTResponse.data?.apps.length > 0) {
        const installedAppsCodes = appsListAPTResponse.data?.apps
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

        const hasCustomApp = appsListAPTResponse?.data?.apps?.some(
          (app) => app.code === AppListCodes.CUSTOM
        );
        const integrations = availableIntegrationApps.map((integration) => {
          const code =
            integration.id === AppListCodes.ZOSYNC && hasCustomApp
              ? AppListCodes.CUSTOM
              : integration.id;
          const apiData = appsListAPTResponse?.data?.apps?.find((app) => {
            return app.code === code;
          });

          return {
            ...integration,
            version: apiData?.attributes?.version || '-',
            isInstalled:
              (apiData?.erpSystemSubscriptionStatus === 'Inactive'
                ? false
                : true) || false,
            isVisible: Boolean(apiData),
            // isAvailable: apiData?.isSubscribed,
          };
        });
        setIntegrations(integrations);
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
      {!(selectedTab === 0 && showSetup) && (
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
      )}
      {/* {selectedTab === 0 ? <BulkImports /> : <ERPDataSync />} */}
      {selectedTab === 0 ? (
        <ERPDataSync showSetup={showSetup} setShowSetup={setShowSetup} />
      ) : // ) : selectedTab === 1 ? (
      //   <BulkImports />
      selectedTab === 1 ? (
        <AppsIntegration
          refreshAppsList={refreshAppsList}
          appListData={appsListAPTResponse.data?.apps}
          isInvoiceUploaded={appsListAPTResponse?.data?.invoiceUploaded}
          tabs={tabs}
          integrations={integrations}
          setSelectedTab={setSelectedTab}
        />
      ) : (
        <div className="integrated-app">
          <IntegrationDetail
            availableIntegrations={integrations}
            id={tabs[selectedTab]?.code}
            appId={tabs[selectedTab]?.id}
            key={tabs[selectedTab]?.id}
            handleBack={() => {}}
            isInstallView
            navigateToDataSyncTab={navigateToDataSyncTab}
            navigateToAppsTab={navigateToAppsTab}
            appListData={appsListAPTResponse.data?.apps}
            isInvoiceUploaded={appsListAPTResponse?.data?.invoiceUploaded}
            invoiceLastUpdatedAt={appsListAPTResponse?.data?.lastUpdatedAt}
          />
        </div>
      )}
    </div>
  );
};
