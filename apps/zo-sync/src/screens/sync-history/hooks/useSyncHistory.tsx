import {
  getSelectedErpType,
  ListErpUploadsStatus,
  getWorkspaceId,
  useAppSelector,
  useListErpUploadsMutation,
  getSettingsPreference,
  getWorkspace,
  useErpFileUploadMutation,
  getUserData,
  useGetSalesOrdersMutation,
  useGetErpColumnMappingMutation,
} from '@zonofi/sync-store';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import moment from 'moment';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const useSyncHistory = () => {
  const currentDate = moment();

  const addDays = (date: moment.Moment) => {
    return date.clone().add(1, 'day');
  };

  const defaultInitialDates = {
    startDate: moment().subtract(7, 'days'),
    endDate: addDays(currentDate),
  };

  const formattedDatesForAPI = {
    startDate: defaultInitialDates.startDate.toISOString(true),
    endDate: defaultInitialDates.endDate.toISOString(true),
  };

  const [state, setState] = useState([
    {
      startDate: defaultInitialDates.startDate.toDate(),
      endDate: defaultInitialDates.endDate.toDate(),
      key: 'selection',
    },
  ]);

  const ErpSystemCode = useAppSelector(getSelectedErpType);
  const [erpColumnMapping] = useGetErpColumnMappingMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [salesOrderApi, resSalesOrder] = useGetSalesOrdersMutation();
  const userData = useAppSelector(getUserData);
  const SellerworkspaceId = userData.workspaceId;
  const config = useAppSelector(getSettingsPreference);
  const [status, setStatus] = useState('');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const selectedErpType = useAppSelector(getSelectedErpType);
  const companyCode = useAppSelector(getWorkspace)?.code;
  const [isLoading, setIsLoading] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);
  const [erpFileUploadAPI, erpFileUploadAPIResponse] =
    useErpFileUploadMutation();
  const [refreshing, setRefreshing] = useState(false);
  const [isCustomerMapped, setIsCustomerMapped] = useState(false);
  const [isProductMapped, setIsProductMapped] = useState(false);
  const [isLedgerMapped, setIsLedgerMapped] = useState(false);
  const [isInvoiceMapped, setIsInvoiceMapped] = useState(false);
  const [isPriceListMapped, setIsPriceListMapped] = useState(false);
  const [isAllMapped, setIsAllMapped] = useState(false);
  const [listErpHistoryAPI, listErpHistoryAPIResponse] =
    useListErpUploadsMutation();
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<{
    startDate: string;
    endDate: string;
  } | null>(null);

  useEffect(() => {
    appliedFilter();
  }, []);

  const isPageLoading = useMemo(() => {
    return listErpHistoryAPIResponse?.isLoading;
  }, [listErpHistoryAPIResponse]);

  const erpSystemCode = useAppSelector(getSelectedErpType);

  const getStatusTag = (status: ListErpUploadsStatus) => {
    switch (status) {
      case ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND:
      case ListErpUploadsStatus.COLUMN_MAPPING_FOUND:
      case ListErpUploadsStatus.CONFIRMED:
      case ListErpUploadsStatus.PROCESSING:
      case ListErpUploadsStatus.READY_TO_PROCESS:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PROCESSING
          </span>
        );
      case ListErpUploadsStatus.PREPARING:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              color: '#5100C6',
              fontSize: 10,
            }}
          >
            PROCESSING
          </span>
        );

      case ListErpUploadsStatus.COMPLETED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              color: '#4F9E52',
              fontSize: 10,
            }}
          >
            COMPLETED
          </span>
        );
      case ListErpUploadsStatus.NO_DATA_FOUND:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#c936311a',
              borderRadius: 4,
              color: '#c93631',
              fontSize: 10,
            }}
          >
            NO_DATA_FOUND
          </span>
        );
      case ListErpUploadsStatus.FAILED:
        return (
          <span
            style={{
              padding: '4px 7px',
              backgroundColor: '#c936311a',
              borderRadius: 4,
              color: '#c93631',
              fontSize: 10,
            }}
          >
            FAILED
          </span>
        );
      default:
        return <>-</>;
    }
  };

  // useEffect(() => {
  //   // @ts-ignore
  //   if (window.electron) {
  //     console.log('window.electron is available for custom sales order');
  //     console.log('electron called ', Math.random());

  //     // @ts-ignore
  //     window.electron.removeSyncDataListenerCustomSalesOrder();

  //     // @ts-ignore
  //     window.electron.onCustomSalesOrderSync(SyncOrderCustom);
  //   } else {
  //     console.error('window.electron is not available for custom sales order!');
  //   }

  //   return () => {
  //     // @ts-ignore
  //     if (window.electron) {
  //       // @ts-ignore
  //       window.electron.removeSyncDataListenerCustomSalesOrder();
  //     }
  //   };
  // }, []);

  const columns = {
    headerLabels: [
      'Date',
      'File Name',
      // 'No. of records',
      // 'Processed',
      // 'Not Processed',
      // 'Failed',
      'Products',
      'Customers',
      'Ledgers',
      'Invoices',
      'PriceList',
      'Failed',
      'Not Processed',
      'Status',
    ],
  };

  const handleIconClick = () => {
    setIsCalendarOpen((prev) => !prev);
  };

  const handleClear = () => {
    setAppliedFilters(null);

    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: 1,
        pageSize: 40,
        ...(erpSystemCode && { erpSystemCode }),
      },
    });
    setState([
      {
        startDate: new Date(),
        endDate: new Date(),
        key: 'selection',
      },
    ]);

    setIsCalendarOpen(false);
  };

  const appliedFilter = () => {
    const { startDate, endDate } = state[0];

    const formattedStartDate = new Date(startDate).toLocaleDateString('en-CA');
    const formattedEndDate = new Date(endDate).toLocaleDateString('en-CA');

    setAppliedFilters({
      startDate: formattedStartDate,
      endDate: formattedEndDate,
    });

    console.log('Formatted Dates: ', formattedStartDate, formattedEndDate);

    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: 1,
        pageSize: 40,
        ...(erpSystemCode && { erpSystemCode }),
      },
      body: {
        date: {
          createdAt: {
            startDate: formattedStartDate,
            endDate: formattedEndDate,
          },
        },
      },
    });
    setIsCalendarOpen(false);
  };

  const tableData = useMemo(() => {
    if (listErpHistoryAPIResponse?.isSuccess) {
      const sortedData = listErpHistoryAPIResponse?.data?.records
        ?.filter((item) => item?.sync_type === 'Automatic')
        ?.sort((a, b) => moment(b?.createdAt).diff(moment(a?.createdAt)));

      return sortedData?.map((item, index) => {
        const customerStats = item?.entityTypeStats?.CUSTOMER_MASTER;
        const productStats = item?.entityTypeStats?.PRODUCT_MASTER;
        const ledgerStats = item?.entityTypeStats?.LEDGER_DETAILS;
        const invoiceStats = item?.entityTypeStats?.INVOICE_INBOUND;
        const priceListStats = item?.entityTypeStats?.PRICE_LIST;
        const failed = item?.failedRecords ?? '-';
        const isNew = index === 0;

        return {
          date: moment(item?.createdAt).format('DD/MM/YYYY,  hh:mm a'),
          fileName: (
            <span>
              {item?.fileName}
              {isNew && (
                <span
                  style={{
                    padding: '2px 6px',
                    backgroundColor: '#FF00001A',
                    borderRadius: 4,
                    color: '#FF0000',
                    fontSize: 10,
                    marginLeft: '20px',
                  }}
                >
                  NEW
                </span>
              )}
            </span>
          ),
          products: productStats
            ? `${productStats.processedRecords}/${productStats.totalRecords}`
            : '-',
          customers: customerStats
            ? `${customerStats.processedRecords}/${customerStats.totalRecords}`
            : '-',
          ledgers: ledgerStats
            ? `${ledgerStats.processedRecords}/${ledgerStats.totalRecords}`
            : '-',
          invoices: invoiceStats
            ? `${invoiceStats.processedRecords}/${invoiceStats.totalRecords}`
            : '-',
          priceList: priceListStats
            ? `${priceListStats.processedRecords}/${priceListStats.totalRecords}`
            : '-',
          failed,
          notProcessed:
            item?.notProcessedRecords && item?.totalRecords
              ? `${item.notProcessedRecords}/${item.totalRecords}`
              : '-',
          status: item?.status ? getStatusTag(item?.status) : '-',
        };
      });
    }
    return [];
  }, [listErpHistoryAPIResponse]);

  useEffect(() => {
    listErpHistoryAPI({
      workspaceId,
      params: {
        pageNo: 1,
        pageSize: 40,
        ...(erpSystemCode && { erpSystemCode }),
      },
      body: {
        date: {
          createdAt: {
            startDate: formattedDatesForAPI?.startDate?.toString(),
            endDate: formattedDatesForAPI?.endDate?.toString(),
          },
        },
      },
    });
  }, [workspaceId]);

  useEffect(() => {
    if (listErpHistoryAPIResponse?.isSuccess) {
      console.log(listErpHistoryAPIResponse?.data);
    } else if (listErpHistoryAPIResponse?.isError) {
      console.log(listErpHistoryAPIResponse?.error);
    }
    setRefreshing(false);
  }, [listErpHistoryAPIResponse]);

  const fetchData = () => {
    setAppliedFilters(null);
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

  const handleSelect = (ranges: any) => {
    console.log('Raw Selected Dates:', ranges.selection);
    setState([
      {
        startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
        endDate: moment(ranges.selection.endDate).utc().endOf('day').toDate(),
        key: 'selection',
      },
    ]);
  };

  // useEffect(() => {
  //   // @ts-ignore
  //   if (window.electron) {
  //     console.log('window.electron is available');
  //     console.log('electron called ', Math.random());
  //     // @ts-ignore
  //     window.electron.removeSyncDataListenerSyncNow();
  //     // @ts-ignore
  //     window.electron.onSyncNow(syncNow);
  //   } else {
  //     console.error('window.electron is not available!');
  //   }

  //   return () => {
  //     // @ts-ignore
  //     if (window.electron) {
  //       // @ts-ignore
  //       window.electron.removeSyncDataListenerSyncNow();
  //     }
  //   };
  // }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target as Node)
      ) {
        handleIconClick();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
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

  function base64ToBlob(base64, mimeType = 'application/octet-stream') {
    const binaryString = atob(base64); // Decode Base64 string
    const byteArray = new Uint8Array(binaryString.length);

    for (let i = 0; i < binaryString.length; i++) {
      byteArray[i] = binaryString.charCodeAt(i);
    }

    return new Blob([byteArray], { type: mimeType });
  }

  const SyncOrderCustom = async (isManual = false): Promise<void> => {
    try {
      if (!config.isSalesOrder) {
        toast.warning(
          'Please select a sales order to export data on the settings!',
          { position: 'top-right' }
        );
        return;
      }
      // @ts-ignore
      const configPref = await window.electron?.getPreferences();

      console.log('Starting order synchronization...');
      const latestAuditLogDate = configPref?.settings?.latestAuditLogDate;
      const salesOrderDate = configPref?.settings?.salesOrderDate;
      const epochTime = latestAuditLogDate || salesOrderDate;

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
      console.log('Latest Audit Log Date:', latestTimestamp);

      // @ts-ignore
      window.electron?.getPreferences()?.then((pref) => {
        // @ts-ignore
        window.electron.setPreferences({
          ...pref,
          settings: {
            ...pref?.settings,
            latestAuditLogDate: latestTimestamp,
          },
        });
      });

      console.log('Sales order data received:', response);

      if (
        Array.isArray(response) &&
        response.length &&
        selectedErpType === 'CUSTOM'
      ) {
        const formattedData = response.flatMap(
          (order: any) =>
            order.lines?.map((line: any) => ({
              OrderNumber: order?.refOrderNumber || '',
              poNumber: order?.poNumber || '',
              OrderDate: order?.date || '',
              Status: order?.state || '',
              SKUCode: line?.sku || '',
              OrderSavings: line?.discount || '',
              GSTAmount: line?.proratedLineTax || '',
              ProductTitle: line?.name || '',
              Price: line?.listPrice || '',
              OrderedQTY: line?.quantity || '',
              OrderedAMT: line?.proratedLinePriceWithTax || '',
              cfaName: order?.cfaCode || '',
              CustomerName: order?.customerFirmName || '',
              customerCode: order?.customerCode || '',
              SKUcount: '1',
              NetOrderValue: order?.subTotalWithTax || '',
            })) || []
        );

        console.log('Formatted Data for Excel:', formattedData);

        // @ts-ignore
        const { success, filePath } = await window.electron.saveSalesOrdersCSV(
          formattedData
        );

        const updatedResponse = response.map((order: any) => ({
          ...order,
          syncType: isManual ? 'Manual' : 'Automatic',
          ...(isManual && { status: 'Successful' }),
        }));

        // @ts-ignore
        await window.electron.saveSalesOrdersJson({
          syncType: 'Custom',
          orders: updatedResponse,
        });

        if (success) {
          toast.success(`Excel file successfully saved at: ${filePath}`);
        } else {
          toast.error('Failed to save Excel file');
          return;
        }
      } else {
        toast.error('No valid orders found in the response.');
      }
    } catch (error) {
      console.error('Error in SyncOrderCustom:', error);
    }
  };

  const handleCheckConfiguration = async (): Promise<string[]> => {
    setIsLoading(true);
    const masters = [
      'CUSTOMER_MASTER',
      'PRODUCT_MASTER',
      'LEDGER_DETAILS',
      'INVOICE_INBOUND',
      'PRICE_LIST',
    ];

    try {
      const responses = await Promise.all(
        masters.map((master) =>
          erpColumnMapping({
            params: {
              master,
              workspaceId,
            },
          }).unwrap()
        )
      );

      const notMappedMasters: string[] = [];

      responses.forEach((response, index) => {
        const master = masters[index];
        const isMapped = response?.isMapped === true;

        if (!isMapped) {
          notMappedMasters.push(master);
        }

        switch (master) {
          case 'CUSTOMER_MASTER':
            setIsCustomerMapped(isMapped);
            break;
          case 'PRODUCT_MASTER':
            setIsProductMapped(isMapped);
            break;
          case 'LEDGER_DETAILS':
            setIsLedgerMapped(isMapped);
            break;
          case 'INVOICE_INBOUND':
            setIsInvoiceMapped(isMapped);
            break;
          case 'PRICE_LIST':
            setIsPriceListMapped(isMapped);
            break;
          default:
            break;
        }
      });

      const allMapped = responses.every(
        (response) => response?.isMapped === true
      );
      setIsAllMapped(allMapped);
      setIsLoading(false);

      console.log('Masters not mapped:', notMappedMasters);
      return notMappedMasters;
    } catch (error) {
      console.error('Error fetching column mappings:', error);
      setIsLoading(false);
      return [];
    }
  };

  const syncNow = async () => {
    if (
      !config?.isSyncCustomer &&
      !config?.isSyncProducts &&
      !config?.isSyncPriceList &&
      !config?.isSyncInvoices &&
      !config?.isSyncLedger
    ) {
      toast.warn(
        'Please select atleast one master for importing the file from configurations'
      );
      return;
    }

    setIsSyncing(true);

    try {
      const notMappedMasters = await handleCheckConfiguration();
      const allMasters = [
        'CUSTOMER_MASTER',
        'PRODUCT_MASTER',
        'LEDGER_DETAILS',
        'INVOICE_INBOUND',
        'PRICE_LIST',
      ];

      const mappedMasters = allMasters.filter(
        (master) => !notMappedMasters.includes(master)
      );

      console.log('Mapped Masters:', mappedMasters);

      const masterNamesMap: Record<string, string> = {
        CUSTOMER_MASTER: 'Customer',
        PRODUCT_MASTER: 'Product',
        PRICE_LIST: 'Pricelist',
        INVOICE_INBOUND: 'Invoice',
        LEDGER_DETAILS: 'Ledger',
      };

      const missingMasters = [
        config?.isSyncCustomer &&
          !mappedMasters.includes('CUSTOMER_MASTER') &&
          'CUSTOMER_MASTER',
        config?.isSyncProducts &&
          !mappedMasters.includes('PRODUCT_MASTER') &&
          'PRODUCT_MASTER',
        config?.isSyncPriceList &&
          !mappedMasters.includes('PRICE_LIST') &&
          'PRICE_LIST',
        config?.isSyncInvoices &&
          !mappedMasters.includes('INVOICE_INBOUND') &&
          'INVOICE_INBOUND',
        config?.isSyncLedger &&
          !mappedMasters.includes('LEDGER_DETAILS') &&
          'LEDGER_DETAILS',
      ].filter(Boolean);

      if (mappedMasters.length === 0) {
        console.warn('No mapped masters available for sync.');
        setIsSyncing(false);
        return;
      }

      // @ts-ignore
      window.electron
        .getLocalFiles({
          folderPath: config?.folderPath,
        })
        .then(
          (response: {
            success: boolean;
            message: string;
            files: {
              base64Content: string;
              fileName: string;
              fileType: string;
            }[];
          }) => {
            console.log('Raw API Response:', response);
            setStatus(response?.message);

            if (missingMasters.length > 0) {
              const formattedMissingMasters = missingMasters
                .map((master) => masterNamesMap[master])
                .join(', ');

              toast.warn(
                `Mapping not found for: ${formattedMissingMasters}. Please map them.`
              );
            }

            if (
              (response?.success !== false && response?.files?.length !== 0) ||
              response?.files !== null
            ) {
              const formData = new FormData();

              response?.files?.forEach((file) => {
                const blobFile = base64ToBlob(
                  file?.base64Content,
                  file?.fileType
                );
                console.log('blobFile: ', blobFile);
                formData.append('files', blobFile, `${file?.fileName}`);
              });

              console.log('formData: ', formData?.getAll('files'));

              erpFileUploadAPI({
                params: {
                  syncType: 'Automatic',
                  erpSystemCode: selectedErpType,
                  companyCode,
                },
                workspaceId,
                body: formData,
              });
            } else {
              toast.warn(`Sync failed! No files found in the selected folder`);
              setIsSyncing(false);
            }
          }
        )
        .catch((error) => {
          console.error('Error fetching companies:', error);
          setIsSyncing(false);
        });
      fetchData();
    } catch (error) {
      console.error('Error checking configuration:', error);
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    if (!erpFileUploadAPIResponse?.isLoading) {
      setIsSyncing(false);
    }
  }, [erpFileUploadAPIResponse?.isLoading]);

  useEffect(() => {
    if (erpFileUploadAPIResponse?.isSuccess) {
      console.log('erpFileUploadAPIResponse: ', erpFileUploadAPIResponse?.data);
      //@ts-ignore
      window.electron
        .moveLocalFiles({
          folderPath: config?.folderPath,
        })
        .then((response: { success: boolean; message: string }) => {
          setIsSyncing(false);
        })
        .catch((err) => {
          setIsSyncing(false);
        });
    }
    console.log('folderpathss');
  }, [erpFileUploadAPIResponse]);

  return {
    isPageLoading,
    listErpHistoryAPIResponse,
    columns,
    tableData,
    fetchData,
    refreshing,
    erpSystemCode,
    handleClear,
    appliedFilter,
    isCalendarOpen,
    handleIconClick,
    appliedFilters,
    defaultInitialDates,
    state,
    setState,
    ErpSystemCode,
    isOnline,
    selectedErpType,
    calendarRef,
    handleSelect,
    config,
    isSyncing,
    syncNow,
    SyncOrderCustom,
  };
};
