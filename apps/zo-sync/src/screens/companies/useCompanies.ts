import { useEffect, useState } from 'react';

import {
  tallyCompaniesRequestPayload,
  tallyActiveCompanyRequestPayload,
  getTallyVoucherRequestPayload,
  getTallyStockitemRequestPayload,
  getTallyCustomerRequestPayload,
  getCustomVoucherDataPayload,
  getCustomerDataPayload,
  getCustomStockItemPayload,
  tallyInvoicesRequestPayload,
  tallyCustomersGroupRequestPayload,
} from '@zonofi/sync-components';
import {
  getSelectedErpType,
  getSettingsPreference,
  getUserData,
  getWorkspaceId,
  getWorkspaces,
  useAppSelector,
  useErpFileUploadMutation,
} from '@zonofi/sync-store';
import { useNavigate } from 'react-router-dom';

export const useCompanies = () => {
  const [erpFileUploadAPI, reserpFileUploadAPI] = useErpFileUploadMutation();
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [isSelectAll, setIsSelectAll] = useState(false);
  const [companiesList, setCompaniesList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const userData = useAppSelector(getUserData);
  const SellerworkspaceId = userData.workspaceId;
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const workspace = useAppSelector(getWorkspaces);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const config = useAppSelector(getSettingsPreference);
  const companyCode = workspace[0]?.code;
  const [Syncing, setIsSyncing] = useState(false);
  const [Refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();
  console.log('freq', config);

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
      setLoading(true);
      const hostname = config?.ipAddress
        ? `http://${config.ipAddress}:${config.port}`
        : `http://localhost:${config?.port}`;

      Promise.all([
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
      ])
        .then(([companiesResponse, activeCompaniesResponse]) => {
          console.log(
            'Raw API Response for getCompanies:',
            companiesResponse.data
          );
          console.log(
            'Preferences FilePath:',
            companiesResponse?.preferencesFilePath
          );
          console.log(
            'Raw API Response for getActiveCompanies:',
            activeCompaniesResponse
          );
          console.log(
            'Raw API Response for getActiveCompanies:',
            tallyCompaniesRequestPayload
          );
          console.log(
            'Raw API Response for getActiveCompanies:',
            tallyActiveCompanyRequestPayload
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

          const companies = companiesXml.querySelectorAll(
            'COLLECTION > COMPANY'
          );
          const activeCompanies = activeCompaniesXml.querySelectorAll(
            'COLLECTION > COMPANY'
          );

          const fetchedCompanies = Array.from(companies).map(
            (company, index) => {
              const nameElement = company.querySelector('NAME');
              return {
                id: `${index + 1}`,
                name: nameElement?.textContent || 'Unknown Company',
                status: 'Disconnected',
              };
            }
          );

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

          setCompaniesList(updatedCompanies);
          setLoading(false);
        })
        .catch((error) => {
          console.error('Error fetching companies:', error);
          setLoading(false);
        });
    }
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

        console.log(
          'Raw API Response for getCompanies:',
          companiesResponse?.data
        );
        console.log(
          'Preferences FilePath:',
          companiesResponse?.preferencesFilePath
        );
        console.log(
          'Raw API Response for getActiveCompanies:',
          activeCompaniesResponse
        );
        console.log(
          'Raw API Response for getActiveCompanies:',
          tallyCompaniesRequestPayload
        );
        console.log(
          'Raw API Response for getActiveCompanies:',
          tallyActiveCompanyRequestPayload
        );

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

        setCompaniesList(updatedCompanies);
        setRefreshing(false);
      } catch (error) {
        console.error('Error fetching companies:', error);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    }
  };

  const handleSelectAll = () => {
    if (isSelectAll) {
      setSelectedCompanies([]);
    } else {
      setSelectedCompanies(companiesList.map((company) => company.id));
    }
    setIsSelectAll(!isSelectAll);
  };

  const getTallyFinancialYearRange = () => {
    const today = new Date(),
      currentYear = today.getFullYear();

    const parseDate = (dateStr) => {
      const [day, month, year] = dateStr.split('-').map(Number);
      return new Date(year, month - 1, day);
    };

    const startDate = config.startDate
      ? parseDate(config.startDate)
      : today.getMonth() < 3
      ? new Date(currentYear - 1, 3, 1)
      : new Date(currentYear, 3, 1);

    const formatDate = (d) =>
      `${String(d.getDate()).padStart(2, '0')}-${String(
        d.getMonth() + 1
      ).padStart(2, '0')}-${d.getFullYear()}`;

    return { fromDate: formatDate(startDate), toDate: formatDate(today) };
  };

  const SyncData = async () => {
    setIsSyncing(true);
    try {
      const { fromDate, toDate } = getTallyFinancialYearRange();
      // @ts-ignore
      const preferences = await window.electron.getPreferences();
      console.log('preferences: ', preferences);
      const PRODUCT_CUSTOMER_ALTERID =
        preferences?.PRODUCT_CUSTOMER_ALTERID?.[workspaceId];
      const VOUCHERS_ALTERID = preferences?.VOUCHERS_ALTERID?.[workspaceId];
      console.log('PRODUCT_CUSTOMER_ALTERID: ', PRODUCT_CUSTOMER_ALTERID);
      console.log('VOUCHERS_ALTERID: ', VOUCHERS_ALTERID);

      if (config?.port) {
        const hostname = config?.ipAddress
          ? `http://${config.ipAddress}:${config.port}`
          : `http://localhost:${config.port}`;

        let responses;

        if (
          PRODUCT_CUSTOMER_ALTERID &&
          PRODUCT_CUSTOMER_ALTERID !== undefined &&
          VOUCHERS_ALTERID &&
          VOUCHERS_ALTERID !== undefined
        ) {
          console.log('request payload: ', tallyInvoicesRequestPayload);
          console.log('request payload: ', tallyCustomersGroupRequestPayload);
          console.log(
            'request payload: ',
            getTallyVoucherRequestPayload(VOUCHERS_ALTERID)
          );
          console.log(
            'request payload: ',
            getTallyCustomerRequestPayload(PRODUCT_CUSTOMER_ALTERID)
          );
          console.log(
            'request payload: ',
            getTallyStockitemRequestPayload(PRODUCT_CUSTOMER_ALTERID)
          );
          responses = await Promise.all([
            // @ts-ignore
            window.electron.getInvoices({
              hostname,
              xmlReqData: tallyInvoicesRequestPayload,
            }),
            // @ts-ignore
            window.electron.getCustomerGroups({
              hostname,
              xmlReqData: tallyCustomersGroupRequestPayload,
            }),
            // @ts-ignore
            window.electron.getVouchers({
              hostname,
              xmlReqData: getTallyVoucherRequestPayload(VOUCHERS_ALTERID),
              workspaceId,
            }),
            // @ts-ignore
            window.electron.getCustomers({
              hostname,
              xmlReqData: getTallyCustomerRequestPayload(
                PRODUCT_CUSTOMER_ALTERID
              ),
              workspaceId,
            }),
            // @ts-ignore
            window.electron.getStockItems({
              hostname,
              xmlReqData: getTallyStockitemRequestPayload(
                PRODUCT_CUSTOMER_ALTERID
              ),
              workspaceId,
            }),
          ]);
        } else {
          console.log('request payload: ', tallyInvoicesRequestPayload);
          console.log('request payload: ', tallyCustomersGroupRequestPayload);
          console.log(
            'request payload: ',
            getCustomVoucherDataPayload(fromDate, toDate)
          );
          console.log(
            'request payload: ',
            getCustomerDataPayload(fromDate, toDate)
          );
          console.log(
            'request payload: ',
            getCustomStockItemPayload(fromDate, toDate)
          );
          responses = await Promise.all([
            // @ts-ignore
            window.electron.getInvoices({
              hostname,
              xmlReqData: tallyInvoicesRequestPayload,
            }),
            // @ts-ignore
            window.electron.getCustomerGroups({
              hostname,
              xmlReqData: tallyCustomersGroupRequestPayload,
            }),
            // @ts-ignore
            window.electron.getVouchers({
              hostname,
              xmlReqData: getCustomVoucherDataPayload(fromDate, toDate),
              workspaceId,
            }),
            // @ts-ignore
            window.electron.getCustomers({
              hostname,
              xmlReqData: getCustomerDataPayload(fromDate, toDate),
              workspaceId,
            }),
            // @ts-ignore
            window.electron.getStockItems({
              hostname,
              xmlReqData: getCustomStockItemPayload(fromDate, toDate),
              workspaceId,
            }),
          ]);
        }

        console.log('Responses from API calls:', responses);

        // const hasValidData = responses.some((response) => {
        //   const collectionContent = response
        //     .match(/<COLLECTION[^>]*>(.*?)<\/COLLECTION>/s)?.[1]
        //     .trim();
        //   return collectionContent && collectionContent.length > 0;
        // });

        // if (!hasValidData) {
        //   console.log('All <COLLECTION> tags are empty. Skipping API call.');
        //   return;
        // }

        let combinedXmlData = `<ENVELOPE><BODY>`;

        responses.forEach((response, index) => {
          if (response) {
            const dataContent = response
              .match(/<DATA[^>]*>(.*?)<\/DATA>/s)?.[1]
              .trim();
            if (dataContent && dataContent.length > 0) {
              combinedXmlData += `<DATA_${index + 1}>${dataContent}</DATA_${
                index + 1
              }>`;
            }
          }
        });

        combinedXmlData += `</BODY></ENVELOPE>`;

        const blob = new Blob([combinedXmlData], { type: 'application/xml' });
        const formData = new FormData();
        formData.append('files', blob, 'tally.xml');
        await erpFileUploadAPI({
          params: {
            syncType: 'Automatic',
            erpSystemCode,
            companyCode,
          },
          workspaceId: SellerworkspaceId,
          body: formData,
        })
          ?.unwrap()
          ?.then((res) => {
            // @ts-ignore
            window.electron.setAlterId1({ workspaceId: workspaceId });
            // @ts-ignore
            window.electron.setAlterId2({ workspaceId: workspaceId });
          });
      }
    } catch (error) {
      console.error('Error in API calls or combining XML data: ', error);
    } finally {
      if (erpSystemCode === 'TALLY') {
        navigate('/home?screen=syncHistory');
      }
      setIsSyncing(false);
    }
  };

  return {
    SyncData,
    fetchCompaniesData,
    loading,
    isOnline,
    Syncing,
    Refreshing,
    companiesList,
  };
};
