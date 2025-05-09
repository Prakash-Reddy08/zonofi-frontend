import React, { useMemo } from 'react';
import { DetailWrapper } from './detail-wrapper';
import './integration-detail.scss';
import { IntegrationCardProps } from './integration-cards';
import { NewSwitchTabs, NewSwitchTabsProps } from '@zonofi/shared';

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
  const integration = useMemo(
    () => availableIntegrations.find((item) => item.id === id),
    [availableIntegrations, id]
  );
  const metadata = useMemo(() => {
    if (id === 'zotok-api') {
      return {
        deploymentType: 'API & Integrations',
        publishedDate: 'Feb 26, 2020',
        version: 'v 1.20',
        category: 'Dev',
        pricing: 'Free',
        compatibleEditions: 'Starter & Pro',
      };
    } else if (id === 'tally') {
      return {
        deploymentType: 'Windows app',
        publishedDate: 'Feb 26, 2020',
        version: 'v 1.20',
        category: 'Sales & Marketing',
        pricing: 'Free',
        compatibleEditions: 'Starter & Pro',
      };
    } else {
      return {
        deploymentType: 'Desktop app',
        publishedDate: 'Feb 26, 2020',
        version: 'v 1.0',
        category: 'Integration',
        pricing: 'Free',
        compatibleEditions: 'Starter & Pro',
      };
    }
  }, [id]);
  const [activeTab, setActiveTab] = React.useState(0);
  const handleGoBack = () => {
    handleBack();
  };

  const handleInstall = () => {
    handleBack();
  };

  const getTallyDescription = () => (
    <>
      <p className="primary-font-semibold">
        The Tally sync platform that helps you connect your data seamlessly with
        Zotok.
      </p>
      <p className="primary-font-regular">
        Sync your Tally data effortlessly with Zotok's smart integration. Our
        TDL-based solution keeps your business in sync by automatically pushing
        orders, invoices, payments, ledgers, and customer details from Tally to
        the Zotok web app. This ensures your accounts and operations are always
        up to date, reducing manual work and errors. Get started by connecting
        your Tally with Zotok for smooth and real-time data flow.
      </p>
      <div className="key-features primary-font-regular">
        <p className="primary-font-semibold">Key features:</p>
        <ul>
          <li>
            Sync sales and purchase orders from Tally to your Zotok dashboard
          </li>
          <li>
            Automatically push invoices and payment records for real-time
            tracking
          </li>
          <li>
            Keep your customer and supplier databases updated across both
            platforms
          </li>
          <li>
            Sync ledger balances and transactions to maintain financial accuracy
          </li>
          <li>
            Save time with automated, scheduled syncs—no manual exports needed
          </li>
        </ul>
      </div>
    </>
  );

  const getZotokAPIDescription = () => (
    <p className="primary-font-regular">
      Manage and generate secure API keys to connect your applications with the
      Zōtok platform. Control access levels, monitor usage, and integrate
      seamlessly with orders, invoices, payments, and customer data APIs. Easily
      create, revoke, or rotate keys to ensure safe and reliable connectivity
      for your business.
    </p>
  );

  const renderDescription = () => {
    switch (id) {
      case 'zotok-api':
        return getZotokAPIDescription();
      case 'tally':
        return getTallyDescription();
      default:
        return (
          <p className="primary-font-regular">{integration.description}</p>
        );
    }
  };

  const tabOptions: NewSwitchTabsProps['tabs'] = useMemo(() => {
    if (id === 'zotok-api') {
      return [{ tabName: 'Details' }];
    } else if (id === 'tally') {
      return [{ tabName: 'Details' }];
    } else if (id === 'zosync') {
      return [{ tabName: 'Details' }];
    }
    return [];
  }, [id]);

  return (
    <DetailWrapper
      title={integration?.title}
      subtitle={integration?.subtitle || ''}
      logoSrc={integration?.logoSrc}
      isInstalled={integration?.isInstalled}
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
            {renderDescription()}
          </div>
        </div>
        <div className="integration-detail__sidebar">
          <MetadataItem
            label="Deployment type"
            value={metadata.deploymentType}
          />
          <MetadataItem label="Published date" value={metadata.publishedDate} />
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
  );
};
