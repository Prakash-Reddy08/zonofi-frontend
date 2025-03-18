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
  useListErpUploadsMutation,
} from '@zonofi/sync-store';
import { useNavigate } from 'react-router-dom';
import { isNull } from 'lodash';
import { toast } from 'react-toastify';
import { updateActionToastData } from '@zonofi/seller-rtk-store';

export const useCompanies = () => {
  const [erpFileUploadAPI, reserpFileUploadAPI] = useErpFileUploadMutation();
  const [salesOrderApi, resSalesOrder] = useGetSalesOrdersMutation();
  const [companiesList, setCompaniesList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [orderLoading, setOrderLoading] = useState(false);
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
  const [listErpHistoryAPI] = useListErpUploadsMutation();
  const navigate = useNavigate();

  useEffect(() => {
    // @ts-ignore
    if (window.electron) {
      console.log('window.electron is available');
      console.log('electron called ', Math.random());
      // @ts-ignore
      window.electron.onSyncData(SyncData);
    } else {
      console.error('window.electron is not available!');
    }

    return () => {
      // @ts-ignore
      if (window.electron) {
        // @ts-ignore
        window.electron.removeSyncDataListener();
      }
    };
  }, []);

  useEffect(() => {
    // @ts-ignore
    if (window.electron) {
      console.log('window.electron is available for tally sales order');
      console.log('electron called ', Math.random());
      // @ts-ignore
      window.electron.removeSyncDataListenerTallySalesOrder();
      // @ts-ignore
      window.electron.onTallySalesOrderSync(SyncOrder);
    } else {
      console.error('window.electron is not available for tally sales order!');
    }

    return () => {
      // @ts-ignore
      if (window.electron) {
        // @ts-ignore
        window.electron.removeSyncDataListenerTallySalesOrder();
      }
    };
  }, []);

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

  const SyncOrder = async (isManual = false): Promise<void> => {
    setOrderLoading(true);
    try {
      if (!config.isSalesOrder) {
        toast.warning(
          'Please select a sales order to export data on the settings!',
          { position: 'top-right' }
        );
        return;
      }

      if (!config?.port) return;

      const hostname = config?.ipAddress
        ? `http://${config.ipAddress}:${config.port}`
        : `http://localhost:${config?.port}`;

      // Fetch preferences and derive `epochTime` before API call
      // @ts-ignore
      const pref = await window.electron?.getPreferences();

      const latestAuditLogDate = pref?.settings?.latestAuditLogDate;
      const salesOrderDate = pref?.settings?.salesOrderDate;
      const epochTime = latestAuditLogDate || salesOrderDate;

      const response: any = await salesOrderApi({
        params: {
          sellerWorkspaceId: SellerworkspaceId,
          timestamp: epochTime,
        },
      }).unwrap();

      if (response?.length) {
        const auditTimestamps = response.map(
          (order: any) => Number(order?.auditLogData?.auditLogTimestamp) || 0
        );
        const latestTimestamp = Math.max(...auditTimestamps);

        // @ts-ignore
        await window.electron?.setPreferences({
          ...pref,
          settings: {
            ...pref?.settings,
            latestAuditLogDate: latestTimestamp,
          },
        });
      }

      let updatedJson = [...response];

      for (const order of response) {
        if (order.state === 'Cancelled') {
          const xmlRequestData = getTallySalesOrderVoucher(order?.date);

          // @ts-ignore
          const tallyResponse = await window.electron.getTallySalesOrderVoucher(
            {
              hostname,
              xmlReqData: xmlRequestData,
            }
          );

          const referenceValues: string[] =
            tallyResponse
              ?.match(/<REFERENCE>(.*?)<\/REFERENCE>/g)
              ?.map((match) => match.replace(/<\/?REFERENCE>/g, '')) || [];

          if (!referenceValues.includes(order.refOrderNumber)) {
            updatedJson = updatedJson.filter(
              (o) => o.refOrderNumber !== order.refOrderNumber
            );
          }
        }
      }
      updatedJson = updatedJson.map((order) => ({
        ...order,
        syncType: isManual ? 'Manual' : 'Automatic',
      }));

      for (const order of updatedJson) {
        const xmlRequest = getTallySalesOrderInsert([order]);
        if (!xmlRequest) continue;

        try {
          // @ts-ignore
          const orderResponse = await window.electron.gettallySalesOrderInsert({
            hostname,
            xmlReqData: xmlRequest,
          });

          order.syncType = isManual ? 'Manual' : 'Automatic';

          const lineErrorMatch = orderResponse.match(
            /<LINEERROR>(.*?)<\/LINEERROR>/
          );

          if (lineErrorMatch) {
            const errorMessage = lineErrorMatch[1];

            const ledgerMatch = errorMessage.match(
              /Ledger\s*&apos;(.+?)&apos;\s*does not exist/i
            );
            const stockItemMatch = errorMessage.match(
              /Stock Item\s*&apos;(.+?)&apos;\s*does not exist/i
            );

            if (ledgerMatch) {
              const ledgerName = ledgerMatch[1];
              toast.warning(`Customer ${ledgerName} does not exist in Tally.`, {
                position: 'top-right',
              });
            }

            if (stockItemMatch) {
              const productName = stockItemMatch[1];
              toast.warning(`Product ${productName} does not exist in Tally.`, {
                position: 'top-right',
              });
            }

            order.status = 'Failed';
          } else {
            order.status = 'Successful';
          }
        } catch (error) {
          order.status = 'Failed';
        }
      }
      console.log('upadted json', updatedJson);
      // @ts-ignore
      if (updatedJson.length > 0) {
        // @ts-ignore
        await window.electron.saveSalesOrdersJson({
          syncType: 'Tally',
          orders: updatedJson,
        });
      }

      setOrderLoading(false);
    } catch (error) {
      setOrderLoading(false);
    }
  };

  const SyncData = async () => {
    console.log('📥 SyncData called');
    setIsSyncing(true);
    try {
      const { combinedXmlDataProductsCustomers, validDataMap } =
        await TallyAPIProductsCustomers({
          workspaceId,
          config,
        });

      if (
        !isNull(combinedXmlDataProductsCustomers) &&
        (config?.isProductMaster || config?.isCustomerMaster)
      ) {
        const blob1 = new Blob([combinedXmlDataProductsCustomers], {
          type: 'application/xml',
        });
        const formData1 = new FormData();
        formData1.append('files', blob1, 'tally.xml');
        // toast.info('Initiated uploading Products & Customers');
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
            if (validDataMap.product && validDataMap.customer) {
              toast.success('Successfully synced Products & Customers');
            } else if (validDataMap.product) {
              toast.success('Successfully synced Products');
            } else if (validDataMap.customer) {
              toast.success('Successfully synced Customers');
            }

            // @ts-ignore
            window.electron.setAlterId1({ workspaceId: workspaceId });
            // @ts-ignore
            window.electron.setAlterId2({ workspaceId: workspaceId });
            // @ts-ignore
            window.electron.setAlterId3({ workspaceId: workspaceId });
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
            // toast.success('Successfully synced Invoices');

            // @ts-ignore
            window.electron.setAlterId1({ workspaceId: workspaceId });
            // @ts-ignore
            window.electron.setAlterId2({ workspaceId: workspaceId });
            // @ts-ignore
            window.electron.setAlterId3({ workspaceId: workspaceId });
          });
      };

      const combinedXmlDataVouchers = await TallyAPIVouchers({
        workspaceId,
        config,
        uploadVoucherDataCallback,
      });
    } catch (error) {
      console.error('Error in API calls or combining XML data: ', error);
    } finally {
      if (erpSystemCode === 'TALLY' && config.syncType === 'Manual Sync') {
        navigate('/home?screen=syncHistory');
        fetchData();
      }
      setIsSyncing(false);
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
    SyncData,
    SyncOrder,
    fetchCompaniesData,
    loading,
    orderLoading,
    isOnline,
    Syncing,
    Refreshing,
    companiesList,
  };
};
