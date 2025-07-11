import { isEmpty, isNull, isUndefined } from 'lodash';
import {
  tallyActiveCompanyRequestPayload,
  TallyAPIProductsCustomers,
  TallyAPIVouchers,
  // TallyVouchersCustomersAPI,
  // TallyAPIVouchersProducts,
  getTallySalesOrderVoucher,
  TallyVouchersProductsCustomersAPI,
} from '@zonofi/sync-components';
import { getTallySalesOrderInsert } from '@zonofi/sync-components';
import { toast } from 'react-toastify';
import {
  getSelectedErpType,
  getSettingsPreference,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useErpFileUploadMutation,
  useGetSalesOrdersMutation,
  useResetAlterIdMutation,
} from '@zonofi/sync-store';
import { useState } from 'react';
import { useUploadFiles } from '../helper/presignedUrl';
import { useNavigate } from 'react-router-dom';
import moment from 'moment-timezone';

export const useSyncData = () => {
  const [checkCompanyGUID, setActiveCompanyGUID] = useState<string | null>(
    null
  );
  const [checkCompanyName, setActiveCompanyName] = useState<string | null>(
    null
  );
  const [showSyncConfirmation, setShowSyncConfirmation] = useState({
    open: false,
    type: 'order',
  });
  const { fetchAndUploadLocalFiles, isSyncing } = useUploadFiles();
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const [orderLoading, setOrderLoading] = useState(false);
  const [erpFileUploadAPI] = useErpFileUploadMutation();
  const [salesOrderApi] = useGetSalesOrdersMutation();
  const [resetAlterId] = useResetAlterIdMutation();
  const companyCode = useAppSelector(getWorkspace)?.code;
  const userData = useAppSelector(getUserData);
  const sellerWorkspaceId = userData.workspaceId;
  const [Syncing, setIsSyncing] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const config = useAppSelector(getSettingsPreference);
  const navigate = useNavigate();

  const SyncData = async (
    isManual?: boolean,
    skipCompanyCheck?: boolean,
    selectedCompany?: any
  ) => {
    console.log(
      `SyncData called at ${moment
        .tz('Asia/Kolkata')
        .format('YYYY-MM-DD HH:mm:ss')} IST`
    );
    setIsSyncing(true);
    console.log('selectedCompanystart', selectedCompany);

    try {
      // @ts-ignore
      const pref = await window.electron?.getPreferences();

      if (!selectedCompany && pref?.settings?.companyNamePrev) {
        selectedCompany = {
          name: pref?.settings?.companyNamePrev,
          guid: pref?.settings?.companyGuidPrev,
        };
      }

      // @ts-ignore
      const activeCompaniesResponse = await window.electron.getActiveCompanies({
        hostname: pref?.settings?.ipAddress
          ? `http://${pref?.settings?.ipAddress}:${pref?.settings?.port}`
          : `http://localhost:${pref?.settings?.port}`,
        xmlReqData: tallyActiveCompanyRequestPayload,
      });

      const parser = new DOMParser();
      const activeCompaniesXml = parser.parseFromString(
        activeCompaniesResponse,
        'application/xml'
      );

      const firstGuidElement = activeCompaniesXml.querySelector(
        'COLLECTION > COMPANY > GUID'
      );

      const companyName = activeCompaniesXml.querySelector(
        'COLLECTION > COMPANY > NAME'
      );
      const activeCompanyName = companyName?.textContent || '';
      const activeCompanyGUID = firstGuidElement?.textContent || '';

      console.log('Active Company GUID syncData:', activeCompanyGUID);

      // Set current company info
      // @ts-ignore
      const preference = await window.electron?.getPreferences();
      // @ts-ignore
      await window.electron?.setPreferences({
        ...preference,
        settings: {
          ...preference?.settings,
          companyName: selectedCompany?.name || selectedCompany,
          companyGuid: selectedCompany?.guid,
        },
      });
      // @ts-ignore
      const prefs = await window.electron?.getPreferences();

      let isDifferentCompany = false;

      if (
        !isEmpty(prefs?.settings?.companyNamePrev) &&
        !isUndefined(prefs?.settings?.companyNamePrev) &&
        prefs?.settings?.companyName !== prefs?.settings?.companyNamePrev
      ) {
        isDifferentCompany = true;
      }
      if (
        !skipCompanyCheck &&
        (isManual || pref?.settings?.syncType === 'Manual Sync') &&
        isDifferentCompany
      ) {
        console.log('isManual', isManual);

        setActiveCompanyGUID(activeCompanyGUID);
        setActiveCompanyName(activeCompanyName);
        setShowSyncConfirmation({ open: true, type: 'importData' });

        return;
      }
      //@ts-ignore
      await window.electron?.logCompany(activeCompanyName);
      // @ts-ignore
      const preferences = await window.electron?.getPreferences();

      if (preferences?.settings?.companyName) {
        //@ts-ignore

        await window.electron?.setPreferences({
          ...preferences,
          settings: {
            ...preferences?.settings,
            companyNamePrev: preferences?.settings?.companyName,
            companyGuidPrev: preferences?.settings?.companyGuid,
          },
        });
        console.log('companyNamePrev', preferences?.settings?.companyName);
        console.log('companyGuidPrev', preferences?.settings?.companyGuid);
      } else {
        console.log(
          'Skipped updating companyNamePrev because companyName is empty'
        );
      }

      if (pref?.settings?.isInvoicedDocuments) {
        await fetchAndUploadLocalFiles('INVOICE_INBOUND');
      } else {
        console.log('invoice document not selected');
      }
      const { combinedXmlDataProductsCustomers, validDataMap } =
        await TallyAPIProductsCustomers({
          workspaceId: pref?.userData?.workspaceId,
          config: {
            ...config,
            isVoucherProductMaster: pref?.settings?.isVoucherProductMaster,
            isVoucherCustomerMaster: pref?.settings?.isVoucherCustomerMaster,
          },
          selectedCompany: selectedCompany?.name,
          selectedCompanyGuid:
            selectedCompany?.guid || pref?.settings?.companyGuid,
        });

      if (
        !isNull(combinedXmlDataProductsCustomers) &&
        ((pref?.settings?.isProductMaster &&
          !pref?.settings?.isVoucherProductMaster) ||
          (pref?.settings?.isCustomerMaster &&
            !pref?.settings?.isVoucherCustomerMaster))
      ) {
        console.log('pref settings after the call', pref?.settings);
        const blob1 = new Blob([combinedXmlDataProductsCustomers], {
          type: 'application/xml',
        });
        const formData1 = new FormData();
        formData1.append('files', blob1, 'tally.xml');
        await erpFileUploadAPI({
          params: {
            syncType: 'Automatic',
            erpSystemCode: erpSystemCode || pref?.userData?.selectedErpType,
            companyCode: companyCode || pref?.userData?.code,
          },
          workspaceId: sellerWorkspaceId || pref?.userData?.workspaceId,
          body: formData1,
        })
          ?.unwrap()
          ?.then(async (res) => {
            console.log('product-customer upload file response: ', res);
            if (validDataMap.product && validDataMap.customer) {
              toast.success('Successfully synced Products & Customers');
            } else if (validDataMap.product) {
              toast.success('Successfully synced Products');
            } else if (validDataMap.customer) {
              toast.success('Successfully synced Customers');
            }
            // @ts-ignore
            const latestPref = await window.electron?.getPreferences();

            // @ts-ignore
            window.electron.setAlterId1({
              workspaceId: latestPref?.userData?.workspaceId,
              companyNamePrev: latestPref?.settings?.companyNamePrev,
              companyGuidPrev: latestPref?.settings?.companyGuidPrev,
            });
            // @ts-ignore
            window.electron.setAlterId2({
              workspaceId: latestPref?.userData?.workspaceId,
              companyNamePrev: latestPref?.settings?.companyNamePrev,
              companyGuidPrev: latestPref?.settings?.companyGuidPrev,
            });
            // @ts-ignore
            window.electron.setAlterId3({
              workspaceId: latestPref?.userData?.workspaceId,
              companyNamePrev: latestPref?.settings?.companyNamePrev,
              companyGuidPrev: latestPref?.settings?.companyGuidPrev,
            });
          });
      }

      const uploadVoucherDataCallback = async (data) => {
        const blob2 = new Blob([data], {
          type: 'application/xml',
        });
        const formData2 = new FormData();
        formData2.append('files', blob2, 'tally.xml');
        toast.info('Initiated uploading Vouchers');
        await erpFileUploadAPI({
          params: {
            syncType: 'Automatic',
            erpSystemCode: erpSystemCode || pref?.userData?.selectedErpType,
            companyCode: companyCode || pref?.userData?.code,
          },
          workspaceId: sellerWorkspaceId || pref?.userData?.workspaceId,
          body: formData2,
        })
          ?.unwrap()
          ?.then(async (res) => {
            console.log('voucher upload file response: ', res);
            toast.success('Successfully synced Invoices');
            // @ts-ignore
            const latestPref = await window.electron?.getPreferences();

            // @ts-ignore
            window.electron.setAlterId1({
              workspaceId: latestPref?.userData?.workspaceId,
              companyNamePrev: latestPref?.settings?.companyNamePrev,
              companyGuidPrev: latestPref?.settings?.companyGuidPrev,
            });
            // @ts-ignore
            window.electron.setAlterId2({
              workspaceId: latestPref?.userData?.workspaceId,
              companyNamePrev: latestPref?.settings?.companyNamePrev,
              companyGuidPrev: latestPref?.settings?.companyGuidPrev,
            });
            // @ts-ignore
            window.electron.setAlterId3({
              workspaceId: latestPref?.userData?.workspaceId,
              companyNamePrev: latestPref?.settings?.companyNamePrev,
              companyGuidPrev: latestPref?.settings?.companyGuidPrev,
            });
          });
      };

      const { combinedXmlDataVouchersProductsCustomers, validDataMaps } =
        await TallyVouchersProductsCustomersAPI({
          workspaceId: pref?.userData?.workspaceId,
          config,
          selectedCompany: selectedCompany?.name,
          selectedCompanyGuid:
            selectedCompany?.guid || pref?.settings?.companyGuid,
        });
      if (
        (!isNull(combinedXmlDataVouchersProductsCustomers) &&
          pref?.settings?.isVoucherCustomerMaster) ||
        pref?.settings?.isVoucherProductMaster
      ) {
        const blob1 = new Blob([combinedXmlDataVouchersProductsCustomers], {
          type: 'application/xml',
        });
        const formData3 = new FormData();
        formData3.append('files', blob1, 'tally.xml');
        await erpFileUploadAPI({
          params: {
            syncType: 'Automatic',
            erpSystemCode: erpSystemCode || pref?.userData?.selectedErpType,
            companyCode: companyCode || pref?.userData?.code,
          },
          workspaceId: sellerWorkspaceId || pref?.userData?.workspaceId,
          body: formData3,
        })
          ?.unwrap()
          ?.then(async (res) => {
            console.log('product-customer upload file response: ', res);
            if (
              validDataMaps?.voucherCustomer &&
              validDataMaps?.voucherProduct
            ) {
              toast.success(
                'Successfully synced Vouchers Customers and products'
              );
            } else if (validDataMaps?.voucherProduct) {
              toast.success('Successfully synced Vouchers Products');
            } else if (validDataMaps?.voucherCustomer) {
              toast.success('Successfully synced Vouchers Customers');
            }

            // @ts-ignore
            const latestPref = await window.electron?.getPreferences();

            // @ts-ignore
            window.electron.setAlterId4({
              workspaceId: latestPref?.userData?.workspaceId,
              companyNamePrev: latestPref?.settings?.companyNamePrev,
              companyGuidPrev: latestPref?.settings?.companyGuidPrev,
            });
            // @ts-ignore
            window.electron.setAlterId5({
              workspaceId: latestPref?.userData?.workspaceId,
              companyNamePrev: latestPref?.settings?.companyNamePrev,
              companyGuidPrev: latestPref?.settings?.companyGuidPrev,
            });
            // @ts-ignore
            window.electron.setDate();
            // @ts-ignore
            window.electron.setDateVoucherProduct();
          });
      }

      const combinedXmlDataVouchers = await TallyAPIVouchers({
        workspaceId: pref?.userData?.workspaceId,
        config,
        selectedCompany: selectedCompany?.name,
        selectedCompanyGuid:
          selectedCompany?.guid || pref?.settings?.companyGuid,
        uploadVoucherDataCallback,
      });
      if (isManual) {
        // @ts-ignore
        const latestPref = await window.electron?.getPreferences();
        // @ts-ignore
        await window.electron?.setPreferences({
          ...latestPref,
          settings: {
            ...latestPref?.settings,
            companyNamePrev: latestPref?.settings?.companyName || '',
            companyGuidPrev: latestPref?.settings?.companyGuid || '',
          },
        });
      }
      if (erpSystemCode === 'TALLY' && config.syncType === 'Manual Sync') {
        navigate('/home?screen=syncHistory');
      }
    } catch (error) {
      console.error('Error in API calls or combining XML data: ', error);
    } finally {
      setIsSyncing(false);
    }
  };

  //SyncOrder functional logic

  const SyncOrder = async (
    isManual?: boolean,
    skipCompanyCheck?: boolean,
    selectedCompany?: any
  ) => {
    console.log(
      `SyncOrder called at ${moment
        .tz('Asia/Kolkata')
        .format('YYYY-MM-DD HH:mm:ss')} IST sync_Order`
    );
    try {
      // @ts-ignore
      const configOrder = await window.electron?.getPreferences();

      if (!configOrder?.settings?.isSalesOrder) {
        toast.warning(
          'Please select a sales order to export data on the settings!',
          { position: 'top-right' }
        );
      }

      if (!selectedCompany && configOrder?.settings?.companyNamePrev) {
        selectedCompany = {
          name: configOrder?.settings?.companyNamePrev,
          guid: configOrder?.settings?.companyGuidPrev,
        };
      }

      // Fetch active company GUID
      // @ts-ignore
      const activeCompaniesResponse = await window.electron.getActiveCompanies({
        hostname: configOrder?.settings?.ipAddress
          ? `http://${configOrder?.settings?.ipAddress}:${configOrder?.settings?.port}`
          : `http://localhost:${configOrder?.settings?.port}`,
        xmlReqData: tallyActiveCompanyRequestPayload,
      });

      const parser = new DOMParser();
      const activeCompaniesXml = parser.parseFromString(
        activeCompaniesResponse,
        'application/xml'
      );

      const firstGuidElement = activeCompaniesXml.querySelector(
        'COLLECTION > COMPANY > GUID'
      );

      const companyName = activeCompaniesXml.querySelector(
        'COLLECTION > COMPANY > NAME'
      );
      const activeCompanyName = companyName?.textContent || '';
      const activeCompanyGUID = firstGuidElement?.textContent || '';

      console.log('Active Company GUID syncData:', activeCompanyGUID);

      // Set current company info
      // @ts-ignore
      await window.electron?.setPreferences({
        ...configOrder,
        settings: {
          ...configOrder?.settings,
          companyName: selectedCompany?.name,
        },
      });
      // @ts-ignore
      const prefs = await window.electron?.getPreferences();

      let isDifferentCompany = false;

      if (
        !isEmpty(prefs?.settings?.companyNamePrev) &&
        !isUndefined(prefs?.settings?.companyNamePrev) &&
        prefs?.settings?.companyName !== prefs?.settings?.companyNamePrev
      ) {
        isDifferentCompany = true;
      }
      if (
        !skipCompanyCheck &&
        (isManual || prefs?.settings?.syncType === 'Manual Sync') &&
        isDifferentCompany
      ) {
        console.log('isManual', isManual);

        setActiveCompanyGUID(activeCompanyGUID);
        setActiveCompanyName(activeCompanyName);
        setShowSyncConfirmation({ open: true, type: 'order' });

        return;
      }
      //@ts-ignore
      await window.electron?.logCompany(activeCompanyName);
      // @ts-ignore
      const preferences = await window.electron?.getPreferences();

      if (preferences?.settings?.companyName && isManual) {
        //@ts-ignore

        await window.electron?.setPreferences({
          ...preferences,
          settings: {
            ...preferences?.settings,
            companyNamePrev: preferences?.settings?.companyName,
          },
        });
        console.log('companyNamePrev', preferences?.settings?.companyNameprev);
      } else {
        console.log(
          'Skipped updating companyNamePrev because companyName is empty'
        );
      }

      if (!config?.port) return;
      setOrderLoading(true);
      const hostname = configOrder?.settings?.ipAddress
        ? `http://${configOrder?.settings?.ipAddress}:${configOrder?.settings?.port}`
        : `http://localhost:${configOrder?.settings?.port}`;

      // Fetch preferences and derive `epochTime` before API call
      // @ts-ignore
      const latestAuditLogDate = prefs?.settings?.latestAuditLogDate;
      const salesOrderDate = prefs?.settings?.salesOrderDate;
      const epochTime = latestAuditLogDate || salesOrderDate;

      const response: any = await salesOrderApi({
        params: {
          sellerWorkspaceId:
            sellerWorkspaceId || configOrder?.userData?.workspaceId,
          timestamp: epochTime,
        },
      }).unwrap();
      console.log('after sales order call');

      if (response?.length) {
        const auditTimestamps = response.map(
          (order: any) => Number(order?.auditLogData?.auditLogTimestamp) || 0
        );
        const latestTimestamp = Math.max(...auditTimestamps);

        // @ts-ignore
        await window.electron?.setPreferences({
          ...prefs,
          settings: {
            ...prefs?.settings,
            latestAuditLogDate: latestTimestamp,
          },
        });
      }

      let updatedJson = [...response];

      for (const order of response) {
        if (order.state === 'Cancelled') {
          const xmlRequestData = getTallySalesOrderVoucher(
            order?.date,
            selectedCompany?.name
          );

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
        const xmlRequest = getTallySalesOrderInsert(
          [order],
          selectedCompany?.name
        );
        console.log('xmlRequest', xmlRequest);
        if (!xmlRequest) continue;
        try {
          // @ts-ignore
          const orderResponse = await window.electron.gettallySalesOrderInsert({
            hostname,
            xmlReqData: xmlRequest,
          });

          console.log('orderResponse', orderResponse);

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
      console.log('updated json', updatedJson);
      // @ts-ignore
      if (updatedJson.length > 0) {
        // @ts-ignore
        await window.electron.saveSalesOrdersJson({
          syncType: 'Tally',
          orders: updatedJson,
        });
      }
      if (isManual) {
        // @ts-ignore
        const latestPref = await window.electron?.getPreferences();
        // @ts-ignore
        await window.electron?.setPreferences({
          ...latestPref,
          settings: {
            ...latestPref?.settings,
            companyNamePrev: latestPref?.settings?.companyName || '',
          },
        });
      }

      setOrderLoading(false);
    } catch (error) {
      setOrderLoading(false);
    }
  };

  const confirmCompany = async (
    activeCompanyGUID,
    checkCompanyName,
    selectedCompany
  ) => {
    if (!activeCompanyGUID) {
      console.error('Active Company GUID is missing!');
      return;
    }
    console.log('check company', checkCompanyName);

    // @ts-ignore
    const pref = await window.electron?.getPreferences();

    // @ts-ignore
    await window.electron?.logCompany(checkCompanyName);

    setShowSyncConfirmation({ open: false, type: 'order' });
    if (showSyncConfirmation.type === 'order') {
      SyncOrder(true, true, selectedCompany);
    } else {
      try {
        const response = await resetAlterId({
          params: {
            companyCode: companyCode || pref?.userData?.code,
          },
        });
        if (response) {
          await SyncData(true, true, selectedCompany);
        }
      } catch (error) {
        console.error('Error resetting alter ID:', error);
        toast.error('Failed to reset alter ID. Please try again.');
      }
    }
  };

  const handleCancelSync = async () => {
    // @ts-ignore
    const pref = await window.electron?.getPreferences();

    // @ts-ignore
    await window.electron?.setPreferences({
      ...pref,
      settings: {
        ...pref?.settings,
        companyName: pref?.settings?.companyNamePrev,
      },
    });

    setShowSyncConfirmation({ open: false, type: 'order' });
  };

  return {
    SyncData,
    SyncOrder,
    Syncing,
    isSyncing,
    checkCompanyGUID,
    checkCompanyName,
    orderLoading,
    showSyncConfirmation,
    confirmCompany,
    setShowSyncConfirmation,
    handleCancelSync,
  };
};
