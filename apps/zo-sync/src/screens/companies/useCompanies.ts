import { useEffect, useState } from 'react';

import {
  tallyCompaniesRequestPayload,
  tallyActiveCompanyRequestPayload,
} from '@zonofi/sync-components';
import {
  dispatch,
  getSelectedErpType,
  getSettingsPreference,
  getWorkspaceId,
  updatePreferences,
  useAppSelector,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';
import { updateCompaniesInPreferences } from './helpers/companyHelpers';

export const useCompanies = () => {
  const [companiesList, setCompaniesList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const config = useAppSelector(getSettingsPreference);
  const [Refreshing, setRefreshing] = useState(false);
  const [companyInfo, setCompanyInfo] = useState(false);
  const [previousGuid, setPreviousGuid] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<any>(null);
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
    if (config?.port) {
      fetchCompaniesData();
    }
  }, []);

  useEffect(() => {
    if (config?.port) {
      fetchCompaniesData();
    }
  }, [config?.port]);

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
        if (process.env.NX_APP_ENV === 'QA') {
          console.log('companiesResponse', companiesResponse);
          console.log('activeCompaniesResponse', activeCompaniesResponse);
        }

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
          const guidElement = company.querySelector('GUID');
          return {
            id: `${index + 1}`,
            name: nameElement?.textContent || 'Unknown Company',
            guid: guidElement?.innerHTML || '',
            status: 'Disconnected' as const,
          };
        });

        const fetchedActiveCompanies = Array.from(activeCompanies).map(
          (company, index) => {
            const nameElement = company.querySelector('NAME');
            const guidElement = company.querySelector('GUID');
            return {
              id: `${index + 1}`,
              name: nameElement?.textContent || 'Unknown Company',
              guid: guidElement?.innerHTML || '',
              status: 'Connected' as const,
            };
          }
        );

        const activeCompanyNames = fetchedActiveCompanies.map(
          (company) => company.name
        );

        // @ts-ignore
        const pref = await window.electron?.getPreferences();
        const previousCompanyGuid = pref?.settings?.companyGuidPrev || '';
        setPreviousGuid(previousCompanyGuid);
        const activeCompanyGUID =
          activeCompaniesXml.querySelector('COLLECTION > COMPANY > GUID')
            ?.textContent || '';

        const activeCompanyName =
          activeCompaniesXml.querySelector('COLLECTION > COMPANY > NAME')
            ?.textContent || '';
        // @ts-ignore
        await window.electron?.setPreferences({
          ...pref,
          settings: {
            ...pref?.settings,
            isTallyConnected: true,
            companyName: activeCompanyName,
            companyGuid: activeCompanyGUID,
          },
        });
        dispatch(
          updatePreferences({
            ...pref?.settings,
            isTallyConnected: true,
            companyName: activeCompanyName,
            companyGuid: activeCompanyGUID,
          })
        );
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
              status: 'Connected' as const,
            };
          }
          return {
            ...company,
            status: 'Disconnected' as const,
          };
        });

        // Get current preferences
        // @ts-ignore
        const currentPref = await window.electron?.getPreferences();

        // Update companies in preferences and get final list
        const finalCompaniesList = await updateCompaniesInPreferences(
          updatedCompanies,
          currentPref
        );

        setCompaniesList(finalCompaniesList);

        // Set the selected company to the active company if available
        const activeCompany = finalCompaniesList.find(
          (company) =>
            company.status === 'Connected' &&
            activeCompanyNames.includes(company.name)
        );
        if (activeCompany) {
          setSelectedCompany(activeCompany);
        }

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
        dispatch(
          updatePreferences({
            ...pref?.settings,
            isTallyConnected: false,
          })
        );
        setLoading(false);
        console.error('Error fetching companies:', error);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    }
  };

  const matchedCompany = companiesList.find(
    (company) => company.guid === previousGuid
  );
  const matchedCompanyName = matchedCompany?.name || null;

  return {
    fetchCompaniesData,
    loading,
    isOnline,
    Refreshing,
    companiesList,
    setCompaniesList,
    showSyncConfirmation,
    setShowSyncConfirmation,
    companyInfo,
    previousGuid,
    config,
    matchedCompanyName,
    selectedCompany,
    setSelectedCompany,
  };
};
