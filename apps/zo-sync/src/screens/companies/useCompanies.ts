import { useEffect, useState } from 'react';

import {
  tallyCompaniesRequestPayload,
  tallyActiveCompanyRequestPayload,
  TallyAPIProductsCustomers,
  TallyAPIVouchers,
  getTallySalesOrderVoucher,
} from '@zonofi/sync-components';
import { getTallySalesOrderInsert } from '@zonofi/sync-components';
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
  const companyCode = useAppSelector(getWorkspace)?.code;
  console.log('companyCodeusecompanies', companyCode);
  console.log('usecompaniesworkspace', workspace);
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

  const SyncOrder = async (): Promise<void> => {
    try {
      if (!config.isSalesOrder) {
        toast.warning(
          'Please select a sales order to export data on the settings!',
          { position: 'top-right' }
        );
        return;
      }
      console.log('Starting order synchronization...');

      if (!config?.port) return;

      setLoading(true);
      const hostname = config?.ipAddress
        ? `http://${config.ipAddress}:${config.port}`
        : `http://localhost:${config?.port}`;

      const salesOrderDate = config.salesOrderDate;
      const epochTime = new Date(salesOrderDate).getTime() / 1000;
      console.log('epouchDate', epochTime);
      const response: any = await salesOrderApi({
        params: {
          sellerWorkspaceId: SellerworkspaceId,
          timestamp: epochTime,
        },
      }).unwrap();

      const auditTimestamps = response.map(
        (order: any) => Number(order?.auditLogData?.auditLogTimestamp) || 0
      );

      const latestTimestamp = Math.max(...auditTimestamps);
      const latestDate =
      latestTimestamp > 0
      ? new Date(latestTimestamp).toISOString().replace('T', ' ').split('.')[0]
      : null;    

      console.log('Latest Audit Log Date:', latestDate);

      // @ts-ignore
      window.electron?.getPreferences()?.then((pref) => {
        // @ts-ignore
        window.electron.setPreferences({
          ...pref,
          settings: {
            ...pref?.settings,
            latestAuditLogDate: latestDate,
          },
        });
      });

      let updatedJson = [...response];

      for (const order of response) {
        if (order.state === 'Cancelled') {
          console.log(
            'Checking cancelled order fromDate:',
            order?.date,
            'toDate:',
            order?.date
          );

          const xmlRequestData = getTallySalesOrderVoucher(order?.date);
          // if (!xmlRequestData) continue;

          console.log('Fetching Tally Sales Order Voucher...');
          // @ts-ignore
          const tallyResponse = await window.electron.getTallySalesOrderVoucher(
            {
              hostname,
              xmlReqData: xmlRequestData,
            }
          );

          console.log('Tally Response:', tallyResponse);

          const referenceValues: string[] =
            tallyResponse
              ?.match(/<REFERENCE>(.*?)<\/REFERENCE>/g)
              ?.map((match) => match.replace(/<\/?REFERENCE>/g, '')) || [];

          console.log('Extracted References:', referenceValues);

          if (!referenceValues.includes(order.refOrderNumber)) {
            updatedJson = updatedJson.filter(
              (o) => o.refOrderNumber !== order.refOrderNumber
            );
          }
        }
      }

      console.log('Final Updated JSON:', updatedJson);

      const finalXmlRequest = getTallySalesOrderInsert(updatedJson);
      if (!finalXmlRequest) {
        console.error('Invalid XML request data');
        return;
      }

      console.log('Sending final XML request...', finalXmlRequest);
      // @ts-ignore
      const orderResponse = await window.electron.gettallySalesOrderInsert({
        hostname,
        xmlReqData: finalXmlRequest,
      });

      console.log('Tally Sales Order Insert Response:', orderResponse);
    } catch (error) {
      console.error('Error in SyncOrder:', error);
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
            companyCode: companyCode,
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
            companyCode: companyCode,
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
      // if (config?.isSalesOrder === true) {
      //   await SyncOrder();
      // }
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
