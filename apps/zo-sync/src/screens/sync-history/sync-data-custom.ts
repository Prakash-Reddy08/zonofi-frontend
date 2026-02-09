import { toast } from 'react-toastify';
import { useEffect, useState } from 'react';
import {
  getSelectedErpType,
  getSettingsPreference,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useErpFileUploadMutation,
  useGetErpColumnMappingMutation,
  useGetSalesOrdersMutation,
  useSyncWorkspaceMutation,
  updatePreferences,
  dispatch,
} from '@zonofi/sync-store';
import { useUploadFiles } from '../helper/presignedUrl';
import { convertToString, callSyncWorkspace } from '../helper/utils';
import { toMajorCurrency } from '@zonofi/common';
import { getCurrentTimestamp } from '../companies/sync-data-helpers';

export const useSyncNowCustom = () => {
  const [isLoading, setIsLoading] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { fetchAndUploadLocalFiles, uploadLogFiles } = useUploadFiles();
  const [erpColumnMapping] = useGetErpColumnMappingMutation();
  const [isCustomerMapped, setIsCustomerMapped] = useState(false);
  const [isProductMapped, setIsProductMapped] = useState(false);
  const [isLedgerMapped, setIsLedgerMapped] = useState(false);
  const [isInvoiceMapped, setIsInvoiceMapped] = useState(false);
  const [isPriceListMapped, setIsPriceListMapped] = useState(false);
  const [isCfaMapped, setIsCfaMapped] = useState(false);
  const [isDivisionMapped, setIsDivisionMapped] = useState(false);
  const [isAllMapped, setIsAllMapped] = useState(false);
  const config = useAppSelector(getSettingsPreference);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isOrder, setIsOrder] = useState(false);
  const [syncWorkspace] = useSyncWorkspaceMutation();

  const [status, setStatus] = useState('');
  const [erpFileUploadAPI, erpFileUploadAPIResponse] =
    useErpFileUploadMutation();
  const [salesOrderApi] = useGetSalesOrdersMutation();
  const selectedErpType = useAppSelector(getSelectedErpType);
  const companyCode = useAppSelector(getWorkspace)?.code;
  const userData = useAppSelector(getUserData);
  const sellerWorkspaceId = userData.workspaceId;

  const getCustomSettings = (preferences: any) => {
    const companies = Array.isArray(preferences?.settings?.companies)
      ? preferences.settings.companies
      : [];
    return (
      companies.find((company: any) => company?.companyType === 'CUSTOM') || {}
    );
  };

  function base64ToBlob(base64, mimeType = 'application/octet-stream') {
    const binaryString = atob(base64);
    const byteArray = new Uint8Array(binaryString.length);

    for (let i = 0; i < binaryString.length; i++) {
      byteArray[i] = binaryString.charCodeAt(i);
    }

    return new Blob([byteArray], { type: mimeType });
  }
  const handleCheckConfiguration = async (): Promise<string[]> => {
    setIsLoading(true);
    const masters = [
      'CUSTOMER_MASTER',
      'PRODUCT_MASTER',
      'LEDGER_DETAILS',
      'INVOICE_INBOUND',
      'PRICE_LIST',
      'CFA_MASTER',
      'DIVISION_MASTER',
      'TRIALBALANCE_MASTER',
      'ORDER_INBOUND',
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
          case 'CFA_MASTER':
            setIsCfaMapped(isMapped);
            break;
          case 'DIVISION_MASTER':
            setIsDivisionMapped(isMapped);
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

  useEffect(() => {
    if (erpFileUploadAPIResponse?.isSuccess) {
      const fetchPreferences = async () => {
        try {
          //@ts-ignore
          const useConfigData = await window.electron?.getPreferences();
          console.log(
            'erpFileUploadAPIResponse: ',
            erpFileUploadAPIResponse?.data
          );

          const customSettings = getCustomSettings(useConfigData);
          //@ts-ignore
          await window.electron.moveLocalFiles({
            folderPath: customSettings?.folderPath,
          });

          setIsSyncing(false);
        } catch (err) {
          console.error('Error moving files:', err);
          setIsSyncing(false);
        }
      };

      fetchPreferences();
    }

    console.log('folderpathss');
  }, [erpFileUploadAPIResponse]);

  const syncNow = async () => {
    // @ts-ignore
    const configData = await window.electron?.getPreferences();
    const customSettings = getCustomSettings(configData);
    if (
      !customSettings?.isSyncCustomer &&
      !customSettings?.isSyncProducts &&
      !customSettings?.isSyncPriceList &&
      !customSettings?.isSyncInvoices &&
      !customSettings?.isSyncLedger &&
      !customSettings?.isSyncCfa &&
      !customSettings?.isSyncDivisions &&
      !customSettings?.isSyncTrialBalance &&
      !customSettings?.isSyncOrderInbound &&
      !customSettings?.isSyncDispatchInbound &&
      !customSettings?.isInvoicedDocumentCustom
    ) {
      toast.warn(
        'Please select at least one master for importing the file from configurations'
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
        'CFA_MASTER',
        'DIVISION_MASTER',
        'TRIALBALANCE_MASTER',
        'ORDER_INBOUND',
        'DISPATCH_INBOUND',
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
        CFA_MASTER: 'CFA',
        DIVISION_MASTER: 'Division',
        TRIALBALANCE_MASTER: 'Trial Balance',
        ORDER_INBOUND: 'Order_Inbound',
        DISPATH_INBOUND: 'Dispatch_Inbound',
      };

      const missingMasters = [
        customSettings?.isSyncCustomer &&
          !mappedMasters.includes('CUSTOMER_MASTER') &&
          'CUSTOMER_MASTER',
        customSettings?.isSyncProducts &&
          !mappedMasters.includes('PRODUCT_MASTER') &&
          'PRODUCT_MASTER',
        customSettings?.isSyncPriceList &&
          !mappedMasters.includes('PRICE_LIST') &&
          'PRICE_LIST',
        customSettings?.isSyncInvoices &&
          !mappedMasters.includes('INVOICE_INBOUND') &&
          'INVOICE_INBOUND',
        customSettings?.isSyncLedger &&
          !mappedMasters.includes('LEDGER_DETAILS') &&
          'LEDGER_DETAILS',
        customSettings?.isSyncCfa &&
          !mappedMasters.includes('CFA_MASTER') &&
          'CFA_MASTER',
        customSettings?.isSyncDivisions &&
          !mappedMasters.includes('DIVISION_MASTER') &&
          'DIVISION_MASTER',
        customSettings?.isSyncTrialBalance &&
          !mappedMasters.includes('TRIALBALANCE_MASTER') &&
          'TRIALBALANCE_MASTER',
        customSettings?.isSyncOrderInbound &&
          !mappedMasters.includes('ORDER_INBOUND') &&
          'ORDER_INBOUND',
        customSettings?.isSyncDispatchInbound &&
          !mappedMasters.includes('DISPATCH_INBOUND') &&
          'DISPATCH_INBOUND',
      ].filter(Boolean);

      // @ts-ignore
      window.electron
        .getLocalFiles({
          folderPath: customSettings?.folderPath,
        })
        .then(
          async (response: {
            success: boolean;
            message: string;
            files: {
              base64Content: string;
              fileName: string;
              fileType: string;
            }[];
          }) => {
            console.log('Raw API Response:', response);
            if (customSettings?.isInvoicedDocumentCustom) {
              await fetchAndUploadLocalFiles('INVOICE_INBOUND', true);
            }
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
              const selectedErpTypePref = configData?.userData?.selectedErpType;
              const companyCodePref = configData?.userData?.code;
              const sellerWorkspaceIdUserData =
                configData?.userData?.workspaceId;

              erpFileUploadAPI({
                params: {
                  syncType: 'Automatic',
                  erpSystemCode: selectedErpTypePref,
                  companyCode: companyCodePref,
                },
                workspaceId: sellerWorkspaceIdUserData || workspaceId,
                body: formData,
              });
              toast.success(`Uploaded successfully`);
              callSyncWorkspace(syncWorkspace, getCurrentTimestamp);
              uploadLogFiles();
            } else {
              toast.warn(`Sync failed! No files found in the selected folder`);
              uploadLogFiles();

              setIsSyncing(false);
            }
          }
        )
        .catch((error) => {
          console.error('Error fetching companies:', error);
          // Upload log files
          uploadLogFiles();

          setIsSyncing(false);
        });
      //   fetchData();
    } catch (error) {
      console.error('Error checking configuration:', error);
      // Upload log files
      await uploadLogFiles();

      setIsSyncing(false);
    }
  };

  const SyncOrderCustom = async (isManual?: boolean) => {
    // @ts-ignore
    const configDataOrder = await window.electron?.getPreferences();
    const customSettingsOrder = getCustomSettings(configDataOrder);
    try {
      if (!customSettingsOrder?.isSalesOrder) {
        toast.warning(
          'Please select a sales order to export data on the settings!',
          {
            position: 'top-right',
          }
        );
        return;
      }
      setIsOrder(true);

      console.log('Starting order synchronization...');
      const soLastSynctAt = customSettingsOrder?.soLastSynctAt;
      const soDate = customSettingsOrder?.soDate;
      const sellerWorkspaceIdUserData = configDataOrder?.userData?.workspaceId;
      const epochTime = soLastSynctAt || soDate;

      const response: any = await salesOrderApi({
        params: {
          sellerWorkspaceId:
            configDataOrder?.userData?.workspaceId || sellerWorkspaceId,
          timestamp: epochTime,
        },
      }).unwrap();

      const auditTimestamps = response
        .map(
          (order: any) => Number(order?.auditLogData?.auditLogTimestamp) || 0
        )
        .filter((timestamp) => timestamp > 0);
      if (auditTimestamps.length > 0) {
        const latestTimestamp = Math.max(...auditTimestamps);
        console.log('Latest Audit Log Date:', latestTimestamp);

        // @ts-ignore
        window.electron?.getPreferences()?.then((pref) => {
          // Update soLastSynctAt in the CUSTOM company object, not at settings root level
          const companies = Array.isArray(pref?.settings?.companies)
            ? pref.settings.companies
            : [];
          const customCompanyIndex = companies.findIndex(
            (company: any) => company?.companyType === 'CUSTOM'
          );

          if (customCompanyIndex !== -1) {
            companies[customCompanyIndex] = {
              ...companies[customCompanyIndex],
              soLastSynctAt: latestTimestamp,
            };
          }

          // @ts-ignore
          window.electron.setPreferences({
            ...pref,
            settings: {
              ...pref?.settings,
              companies,
            },
          });

          // Update Redux store to refresh UI with the new soLastSynctAt value
          const customCompanySettings =
            companies.find(
              (company: any) => company?.companyType === 'CUSTOM'
            ) || {};
          dispatch(
            updatePreferences({
              ...config,
              soLastSynctAt: latestTimestamp,
            })
          );
        });
      } else {
        console.log('No valid audit timestamps found in response');
      }

      console.log('Sales order data received:', response);

      if (
        Array.isArray(response) &&
        response.length &&
        selectedErpType === 'CUSTOM'
      ) {
        const allNotesFields = new Set<string>();
        response.forEach((order: any) => {
          if (order.notes && typeof order.notes === 'object') {
            Object.keys(order.notes).forEach((field) =>
              allNotesFields.add(field)
            );
          }
        });

        const formattedData = response.flatMap(
          (order: any) =>
            order.lines?.map((line: any) => {
              const baseData = {
                OrderID: order?.id || '',
                OrderNumber: order?.refOrderNumber || '',
                poNumber: order?.poNumber || '',
                OrderDate: order?.date || '',
                Status: (order?.state || '')
                  .replace(/By.*$/, '')
                  .replace(/^Approved$/, 'Accepted'),
                CustomerName: order?.customerFirmName || '',
                customerCode: order?.customerCode || '',
                cfaCode: order?.cfaCode || '',
                ProductTitle: line?.name || '',
                SKUCode: line?.sku || '',
                UnitPrice: toMajorCurrency(Number(line?.listPrice)) || '',
                discountedUnitPrice:
                  toMajorCurrency(Number(line?.discountedUnitPrice)) || '',
                OrderedQTY: line?.quantity || '',
                LineTotal:
                  toMajorCurrency(Number(line?.discountedLinePrice)) || '',
                LineTax: toMajorCurrency(Number(line?.proratedLineTax)) || '',
                LineTotalWithTax:
                  toMajorCurrency(Number(line?.discountedLinePriceWithTax)) ||
                  '',
                LineTaxCategory: line?.taxCategory || '',
                LineDiscount: toMajorCurrency(Number(line?.discount)) || '',
                erpOrderNumber: line?.erpOrderNumber || '',
                OrderedAMT: toMajorCurrency(Number(order?.subTotal)) || '',
                OrderSavings: toMajorCurrency(Number(order?.discount)) || '',
                NetOrderValue:
                  toMajorCurrency(Number(order?.subTotalWithTax)) || '',
                Facets: `"${JSON.stringify(line?.facets || [])
                  .replace(/\\/g, '\\\\')
                  .replace(/"/g, '\\"')}"`,

                shippingAddress: `"${JSON.stringify(
                  order?.shippingAddress || {}
                )
                  .replace(/\\/g, '\\\\')
                  .replace(/"/g, '\\"')}"`,
                billingAddress: `"${JSON.stringify(order?.billingAddress || {})
                  .replace(/\\/g, '\\\\')
                  .replace(/"/g, '\\"')}"`,
              };
              const notesData: Record<string, string> = {};
              allNotesFields.forEach((field) => {
                notesData[field] = convertToString(order?.notes?.[field]);
              });

              return { ...baseData, ...notesData };
            }) || []
        );

        console.log('Formatted Data for Excel:', formattedData);

        const { success, filePath } =
          // @ts-ignore
          await window.electron.saveSalesOrdersCSV(formattedData);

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
        setIsOrder(false);

        if (success) {
          toast.success(`Excel file successfully saved at: ${filePath}`);

          // Upload log files
          await uploadLogFiles();
        } else {
          toast.error('Failed to save Excel file');

          // Upload log files
          await uploadLogFiles();

          return;
        }
        setIsOrder(false);
      } else {
        toast.error('No valid orders found in the response.');

        // Upload log files
        await uploadLogFiles();
        setIsOrder(false);
      }
    } catch (error) {
      console.error('Error in SyncOrderCustom:', error);

      // Upload log files
      await uploadLogFiles();

      setIsOrder(false);
    }
  };

  return { syncNow, SyncOrderCustom, isLoading, isSyncing, isOrder };
};
