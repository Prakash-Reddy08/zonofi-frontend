import { useEffect, useState } from 'react';

import {
  tallyCompaniesRequestPayload,
  tallyActiveCompanyRequestPayload,
  TallyAPIProductsCustomers,
  TallyAPIVouchers,
  TallyVouchersCustomersAPI,
  TallyAPIVouchersProducts,
  getTallySalesOrderVoucher,
} from '@zonofi/sync-components';
import {
  getSelectedErpType,
  getSettingsPreference,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  getWorkspaces,
  useAppSelector,
  useErpFileUploadMutation,
  useGetSalesOrdersMutation,
  useListErpUploadsMutation,
} from '@zonofi/sync-store';

export const useCompanies = () => {
  const [companiesList, setCompaniesList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const config = useAppSelector(getSettingsPreference);
  const companyCode = useAppSelector(getWorkspace)?.code;
  const [Refreshing, setRefreshing] = useState(false);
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
    const initializeCompanies = async () => {
      if (!config?.port) return;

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

        console.log(
          'Raw API Response for getCompanies:',
          companiesResponse.data
        );
        console.log(
          'Raw API Response for getActiveCompanies:',
          activeCompaniesResponse
        );

        const parser = new DOMParser();
        const companiesXml = parser.parseFromString(
          companiesResponse.data,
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

        const fetchedCompanies = Array.from(companies).map(
          (company, index) => ({
            id: `${index + 1}`,
            name:
              company.querySelector('NAME')?.textContent || 'Unknown Company',
            status: 'Disconnected',
          })
        );

        const fetchedActiveCompanies = Array.from(activeCompanies).map(
          (company, index) => ({
            id: `${index + 1}`,
            name:
              company.querySelector('NAME')?.textContent || 'Unknown Company',
            guid: company.querySelector('GUID')?.textContent || 'Unknown GUID',
            status: 'Connected',
          })
        );

        const activeCompanyGUID =
          activeCompaniesXml.querySelector('COLLECTION > COMPANY > GUID')
            ?.textContent || '';

        console.log('Extracted Active Company GUID:', activeCompanyGUID);

        const activeCompanyNames = fetchedActiveCompanies.map(
          (company) => company.name
        );

        // @ts-ignore
        const pref = await window.electron?.getPreferences();

        // @ts-ignore
        await window.electron?.setPreferences({
          ...pref,
          settings: {
            ...pref?.settings,
            IS_TALLY_CONNECTED: true,
          },
        });

        if (!pref?.settings?.companyGuid) {
          console.log(
            'Saving company GUID for the first time:',
            activeCompanyGUID
          );
          // @ts-ignore
          await window.electron?.setPreferences({
            ...pref,
            settings: {
              ...pref?.settings,
              companyGuid: activeCompanyGUID,
            },
          });
        } else {
          console.log('Company GUID already set. Skipping save.');
        }

        const updatedCompanies = fetchedCompanies.map((company) => ({
          ...company,
          status: activeCompanyNames.includes(company.name)
            ? 'Connected'
            : 'Disconnected',
        }));

        setCompaniesList(updatedCompanies);
      } catch (error) {
        // @ts-ignore
        const pref = await window.electron?.getPreferences();
        // @ts-ignore
        await window.electron?.setPreferences({
          ...pref,
          settings: {
            ...pref?.settings,
            IS_TALLY_CONNECTED: false,
          },
        });
        console.error('Error fetching companies:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeCompanies();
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
        const pref = await window.electron?.getPreferences();

        // @ts-ignore
        await window.electron?.setPreferences({
          ...pref,
          settings: {
            ...pref?.settings,
            IS_TALLY_CONNECTED: true,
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
            IS_TALLY_CONNECTED: false,
          },
        });
        console.error('Error fetching companies:', error);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    }
  };

  const fetchData = () => {
    setRefreshing(true);
    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: 1,
        pageSize: 40,
        ...(erpSystemCode && { erpSystemCode }),
      },
    });
  };

  return {
    fetchCompaniesData,
    loading,
    isOnline,
    Refreshing,
    companiesList,
    showSyncConfirmation,
    setShowSyncConfirmation,
  };
};
