import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { isEmpty } from 'lodash';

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
import {
  Company,
  processCompanies,
  parseTallyCompanies,
} from './helpers/companyManager';

export const useCompanies = () => {
  const [companiesList, setCompaniesList] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const config = useAppSelector(getSettingsPreference);
  const [Refreshing, setRefreshing] = useState(false);
  const [companyInfo, setCompanyInfo] = useState(false);
  const [previousGuid, setPreviousGuid] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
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
    (async () => {
      // @ts-ignore
      const latestPref = await window.electron?.getPreferences();
      if (latestPref?.settings?.port) {
        fetchCompaniesData();
      }
    })();
  }, []);

  const onRefresh = async () => {
    // @ts-ignore
    const latestPref = await window.electron?.getPreferences();
    const config = latestPref?.settings;
    setRefreshing(true);

    if (isEmpty(config?.ipAddress)) {
      toast.error('Please enter the IP address in settings.', {
        position: 'top-right',
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
      setRefreshing(false);
      return;
    }
    await fetchCompaniesData();
  };

  const fetchCompaniesData = async () => {
    // @ts-ignore
    const latestPref = await window.electron?.getPreferences();
    const config = latestPref?.settings;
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

        console.log('companiesResponse', companiesResponse);
        console.log('activeCompaniesResponse', activeCompaniesResponse);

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

        const fetchedCompanies = parseTallyCompanies(companies);
        const fetchedActiveCompanies = parseTallyCompanies(
          activeCompanies,
          true
        );

        const activeCompanyNames = fetchedActiveCompanies.map(
          (company) => company.name
        );

        // @ts-ignore
        const pref = await window.electron?.getPreferences();
        const previousCompanyName = pref?.settings?.companyNamePrev || '';
        const activeCompanyGUID =
          activeCompaniesXml.querySelector('COLLECTION > COMPANY > GUID')
            ?.textContent || '';

        const activeCompanyName =
          activeCompaniesXml.querySelector('COLLECTION > COMPANY > NAME')
            ?.textContent || '';

        // Get existing companies from preferences
        const existingCompanies = Array.isArray(pref?.settings?.companies)
          ? (pref?.settings?.companies as Company[])
          : [];

        const finalCompaniesList = await processCompanies(
          fetchedCompanies,
          fetchedActiveCompanies,
          existingCompanies,
          previousCompanyName,
          activeCompanyName,
          activeCompanyGUID,
          pref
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

        const disconnectedCompanies =
          pref?.settings?.disconnectedCompanies ?? [];
        const closedCompanies = pref?.settings?.closedCompanies || [];
        const closedCompaniesSet = new Set(
          closedCompanies.map(
            (closed: { guid: string; name: string }) =>
              `${closed.name}-${closed.guid}`
          )
        );
        // Filter out closed companies from disconnected companies list
        const filteredDisconnectedCompanies = disconnectedCompanies.filter(
          (company: Company) =>
            !closedCompaniesSet.has(`${company.name}-${company.guid}`)
        );
        setCompaniesList(filteredDisconnectedCompanies);
        setSelectedCompany(null);

        setLoading(false);
        console.error('Error fetching companies:', error);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    }
  };

  const closeCompany = async (companyGuid: string, companyName: string) => {
    try {
      // @ts-ignore
      const pref = await window.electron?.getPreferences();
      const closedCompanies = pref?.settings?.closedCompanies || [];

      // Check if company is already closed
      const companyIdentifier = `${companyName}-${companyGuid}`;
      const isAlreadyClosed = closedCompanies.some(
        (closed: { guid: string; name: string }) =>
          closed.guid === companyGuid && closed.name === companyName
      );

      if (!isAlreadyClosed) {
        // Add to closed companies list
        const updatedClosedCompanies = [
          ...closedCompanies,
          { guid: companyGuid, name: companyName },
        ];

        // Update preferences
        // @ts-ignore
        await window.electron?.setPreferences({
          ...pref,
          settings: {
            ...pref?.settings,
            closedCompanies: updatedClosedCompanies,
          },
        });

        dispatch(
          updatePreferences({
            ...pref?.settings,
            closedCompanies: updatedClosedCompanies,
          })
        );

        // Remove from current companies list
        setCompaniesList((prevList) =>
          prevList.filter(
            (company) =>
              !(company.guid === companyGuid && company.name === companyName)
          )
        );
      }
    } catch (error) {
      console.error('Error closing company:', error);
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
    onRefresh,
    closeCompany,
  };
};
