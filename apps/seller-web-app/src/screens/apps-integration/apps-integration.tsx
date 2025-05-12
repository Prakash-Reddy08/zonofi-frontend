import React from 'react';
import './apps-integration.scss';
import { useIntegrations } from './hooks/useIntegrations';
import { IntegrationCard, IntegrationDetail } from '@zonofi/seller-erp-stack';
export const AppsIntegration = () => {
  const {
    availableIntegrations,
    selectedIntegrationId,
    installIntegration,
    setSelectedIntegrationId,
  } = useIntegrations();

  return !selectedIntegrationId ? (
    <div className="integration-cards-grid">
      {availableIntegrations?.map((integration) => (
        <IntegrationCard
          key={integration.id}
          {...integration}
          onInstall={installIntegration}
        />
      ))}
    </div>
  ) : (
    <div className="integration-details-screen">
      <IntegrationDetail
        isInstallView
        id={selectedIntegrationId}
        handleBack={() => setSelectedIntegrationId(null)}
        availableIntegrations={availableIntegrations}
      />
    </div>
  );
};
