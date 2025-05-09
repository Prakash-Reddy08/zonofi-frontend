import React from 'react';
import './apps-integration.scss';
import { IntegrationCard } from './components/integration-cards';
import { useIntegrations } from './hooks/useIntegrations';
import { IntegrationDetail } from './components/integration-detail';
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
        id={selectedIntegrationId}
        handleBack={() => setSelectedIntegrationId(null)}
        availableIntegrations={availableIntegrations}
      />
    </div>
  );
};
