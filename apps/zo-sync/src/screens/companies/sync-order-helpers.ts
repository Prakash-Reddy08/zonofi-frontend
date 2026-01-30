import { isEmpty, isUndefined } from 'lodash';
import {
  getTallySalesOrderVoucher,
  getTallySalesOrderInsert,
} from '@zonofi/sync-components';
import { GetSalesOrderResponse } from '@zonofi/sync-store';
import { toast } from 'react-toastify';
import { ToastPosition, SyncType, SyncMode } from './enums';
import { getToastPosition, getSyncType, getSyncMode } from './utils';
import { Company, Preferences, SalesOrder } from './types';
import { getMappedWorkspaceId } from '../helper/utils';
import { buildHostname, shouldShowConfirmation } from './sync-data-helpers';

export const getOrderResultFromResponse = (
  orderResponse: string
): { status: 'Successful' | 'Failed'; error?: string } => {
  const lineErrorMatch = orderResponse.match(
    /<LINEERROR>([\s\S]*?)<\/LINEERROR>/i
  );
  if (lineErrorMatch && lineErrorMatch[1]) {
    return { status: 'Failed', error: lineErrorMatch[1].trim() };
  }

  const v = (t: string) =>
    +(orderResponse.match(new RegExp(`<${t}>(\\d+)<\/${t}>`, 'i'))?.[1] || 0);
  const created = v('CREATED');
  const altered = v('ALTERED');
  const deleted = v('DELETED');
  const errors = v('ERRORS');
  const exceptions = v('EXCEPTIONS');

  const hasOperationSuccess = created + altered + deleted > 0;
  const hasErrorOrException = errors > 0 || exceptions > 0;

  if (hasErrorOrException || (!hasOperationSuccess && errors > 0)) {
    return {
      status: 'Failed',
      error: '-',
    };
  }
  return { status: 'Successful', error: '-' };
};

export const handleOrderError = (
  orderResponse: string,
  order: SalesOrder
): void => {
  const lineErrorMatch = orderResponse.match(/<LINEERROR>(.*?)<\/LINEERROR>/);
  const { status, error } = getOrderResultFromResponse(orderResponse);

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
        position: getToastPosition(ToastPosition.TOP_RIGHT),
      });
    }

    if (stockItemMatch) {
      const productName = stockItemMatch[1];
      toast.warning(`Product ${productName} does not exist in Tally.`, {
        position: getToastPosition(ToastPosition.TOP_RIGHT),
      });
    }
  }

  order.status = status;
  order.error = error;
};

const getCompanySettings = (prefs: Preferences, companyName: string) => {
  const companies = Array.isArray(prefs?.settings?.companies)
    ? prefs.settings.companies
    : [];
  return companies.find((company: any) => company?.name === companyName) || {};
};

export const validateSalesOrderSettings = (
  configOrder: Preferences,
  companyName: string
): void => {
  const companySettings = getCompanySettings(configOrder, companyName);
  const isSalesOrderEnabled =
    companySettings?.isSalesOrder ?? configOrder?.settings?.isSalesOrder;
  if (!isSalesOrderEnabled) {
    toast.warning(
      'Please select a sales order to export data on the settings!',
      {
        position: getToastPosition(ToastPosition.TOP_RIGHT),
      }
    );
  }
};

export const handleOrderCompanyConfirmation = async (
  skipCompanyCheck: boolean,
  isManual: boolean,
  prefs: Preferences,
  activeCompanyName: string,
  activeCompanyGUID: string,
  isDifferentCompany: boolean,
  setActiveCompanyGUID: (guid: string | null) => void,
  setActiveCompanyName: (name: string | null) => void,
  setShowSyncConfirmation: (confirmation: any) => void
): Promise<boolean> => {
  if (
    shouldShowConfirmation(
      skipCompanyCheck,
      isManual,
      prefs?.settings?.syncType,
      isDifferentCompany
    )
  ) {
    setActiveCompanyGUID(activeCompanyGUID);
    setActiveCompanyName(activeCompanyName);
    setShowSyncConfirmation({ open: true, type: 'order' });
    return true; // Should stop execution
  }
  return false; // Should continue execution
};

