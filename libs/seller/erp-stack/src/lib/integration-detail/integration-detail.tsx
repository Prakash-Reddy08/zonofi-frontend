import React from 'react';
import { DetailWrapper } from '../detail-wrapper/detail-wrapper';
import './integration-detail.scss';
import { IntegrationCardProps } from '../integration-cards/integration-cards';
import { NewSwitchTabs } from '@zonofi/shared';
import { useIntegrationDetail } from './use-integration-details';
import { IntegrationModal } from './integration-modal';

interface MetadataItemProps {
  label: string;
  value: string;
}

const MetadataItem: React.FC<MetadataItemProps> = ({ label, value }) => {
  return (
    <div className="metadata-item primary-font-regular">
      <div className="metadata-item__label">{label}</div>
      <div className="metadata-item__value">{value}</div>
    </div>
  );
};

interface IntegrationDetailProps {
  availableIntegrations: Omit<IntegrationCardProps, 'onInstall'>[];
  handleBack: () => void;
  id: string;
}
export const IntegrationDetail: React.FC<IntegrationDetailProps> = ({
  availableIntegrations,
  handleBack,
  id,
}) => {
  const {
    integration,
    metadata,
    activeTab,
    setActiveTab,
    tabOptions,
    handleGoBack,
    handleInstall,
    getDescription,
    isInstallModalOpen,
    isSuccessModalOpen,
    handleConfirmInstall,
    handleCancelInstall,
    handleSuccessDone,
  } = useIntegrationDetail({ availableIntegrations, id, handleBack });
  return (
    <>
      <DetailWrapper
        title={integration?.title || ''}
        subtitle={integration?.subtitle || ''}
        logoSrc={integration?.logoSrc || ''}
        isInstalled={integration?.isInstalled || false}
        onGoBack={handleGoBack}
        onInstall={handleInstall}
      >
        <div className="integration-detail__content">
          <div className="integration-detail__main">
            <div className="integration-detail__tabs">
              <NewSwitchTabs
                tabs={tabOptions}
                selectedTab={activeTab}
                setSelectedTab={setActiveTab}
              />
            </div>
            <div className="integration-detail__description">
              {getDescription()}
            </div>
          </div>
          <div className="integration-detail__sidebar">
            <MetadataItem
              label="Deployment type"
              value={metadata.deploymentType}
            />
            <MetadataItem
              label="Published date"
              value={metadata.publishedDate}
            />
            <MetadataItem label="Version" value={metadata.version} />
            <MetadataItem label="Category" value={metadata.category} />
            <MetadataItem label="Pricing" value={metadata.pricing} />
            <MetadataItem
              label="Compatible Editions"
              value={metadata.compatibleEditions}
            />
            <MetadataItem label="For Support Request" value="Report an issue" />
          </div>
        </div>
      </DetailWrapper>
      {isInstallModalOpen && (
        <IntegrationModal
          isOpen={isInstallModalOpen}
          type="install"
          integration={integration}
          onPrimaryAction={handleConfirmInstall}
          onSecondaryAction={handleCancelInstall}
        />
      )}
      {isSuccessModalOpen && (
        <IntegrationModal
          isOpen={isSuccessModalOpen}
          type="success"
          integration={integration}
          onPrimaryAction={handleSuccessDone}
        />
      )}
    </>
  );
};
