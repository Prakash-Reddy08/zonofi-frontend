import {
  getCustomStockItemPayload,
  getCustomVoucherDataPayload,
  getCustomerDataPayload,
  getTallyCustomerRequestPayload,
  getTallyStockitemRequestPayload,
  getTallyVoucherRequestPayload,
  tallyCustomersGroupRequestPayload,
  tallyInvoicesGroupRequestPayload,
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
import { useEffect } from 'react';

export const useApp = () => {
  const config = useAppSelector(getSettingsPreference);
  const workspaceId = useAppSelector(getWorkspaceId);
  const erpSystemCode = useAppSelector(getSelectedErpType);

  const userData = useAppSelector(getUserData);
  const SellerworkspaceId = userData.workspaceId;
  const workspace = useAppSelector(getWorkspaces);
  const companyCode = workspace[0]?.code;

  const [erpFileUploadAPI, reserpFileUploadAPI] = useErpFileUploadMutation();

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
    try {
      const { fromDate, toDate } = getTallyFinancialYearRange();
      // @ts-ignore
      const preferences = await window.electron.getPreferences();
      const PRODUCT_CUSTOMER_ALTERID =
        preferences?.PRODUCT_CUSTOMER_ALTERID?.[workspaceId];
      const VOUCHERS_ALTERID = preferences?.VOUCHERS_ALTERID?.[workspaceId];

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
          console.log('request payload: ', tallyInvoicesGroupRequestPayload);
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
              xmlReqData: tallyInvoicesGroupRequestPayload,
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
          console.log('request payload: ', tallyInvoicesGroupRequestPayload);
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
              xmlReqData: tallyInvoicesGroupRequestPayload,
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
        console.log('calling API ', Math.random());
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
    }
  };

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
        window.electron.removeSyncDataListener(SyncData);
      }
    };
  }, []);

  return {};
};
