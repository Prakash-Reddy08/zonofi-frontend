import { useState, useEffect, useMemo } from 'react';
import { IntegrationCardProps } from '../components/integration-cards';
import { SHARED_SVGS } from '@zonofi/shared';

const initialIntegrations: Omit<IntegrationCardProps, 'onInstall'>[] = [
  {
    id: 'zotok-api',
    title: "Zōtok API's",
    subtitle: 'Last generated on 31 Mar 2025',
    description:
      'Securely connect your applications to Zötok with comprehensive API access for smooth data exchange.',
    logoSrc: SHARED_SVGS.ZotokAppsLogo,
    isInstalled: false,
    isVisible: false,
  },
  {
    id: 'zosync',
    title: 'ZoSync',
    subtitle: 'Supported for Windows 10',
    description:
      'Download the ZoSync tool for seamless custom sync between your local files and the Zötok platform.',
    logoSrc: SHARED_SVGS.ZotokAppsLogo,
    isInstalled: false,
    isVisible: false,
  },
  {
    id: 'tally',
    title: 'Tally',
    subtitle: 'Supported for Windows 10',
    description:
      'Integrate your Tally ERP data with Zötok for real-time sync of invoices, ledgers, and reports.',
    logoSrc: SHARED_SVGS.TallyLogo,
    isInstalled: false,
    isVisible: false,
  },
];
export const useIntegrations = () => {
  const [integrations, setIntegrations] =
    useState<Omit<IntegrationCardProps, 'onInstall'>[]>(initialIntegrations);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedIntegrationId, setSelectedIntegrationId] = useState<
    string | null
  >(null);
  const availableIntegrations = useMemo(
    () => integrations.filter((integration) => integration.isVisible),
    [integrations]
  );
  useEffect(() => {
    const fetchIntegrations = async () => {
      try {
        setLoading(true);
        setTimeout(() => {
          setIntegrations(
            initialIntegrations.map((i) => ({ ...i, isVisible: true }))
          );
          setLoading(false);
        }, 500);
      } catch (err) {
        setError('Failed to load integrations');
        setLoading(false);
      }
    };

    fetchIntegrations();
  }, []);

  const installIntegration = (id: string) => {
    setSelectedIntegrationId(id);
  };

  return {
    availableIntegrations,
    loading,
    error,
    selectedIntegrationId,
    installIntegration,
    setSelectedIntegrationId,
  };
};
