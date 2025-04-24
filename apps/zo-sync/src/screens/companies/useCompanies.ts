import { useEffect, useState } from 'react';

import {
  tallyCompaniesRequestPayload,
  tallyActiveCompanyRequestPayload,
} from '@zonofi/sync-components';
import {
  getSelectedErpType,
  getSettingsPreference,
  getWorkspaceId,
  useAppSelector,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';

export const useCompanies = () => {
  const [companiesList, setCompaniesList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const config = useAppSelector(getSettingsPreference);
  const [Refreshing, setRefreshing] = useState(false);
  const [companyInfo, setCompanyInfo] = useState(false);
  const [showSyncConfirmation, setShowSyncConfirmation] = useState({
    open: false,
    type: 'order',
  });
  const [listErpHistoryAPI] = useListErpUploadsMutation();

  useEffect(() => {
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);

  useEffect(() => {
    fetchCompaniesData();
  }, [config]);

  const fetchCompaniesData = async () => {
    setRefreshing(true);
    if (config?.port) {
      setLoading(true);
      const hostname = config?.ipAddress
        ? `http://${config.ipAddress}:${config.port}`
        : `http://localhost:${config?.port}`;

      try {
        const [companiesResponse, activeCompaniesResponse] = await Promise.all([
          // @ts-ignore
          window.electron.getCompanies({
            hostname: hostname,
            xmlReqData: tallyCompaniesRequestPayload,
          }),
          // @ts-ignore
          window.electron.getActiveCompanies({
            hostname: hostname,
            xmlReqData: tallyActiveCompanyRequestPayload,
          }),
        ]);

        const parser = new DOMParser();
        const companiesXml = parser.parseFromString(
          companiesResponse?.data,
          'application/xml'
        );
        const activeCompaniesXml = parser.parseFromString(
          activeCompaniesResponse,
          'application/xml'
        );

        const companies = companiesXml.querySelectorAll('COLLECTION > COMPANY');
        const activeCompanies = activeCompaniesXml.querySelectorAll(
          'COLLECTION > COMPANY'
        );

        const fetchedCompanies = Array.from(companies).map((company, index) => {
          const nameElement = company.querySelector('NAME');
          return {
            id: `${index + 1}`,
            name: nameElement?.textContent || 'Unknown Company',
            status: 'Disconnected',
          };
        });

        const fetchedActiveCompanies = Array.from(activeCompanies).map(
          (company, index) => {
            const nameElement = company.querySelector('NAME');
            return {
              id: `${index + 1}`,
              name: nameElement?.textContent || 'Unknown Company',
              status: 'Connected',
            };
          }
        );

        const activeCompanyNames = fetchedActiveCompanies.map(
          (company) => company.name
        );

        // @ts-ignore
        const pref = await window.electron?.getPreferences();
        const previousCompanyGuid = pref?.settings?.companyGuid || '';
        const activeCompanyGUID =
          activeCompaniesXml.querySelector('COLLECTION > COMPANY > GUID')
            ?.textContent || '';

        if (previousCompanyGuid && previousCompanyGuid !== activeCompanyGUID) {
          console.log('Different company');
          setCompanyInfo(true);
        } else {
          setCompanyInfo(false);
        }

        const updatedCompanies = fetchedCompanies.map((company) => {
          if (activeCompanyNames.includes(company.name)) {
            return {
              ...company,
              status: 'Connected',
            };
          }
          return company;
        });

        // @ts-ignore
        await window.electron?.setPreferences({
          ...pref,
          settings: {
            ...pref?.settings,
            isTallyConnected: true,
          },
        });
        setCompaniesList(updatedCompanies);
        setRefreshing(false);
      } catch (error) {
        // @ts-ignore
        const pref = await window.electron?.getPreferences();
        // @ts-ignore
        await window.electron?.setPreferences({
          ...pref,
          settings: {
            ...pref?.settings,
            isTallyConnected: false,
          },
        });
        console.error('Error fetching companies:', error);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    }
  };

  return {
    fetchCompaniesData,
    loading,
    isOnline,
    Refreshing,
    companiesList,
    showSyncConfirmation,
    setShowSyncConfirmation,
    companyInfo,
  };
};
