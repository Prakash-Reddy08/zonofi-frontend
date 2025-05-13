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
    const appId = appListData?.find((app) => app.code === id)?.id;
    setAppId(appId);
  };

  const onViewDetails = (id: AppListCodes) => {
    const code = id === AppListCodes.CUSTOM ? AppListCodes.ZOSYNC : id;
    const title = availableIntegrationApps.find(
      (app) => app.id === code
    )?.title;
    const tabIndex = tabs.findIndex((tab) => tab.tabName === title);
    if (tabIndex !== -1) {
      setSelectedTab(tabIndex);
    }
  };
  useEffect(() => {
    const hasCustomApp = appListData?.some(
      (app) => app.code === AppListCodes.CUSTOM
    );
    setIntegrations(
      availableIntegrationApps.map((integration) => {
        const apiData = appListData?.find((app) => {
          if (hasCustomApp && integration.id === AppListCodes.ZOSYNC)
            return undefined;
          return (
            app.code ===
            (hasCustomApp && app.code === AppListCodes.CUSTOM
              ? AppListCodes.ZOSYNC
              : integration.id)
          );
        });
        return {
          ...integration,
          isInstalled: apiData?.isSubscribed || false,
          isVisible: Boolean(apiData),
        };
      })
    );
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
