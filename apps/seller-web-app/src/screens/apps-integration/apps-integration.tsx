import React from 'react';
import './apps-integration.scss';
import { useIntegrations } from './hooks/useIntegrations';
import {
  IntegrationCard,
  IntegrationCardProps,
  IntegrationDetail,
} from '@zonofi/seller-erp-stack';
import { AppTabList } from '@zonofi/seller-rtk-store';
import { NewSwitchTabsProps } from '@zonofi/shared';

interface AppsIntegrationProps {
  appListData: AppTabList[];
  tabs: NewSwitchTabsProps['tabs'];
  setSelectedTab: React.Dispatch<React.SetStateAction<number>>;
  refreshAppsList: () => void;
  integrations: Omit<IntegrationCardProps, 'onInstall' | 'onViewDetails'>[];
  isInvoiceUploaded?: boolean;
  invoiceLastUpdatedAt?: string;
}
export const AppsIntegration: React.FC<AppsIntegrationProps> = ({
  appListData,
  tabs,
  setSelectedTab,
  refreshAppsList,
  integrations,
  isInvoiceUploaded,
  invoiceLastUpdatedAt,
}) => {
  const {
    selectedIntegrationId,
    installIntegration,
    setSelectedIntegrationId,
    onViewDetails,
    appId,
    availableIntegrations,
  } = useIntegrations({ appListData, tabs, setSelectedTab, integrations });

  return !selectedIntegrationId ? (
    <div className="integration-cards-grid">
      {availableIntegrations?.map((integration) => (
        <IntegrationCard
          key={integration.id}
          {...integration}
          onInstall={installIntegration}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  ) : (
    <div className="integration-details-screen">
      <IntegrationDetail
        id={selectedIntegrationId}
        handleBack={() => {
          setSelectedIntegrationId(null);
          refreshAppsList();
        }}
        availableIntegrations={availableIntegrations}
        appId={appId}
        appListData={appListData}
        isInvoiceUploaded={isInvoiceUploaded}
        invoiceLastUpdatedAt={invoiceLastUpdatedAt}
      />
    </div>
  );
};
