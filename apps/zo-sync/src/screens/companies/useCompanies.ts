import { useEffect, useState } from 'react';

import {
  tallyCompaniesRequestPayload,
  tallyActiveCompanyRequestPayload,
  TallyAPIProductsCustomers,
  TallyAPIVouchers,
} from '@zonofi/sync-components';
import { getTallySalesOrderInsert } from '@zonofi/sync-components';
import {
  getSelectedErpType,
  getSettingsPreference,
  getUserData,
  getWorkspaceId,
  getWorkspaces,
  useAppSelector,
  useErpFileUploadMutation,
  useGetSalesOrdersMutation,
} from '@zonofi/sync-store';
import { useNavigate } from 'react-router-dom';
import { isNull } from 'lodash';
import { toast } from 'react-toastify';

export const useCompanies = () => {
  const [erpFileUploadAPI, reserpFileUploadAPI] = useErpFileUploadMutation();
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [salesOrderApi, resSalesOrder] = useGetSalesOrdersMutation();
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

  // const SyncOrder = async () => {
  //   try {
  //     const response: any = await salesOrderApi({
  //       params: {
  //         sellerWorkspaceId: SellerworkspaceId,
  //         timestamp: config.salesOrderDate,
  //       },
  //     }).unwrap();

  //     if (!response) {
  //       console.error('API call failed or returned empty response');
  //       return;
  //     }

  //     // Call Electron main process to save the Excel file
  //     // @ts-ignore
  //     const { success, filePath } = await window.electron.invoke(
  //       'save-sales-orders-excel',
  //       response
  //     );

  //     if (success) {
  //       console.log(`Excel file saved at: ${filePath}`);
  //     } else {
  //       console.error('Failed to save Excel file');
  //     }

  //     const hostname = config?.ipAddress
  //       ? `http://${config.ipAddress}:${config.port}`
  //       : `http://localhost:${config?.port}`;

  //     const xmlRequestData = getTallySalesOrderInsert(response);

  //     if (typeof xmlRequestData !== 'string') {
  //       console.error('XML Request Data is not a string');
  //       return;
  //     }

  //     // @ts-ignore
  //     const orderResponse = await window.electron.gettallySalesOrderInsert({
  //       hostname: hostname,
  //       xmlReqData: xmlRequestData,
  //     });

  //     console.log('tallySalesOrderInsert', xmlRequestData);
  //     console.log('orderResponse', orderResponse);
  //   } catch (error) {
  //     console.error('Error in SyncOrder', error);
  //   }
  // };

  const SyncOrder = async () => {
    try {
      const response = [
        {
          OrderID: 101,
          Customer: 'John Doe',
          Amount: 5000,
          Status: 'Completed',
        },
        {
          OrderID: 102,
          Customer: 'Jane Smith',
          Amount: 7500,
          Status: 'Pending',
        },
        {
          OrderID: 103,
          Customer: 'Alice Johnson',
          Amount: 4200,
          Status: 'Shipped',
        },
      ];
      
      // @ts-ignore
      const { success, filePath } = await window.electron.saveSalesOrdersExcel(
        response
      );

      if (success) {
        console.log(`Excel file saved at: ${filePath}`);
      } else {
        console.error('Failed to save Excel file');
      }

      const hostname = config?.ipAddress
        ? `http://${config.ipAddress}:${config.port}`
        : `http://localhost:${config?.port}`;

      const xmlRequestData = 'kjnxjs';

      if (typeof xmlRequestData !== 'string') {
        console.error('XML Request Data is not a string');
        return;
      }

      // @ts-ignore
      const orderResponse = await window.electron.gettallySalesOrderInsert({
        hostname: hostname,
        xmlReqData: xmlRequestData,
      });
      console.log('tallySalesOrderInsert', xmlRequestData);
      console.log(' XML Data Sent:', xmlRequestData);
      console.log(' Order Response:', orderResponse);
    } catch (error) {
      console.error(' Error in SyncOrder:', error);
    }
  };

  const SyncData = async () => {
    setIsSyncing(true);
    try {
      const combinedXmlDataProductsCustomers = await TallyAPIProductsCustomers({
        workspaceId,
        config,
      });

      if (!isNull(combinedXmlDataProductsCustomers)) {
        const blob1 = new Blob([combinedXmlDataProductsCustomers], {
          type: 'application/xml',
        });
        const formData1 = new FormData();
        formData1.append('files', blob1, 'tally.xml');
        toast.info('Initiated uploading Products & Customers');
        await erpFileUploadAPI({
          params: {
            syncType: 'Automatic',
            erpSystemCode,
            companyCode,
          },
          workspaceId: SellerworkspaceId,
          body: formData1,
        })
          ?.unwrap()
          ?.then((res) => {
            console.log('product-customer upload file response: ', res);

            toast.success('Successfully synced Products & Customers');

            // @ts-ignore
            window.electron.setAlterId1({ workspaceId: workspaceId });
            // @ts-ignore
            window.electron.setAlterId2({ workspaceId: workspaceId });
          });
      }

      const uploadVoucherDataCallback = async (data) => {
        const blob2 = new Blob([data], {
          type: 'application/xml',
        });
        const formData2 = new FormData();
        formData2.append('files', blob2, 'tally.xml');
        toast.info('Initiated uploading Invoices');
        await erpFileUploadAPI({
          params: {
            syncType: 'Automatic',
            erpSystemCode,
            companyCode,
          },
          workspaceId: SellerworkspaceId,
          body: formData2,
        })
          ?.unwrap()
          ?.then((res) => {
            console.log('voucher upload file response: ', res);
            toast.success('Successfully synced Invoices');

            // @ts-ignore
            window.electron.setAlterId1({ workspaceId: workspaceId });
            // @ts-ignore
            window.electron.setAlterId2({ workspaceId: workspaceId });
          });
      };

      const combinedXmlDataVouchers = await TallyAPIVouchers({
        workspaceId,
        config,
        uploadVoucherDataCallback,
      });

      if (!isNull(combinedXmlDataVouchers)) {
        uploadVoucherDataCallback(combinedXmlDataVouchers);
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
    SyncOrder,
    fetchCompaniesData,
    loading,
    isOnline,
    Syncing,
    Refreshing,
    companiesList,
  };
};
