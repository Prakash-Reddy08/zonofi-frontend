import { useState, useEffect, useMemo } from 'react';
import {
  availableIntegrationApps,
  IntegrationCardProps,
} from '@zonofi/seller-erp-stack';
import { AppListCodes, GetAppsListResponse } from '@zonofi/seller-rtk-store';
import { NewSwitchTabsProps } from '@zonofi/shared';

export const useIntegrations = ({
  appListData,
  tabs,
  setSelectedTab,
}: {
  appListData: GetAppsListResponse[];
  tabs: NewSwitchTabsProps['tabs'];
  setSelectedTab: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const [integrations, setIntegrations] = useState<
    Omit<IntegrationCardProps, 'onInstall' | 'onViewDetails'>[]
  >(availableIntegrationApps);
  const [selectedIntegrationId, setSelectedIntegrationId] =
    useState<AppListCodes | null>(null);
  const [appId, setAppId] = useState<string | null>(null);
  const availableIntegrations = useMemo(
    () => integrations.filter((integration) => integration.isVisible),
    [integrations]
  );

  const installIntegration = (id: AppListCodes) => {
    setSelectedIntegrationId(id);
    const appId = appListData?.find(
      (app) =>
        app.code === (id === AppListCodes.ZOSYNC ? AppListCodes.CUSTOM : id)
    )?.id;
    setAppId(appId);
  };

  const onViewDetails = (id: AppListCodes) => {
    const code = id === AppListCodes.CUSTOM ? AppListCodes.ZOSYNC : id;
    const title = availableIntegrationApps.find(
      (app) => app.id === code
    )?.title;
    const tabIndex = tabs.findIndex((tab) => tab.tabName === title);
    if (tabIndex !== -1) {
      const appId = appListData?.find(
        (app) =>
          app.code === (id === AppListCodes.ZOSYNC ? AppListCodes.CUSTOM : id)
      )?.id;
      console.log('ajdfksdjf', id, appId, appListData);
      setAppId(appId);
      setSelectedTab(tabIndex);
    }
  };
  useEffect(() => {
    //consider CUSTOM as ZOSYNC
    const hasCustomApp = appListData?.some(
      (app) => app.code === AppListCodes.CUSTOM
    );
    const integrations = availableIntegrationApps.map((integration) => {
      const code =
        integration.id === AppListCodes.ZOSYNC && hasCustomApp
          ? AppListCodes.CUSTOM
          : integration.id;
      const apiData = appListData?.find((app) => {
        return app.code === code;
      });
      return {
        ...integration,
        isInstalled: apiData?.isSubscribed || false,
        isVisible: Boolean(apiData),
      };
    });
    setIntegrations(integrations);
  }, [appListData]);

  return {
    availableIntegrations,
    selectedIntegrationId,
    installIntegration,
    setSelectedIntegrationId,
    onViewDetails,
    appId,
  };
};