export const updateOrderPreferences = async (
  preferences: Preferences,
  isManual: boolean
): Promise<void> => {
  if (preferences?.settings?.companyName && isManual) {
    // @ts-ignore
    await window.electron?.setPreferences({
      ...preferences,
      settings: {
        ...preferences?.settings,
        companyNamePrev: preferences?.settings?.companyName,
        companyGuidPrev: preferences?.settings?.companyGuid,
      },
    });
  }
};

export const fetchSalesOrders = async (
  configOrder: Preferences,
  prefs: Preferences,
  epochTime: number,
  salesOrderApi: any,
  sellerWorkspaceId: string
): Promise<SalesOrder[]> => {
  // Get mapped workspaceId for the company
  const companyName =
    configOrder?.settings?.companyNamePrev ||
    configOrder?.settings?.companyName ||
    '';
  const mappedWorkspaceId = await getMappedWorkspaceId(
    companyName,
    configOrder?.userData?.workspaceId || sellerWorkspaceId
  );

  const response = await salesOrderApi({
    params: {
      sellerWorkspaceId: mappedWorkspaceId,
      timestamp: epochTime,
    },
  }).unwrap();

  return Array.isArray(response) ? response : [response];
};

export const updateLatestAuditLogDate = async (
  ordersArray: SalesOrder[],
  prefs: Preferences,
  companyName?: string
): Promise<void> => {
  if (ordersArray?.length) {
    const auditTimestamps = ordersArray
      .map(
        (order: SalesOrder) =>
          Number(order?.auditLogData?.auditLogTimestamp) || 0
      )
      .filter((timestamp) => timestamp > 0); // Only consider valid timestamps

    if (auditTimestamps.length > 0) {
      const latestTimestamp = Math.max(...auditTimestamps);

      const existingCompanies = Array.isArray(prefs?.settings?.companies)
        ? prefs.settings.companies
        : [];
      const hasCompanyEntry = companyName
        ? existingCompanies.some(
            (company: any) => company?.name === companyName
          )
        : false;
      const updatedCompanies = hasCompanyEntry
        ? existingCompanies.map((company: any) =>
            company?.name === companyName
              ? { ...company, latestAuditLogDate: latestTimestamp }
              : company
          )
        : existingCompanies;

      // @ts-ignore
      await window.electron?.setPreferences({
        ...prefs,
        settings: {
          ...prefs?.settings,
          latestAuditLogDate: latestTimestamp,
          companies: updatedCompanies,
        },
      });
    }
  }
};

export const filterCancelledOrders = async (
  ordersArray: SalesOrder[],
  selectedCompany: Company,
  hostname: string,
  isManual: boolean
): Promise<SalesOrder[]> => {
  let updatedJson = [...ordersArray];

  for (const order of ordersArray) {
    if (order.state === 'Cancelled') {
      const xmlRequestData = getTallySalesOrderVoucher(
        order?.date,
        selectedCompany?.name
      );

      // @ts-ignore
      const tallyResponse = await window.electron.getTallySalesOrderVoucher({
        hostname,
        xmlReqData: xmlRequestData,
      });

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

  return updatedJson.map((order) => ({
    ...order,
    syncType: isManual
      ? getSyncType(SyncType.MANUAL)
      : getSyncType(SyncType.AUTOMATIC),
  }));
};

export const processOrders = async (
  updatedJson: SalesOrder[],
  selectedCompany: Company,
  hostname: string,
  isManual: boolean
): Promise<void> => {
  // @ts-ignore
  const pref = await window.electron?.getPreferences();
  const companyName =
    selectedCompany?.name ||
    pref?.settings?.companyNamePrev ||
    pref?.settings?.companyName ||
    '';
  const companySettings = getCompanySettings(pref, companyName);
  const taxMapping = companySettings?.taxMapping || pref?.settings?.taxMapping;

  for (const order of updatedJson) {
    const xmlRequest = getTallySalesOrderInsert(
      [order as GetSalesOrderResponse],
      selectedCompany?.name,
      taxMapping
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
      order.syncType = isManual
        ? getSyncType(SyncType.MANUAL)
        : getSyncType(SyncType.AUTOMATIC);
      handleOrderError(orderResponse, order);
    } catch (error) {
      order.status = 'Failed';
    }
  }
};

export const saveSalesOrders = async (
  updatedJson: SalesOrder[]
): Promise<void> => {
  // @ts-ignore
  if (updatedJson.length > 0) {
    // @ts-ignore
    await window.electron.saveSalesOrdersJson({
      syncType: 'Tally',
      orders: updatedJson,
    });
  }
};
