import { isEmpty, isNull, isUndefined } from 'lodash';
import {
  tallyActiveCompanyRequestPayload,
  TallyAPIProductsCustomers,
  TallyAPIVouchers,
  TallyVouchersProductsCustomersAPI,
  TallyTrialBalanceAPIWrapper,
} from '@zonofi/sync-components';
import { toast } from 'react-toastify';
import moment from 'moment-timezone';
import {
  ToastPosition,
  Timezone,
  DateFormat,
  MimeType,
  FileName,
  SyncType,
  ErpSystem,
  SyncMode,
} from './enums';
import {
  getToastPosition,
  getTimezone,
  getDateFormat,
  getMimeType,
  getFileName,
  getSyncType,
  getErpSystem,
  getSyncMode,
} from './utils';
import { getMappedWorkspaceId, getMappedCompanyCode } from '../helper/utils';
import { Company, Preferences } from './types';

const getCompanySettings = (pref: Preferences, companyName: string) => {
  const companies = Array.isArray(pref?.settings?.companies)
    ? pref.settings.companies
    : [];
  return companies.find((company: any) => company?.name === companyName) || {};
};

// Utility functions
export const getCurrentTimestamp = (): string => {
  return moment
    .tz(getTimezone(Timezone.ASIA_KOLKATA))
    .format(getDateFormat(DateFormat.TIMESTAMP));
};

export const buildHostname = (ipAddress?: string, port?: string): string => {
  if (!port) return '';
  return ipAddress ? `http://${ipAddress}:${port}` : `http://localhost:${port}`;
};

export const createFormData = (xmlData: string): FormData => {
  const blob = new Blob([xmlData], { type: getMimeType(MimeType.XML) });
  const formData = new FormData();
  formData.append('files', blob, getFileName(FileName.TALLY));
  return formData;
};

export const hasVoucherInCombinedData = (data: string): boolean => {
  return data && /<VOUCHER\b[^>]*>/.test(data);
};

export const updateAlterIds = async (
  workspaceId: string,
  companyNamePrev: string,
  companyGuidPrev: string
): Promise<void> => {
  const alterIdParams = {
    workspaceId,
    companyNamePrev,
    companyGuidPrev,
  };

  // @ts-ignore
  await window.electron.setAlterId1(alterIdParams);
  // @ts-ignore
  await window.electron.setAlterId2(alterIdParams);
  // @ts-ignore
  await window.electron.setAlterId3(alterIdParams);
};

export const updateAlterIdsForVouchers = async (
  workspaceId: string,
  companyNamePrev: string,
  companyGuidPrev: string
): Promise<void> => {
  const alterIdParams = {
    workspaceId,
    companyNamePrev,
    companyGuidPrev,
  };

  // @ts-ignore
  await window.electron.setAlterId4(alterIdParams);
  // @ts-ignore
  await window.electron.setAlterId5(alterIdParams);
  // // @ts-ignore
  // await window.electron.setDate();
  // // @ts-ignore
  // await window.electron.setDateVoucherProduct();
};

export const parseActiveCompanies = (
  response: string
): { name: string; guid: string } => {
  const parser = new DOMParser();
  const xml = parser.parseFromString(
    response,
    getMimeType(MimeType.XML) as DOMParserSupportedType
  );

  const guidElement = xml.querySelector('COLLECTION > COMPANY > GUID');
  const nameElement = xml.querySelector('COLLECTION > COMPANY > NAME');

  return {
    name: nameElement?.textContent || '',
    guid: guidElement?.textContent || '',
  };
};

export const isCompanyDifferent = (prefs: Preferences): boolean => {
  const { companyName, companyNamePrev } = prefs.settings || {};
  return (
    !isEmpty(companyNamePrev) &&
    !isUndefined(companyNamePrev) &&
    companyName !== companyNamePrev
  );
};

export const shouldShowConfirmation = (
  skipCompanyCheck: boolean,
  isManual: boolean,
  syncType: string,
  isDifferentCompany: boolean
): boolean => {
  return (
    !skipCompanyCheck &&
    (isManual || syncType === SyncMode.MANUAL_SYNC) &&
    isDifferentCompany
  );
};

export const getSelectedCompanyFromPreferences =
  async (): Promise<Company | null> => {
    // @ts-ignore
    const pref = await window.electron?.getPreferences();

    if (pref?.settings?.companyNamePrev) {
      return {
        name: pref.settings.companyNamePrev,
        guid: pref.settings.companyGuidPrev || '',
      };
    }
    return null;
  };

export const getActiveCompanyInfo = async (
  pref: Preferences
): Promise<{ name: string; guid: string }> => {
  const hostname = buildHostname(pref.settings?.ipAddress, pref.settings?.port);

  // @ts-ignore
  const response = await window.electron.getActiveCompanies({
    hostname,
    xmlReqData: tallyActiveCompanyRequestPayload,
  });

  return parseActiveCompanies(response);
};

export const updateCompanyPreferences = async (
  selectedCompany: Company | string
): Promise<void> => {
  // @ts-ignore
  const preference = await window.electron?.getPreferences();

  // @ts-ignore
  await window.electron?.setPreferences({
    ...preference,
    settings: {
      ...preference?.settings,
      companyName:
        typeof selectedCompany === 'string'
          ? selectedCompany
          : selectedCompany?.name || preference?.settings?.companyName,
      companyGuid:
        typeof selectedCompany === 'string'
          ? undefined
          : selectedCompany?.guid || preference?.settings?.companyGuid,
    },
  });
};

export const updatePreviousCompanyPreferences = async (
  finalSelectedCompany
): Promise<void> => {
  // @ts-ignore
  const preferences = await window.electron?.getPreferences();

  // @ts-ignore
  await window.electron?.setPreferences({
    ...preferences,
    settings: {
      ...preferences?.settings,
      companyNamePrev:
        preferences?.settings?.companyName || finalSelectedCompany?.name,
      companyGuidPrev:
        preferences?.settings?.companyGuid || finalSelectedCompany?.guid,
    },
  });
};

export const uploadErpFile = async (
  xmlData: string,
  pref: Preferences,
  successMessage: string,
  erpFileUploadAPI: any,
  erpSystemCode: string,
  companyCode: string,
  sellerWorkspaceId: string,
  selectedCompany?: Company
): Promise<void> => {
  const formData = createFormData(xmlData);

  // Use the currently syncing company from selectedCompanies, not companyNamePrev
  const companyName =
    selectedCompany?.name || pref?.settings?.companyName || '';
  const companyGuid =
    selectedCompany?.guid || pref?.settings?.companyGuid || '';
  const companyLabel = companyName || 'Company';

  // Get mapped workspaceId for the company
  const mappedWorkspaceId = await getMappedWorkspaceId(
    companyName,
    pref?.userData?.workspaceId || sellerWorkspaceId
  );
  const mappedCompanyCode = await getMappedCompanyCode(
    companyName,
    pref?.userData?.code || companyCode
  );

  await erpFileUploadAPI({
    params: {
      syncType: getSyncType(SyncType.AUTOMATIC),
      erpSystemCode: pref?.userData?.selectedErpType || erpSystemCode,
      companyCode: mappedCompanyCode,
    },
    workspaceId: mappedWorkspaceId,
    body: formData,
  })
    ?.unwrap()
    ?.then(async (res) => {
      console.log('ERP file upload response:', res);
      toast.success(`${successMessage} (${companyLabel})`);

      // Use the currently syncing company, not companyNamePrev from preferences
      await updateAlterIds(mappedWorkspaceId, companyName, companyGuid);
    });
};

export const uploadTrialBalance = async (
  xmlData: string,
  pref: Preferences,
  erpFileUploadAPI: any,
  erpSystemCode: string,
  companyCode: string,
  sellerWorkspaceId: string,
  selectedCompany?: Company
): Promise<void> => {
  if (!xmlData) {
    console.log('No trial balance data to upload');
    return;
  }

  const formData = createFormData(xmlData);

  // Use the currently syncing company from selectedCompanies, not companyNamePrev
  const companyName =
    selectedCompany?.name || pref?.settings?.companyName || '';
  const companyGuid =
    selectedCompany?.guid || pref?.settings?.companyGuid || '';
  const companyLabel = companyName || 'Company';

  // Get mapped workspaceId for the company
  const mappedWorkspaceId = await getMappedWorkspaceId(
    companyName,
    pref?.userData?.workspaceId || sellerWorkspaceId
  );
  const mappedCompanyCode = await getMappedCompanyCode(
    companyName,
    pref?.userData?.code || companyCode
  );

  await erpFileUploadAPI({
    params: {
      syncType: getSyncType(SyncType.AUTOMATIC),
      erpSystemCode: pref?.userData?.selectedErpType || erpSystemCode,
      companyCode: mappedCompanyCode,
    },
    workspaceId: mappedWorkspaceId,
    body: formData,
  })
    ?.unwrap()
    ?.then(async (res) => {
      console.log('Trial balance upload response:', res);
      toast.success(`Successfully synced Trial Balance (${companyLabel})`);

      // Use the currently syncing company, not companyNamePrev from preferences
      await updateAlterIds(mappedWorkspaceId, companyName, companyGuid);
    });
};

export const createVoucherUploadCallback = (
  pref: Preferences,
  erpFileUploadAPI: any,
  erpSystemCode: string,
  companyCode: string,
  sellerWorkspaceId: string,
  selectedCompany?: Company
) => {
  return async (data: string): Promise<void> => {
    const formData = createFormData(data);

    // Use the currently syncing company from selectedCompanies, not companyNamePrev
    const companyName =
      selectedCompany?.name || pref?.settings?.companyName || '';
    const companyGuid =
      selectedCompany?.guid || pref?.settings?.companyGuid || '';
    const companyLabel = companyName || 'Company';

    // Only show toast for voucher data, not trial balance data
    if (hasVoucherInCombinedData(data)) {
      toast.info('Initiated uploading Vouchers');
    }

    // Get mapped workspaceId for the company
    const mappedWorkspaceId = await getMappedWorkspaceId(
      companyName,
      pref?.userData?.workspaceId || sellerWorkspaceId
    );
    const mappedCompanyCode = await getMappedCompanyCode(
      companyName,
      pref?.userData?.code || companyCode
    );

    await erpFileUploadAPI({
      params: {
        syncType: getSyncType(SyncType.AUTOMATIC),
        erpSystemCode: pref?.userData?.selectedErpType || erpSystemCode,
        companyCode: mappedCompanyCode,
      },
      workspaceId: mappedWorkspaceId,
      body: formData,
    })
      ?.unwrap()
      ?.then(async (res) => {
        console.log('Voucher upload response:', res);
        if (hasVoucherInCombinedData(data)) {
          toast.success(`Successfully synced Invoices (${companyLabel})`);
        }

        // Use the currently syncing company, not companyNamePrev from preferences
        await updateAlterIds(mappedWorkspaceId, companyName, companyGuid);
      });
  };
};

export const handleCompanySelection = async (
  selectedCompany?: Company
): Promise<Company | null> => {
  if (!selectedCompany) {
    return await getSelectedCompanyFromPreferences();
  }
  return selectedCompany;
};

export const handleCompanyConfirmation = async (
  skipCompanyCheck: boolean,
  isManual: boolean,
  pref: Preferences,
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
      pref?.settings?.syncType,
      isDifferentCompany
    )
  ) {
    setActiveCompanyGUID(activeCompanyGUID);
    setActiveCompanyName(activeCompanyName);
    setShowSyncConfirmation({ open: true, type: 'importData' });
    return true; // Should stop execution
  }
  return false; // Should continue execution
};

export const handleInvoiceDocuments = async (
  pref: Preferences,
  fetchAndUploadLocalFiles: any
): Promise<void> => {
  if (pref?.settings?.isInvoicedDocuments) {
    await fetchAndUploadLocalFiles('INVOICE_INBOUND');
  }
};

export const handleProductsAndCustomers = async (
  pref: Preferences,
  config: any,
  selectedCompany: Company,
  erpFileUploadAPI: any,
  erpSystemCode: string,
  companyCode: string,
  sellerWorkspaceId: string
): Promise<void> => {
  // Get mapped workspaceId for the company
  const companyName =
    selectedCompany?.name || pref?.settings?.companyName || '';
  const companySettings = getCompanySettings(pref, companyName);
  const mappedWorkspaceId = await getMappedWorkspaceId(
    companyName,
    pref?.userData?.workspaceId || sellerWorkspaceId
  );

  const {
    combinedXmlDataProductsCustomers,
    validDataMap,
    trialBalanceResponse,
  } = await TallyAPIProductsCustomers({
    workspaceId: mappedWorkspaceId,
    config: {
      ...config,
      isVoucherProductMaster:
        companySettings?.isVoucherProductMaster ??
        pref?.settings?.isVoucherProductMaster,
      isVoucherCustomerMaster:
        companySettings?.isVoucherCustomerMaster ??
        pref?.settings?.isVoucherCustomerMaster,
    },
    selectedCompany: selectedCompany?.name,
    selectedCompanyGuid: selectedCompany?.guid || pref?.settings?.companyGuid,
  });

  if (
    !isNull(combinedXmlDataProductsCustomers) &&
    validDataMap &&
    Object.keys(validDataMap).length > 0 &&
    (((companySettings?.isProductMaster ?? pref?.settings?.isProductMaster) &&
      !(
        companySettings?.isVoucherProductMaster ??
        pref?.settings?.isVoucherProductMaster
      ) &&
      validDataMap.product) ||
      ((companySettings?.isCustomerMaster ??
        pref?.settings?.isCustomerMaster) &&
        !(
          companySettings?.isVoucherCustomerMaster ??
          pref?.settings?.isVoucherCustomerMaster
        ) &&
        validDataMap.customer))
  ) {
    let successMessage = '';
    if (validDataMap.product && validDataMap.customer) {
      successMessage = 'Successfully synced Products & Customers';
    } else if (validDataMap.product) {
      successMessage = 'Successfully synced Products';
    } else if (validDataMap.customer) {
      successMessage = 'Successfully synced Customers';
    }

    await uploadErpFile(
      combinedXmlDataProductsCustomers,
      pref,
      successMessage,
      erpFileUploadAPI,
      erpSystemCode,
      companyCode,
      sellerWorkspaceId,
      selectedCompany
    );
    if (validDataMap.customer) {
      // @ts-ignore
      const latestPref = await window.electron.getPreferences();
      // @ts-ignore
      await window.electron?.setPreferences({
        ...latestPref,
        settings: {
          ...(latestPref?.settings || {}),
          isTrialBalanceSynced: true,
        },
      });
    }
  }
};

export const handleVouchersWithProductsCustomers = async (
  pref: Preferences,
  config: any,
  selectedCompany: Company,
  erpFileUploadAPI: any,
  erpSystemCode: string,
  companyCode: string,
  sellerWorkspaceId: string
): Promise<void> => {
  // Get mapped workspaceId for the company
  const companyName =
    selectedCompany?.name || pref?.settings?.companyName || '';
  const companySettings = getCompanySettings(pref, companyName);
  const mappedWorkspaceId = await getMappedWorkspaceId(
    companyName,
    pref?.userData?.workspaceId || sellerWorkspaceId
  );
  const mappedCompanyCode = await getMappedCompanyCode(
    companyName,
    pref?.userData?.code || companyCode
  );

  const {
    combinedXmlDataVouchersProductsCustomers,
    validDataMaps,
    trialBalanceResponse,
  } = await TallyVouchersProductsCustomersAPI({
    workspaceId: mappedWorkspaceId,
    config,
    selectedCompany: selectedCompany?.name,
    selectedCompanyGuid: selectedCompany?.guid || pref?.settings?.companyGuid,
  });

  if (
    !isNull(combinedXmlDataVouchersProductsCustomers) &&
    validDataMaps &&
    Object.keys(validDataMaps).length > 0 &&
    (((companySettings?.isVoucherCustomerMaster ??
      pref?.settings?.isVoucherCustomerMaster) &&
      validDataMaps?.voucherCustomer) ||
      ((companySettings?.isVoucherProductMaster ??
        pref?.settings?.isVoucherProductMaster) &&
        validDataMaps?.voucherProduct))
  ) {
    let successMessage = '';
    const companyLabel =
      pref?.settings?.companyNamePrev ||
      pref?.settings?.companyName ||
      selectedCompany?.name ||
      'Company';
    if (validDataMaps?.voucherCustomer && validDataMaps?.voucherProduct) {
      successMessage = `Successfully synced Vouchers Customers and products (${companyLabel})`;
    } else if (validDataMaps?.voucherProduct) {
      successMessage = `Successfully synced Vouchers Products (${companyLabel})`;
    } else if (validDataMaps?.voucherCustomer) {
      successMessage = `Successfully synced Vouchers Customers (${companyLabel})`;
    }

    const formData = createFormData(combinedXmlDataVouchersProductsCustomers);
    await erpFileUploadAPI({
      params: {
        syncType: getSyncType(SyncType.AUTOMATIC),
        erpSystemCode: pref?.userData?.selectedErpType || erpSystemCode,
        companyCode: mappedCompanyCode,
      },
      workspaceId: mappedWorkspaceId,
      body: formData,
    })
      ?.unwrap()
      ?.then(async (res) => {
        console.log('Vouchers products-customers upload response:', res);
        toast.success(successMessage);

        // Use the currently syncing company, not companyNamePrev from preferences
        await updateAlterIdsForVouchers(
          mappedWorkspaceId,
          companyName,
          selectedCompany?.guid || pref?.settings?.companyGuid || ''
        );
      });
  }
};

export const handleTrialBalanceOnce = async (
  pref: Preferences,
  config: any,
  selectedCompany: Company,
  erpFileUploadAPI: any,
  erpSystemCode: string,
  companyCode: string,
  sellerWorkspaceId: string
): Promise<void> => {
  // Get mapped workspaceId for the company
  const companyName =
    selectedCompany?.name || pref?.settings?.companyName || '';
  const mappedWorkspaceId = await getMappedWorkspaceId(
    companyName,
    pref?.userData?.workspaceId || sellerWorkspaceId
  );
  const mappedCompanyCode = await getMappedCompanyCode(
    companyName,
    pref?.userData?.code || companyCode
  );

  const { combinedXmlDataTrialBalance, validDataMaps, trialBalanceResponse } =
    await TallyTrialBalanceAPIWrapper({
      workspaceId: mappedWorkspaceId,
      config,
      selectedCompany: selectedCompany?.name,
      selectedCompanyGuid: selectedCompany?.guid || pref?.settings?.companyGuid,
    });

  if (!isNull(combinedXmlDataTrialBalance)) {
    const successMessage = 'Successfully synced trial balance';

    const formData = createFormData(combinedXmlDataTrialBalance);
    await erpFileUploadAPI({
      params: {
        syncType: getSyncType(SyncType.AUTOMATIC),
        erpSystemCode: pref?.userData?.selectedErpType || erpSystemCode,
        companyCode: mappedCompanyCode,
      },
      workspaceId: mappedWorkspaceId,
      body: formData,
    })
      ?.unwrap()
      ?.then(async (res) => {
        console.log('Trail Balance upload response:', res);
        toast.success(successMessage);

        // Use the currently syncing company, not companyNamePrev from preferences
        await updateAlterIdsForVouchers(
          mappedWorkspaceId,
          companyName,
          selectedCompany?.guid || pref?.settings?.companyGuid || ''
        );
        // @ts-ignore
        const latestPref = await window.electron.getPreferences();
        // @ts-ignore
        await window.electron?.setPreferences({
          ...latestPref,
          settings: {
            ...(latestPref?.settings || {}),
            isTrialBalanceSynced: true,
          },
        });
      });
  }

  // Note: trialBalanceResponse is already included in combinedXmlDataTrialBalance
  // so we don't need to upload it separately to avoid duplicate uploads
};

export const handleVouchers = async (
  pref: Preferences,
  config: any,
  selectedCompany: Company,
  erpFileUploadAPI: any,
  erpSystemCode: string,
  companyCode: string,
  sellerWorkspaceId: string
): Promise<void> => {
  // Get mapped workspaceId for the company
  const companyName =
    selectedCompany?.name || pref?.settings?.companyName || '';
  const mappedWorkspaceId = await getMappedWorkspaceId(
    companyName,
    pref?.userData?.workspaceId || sellerWorkspaceId
  );

  const uploadVoucherDataCallback = createVoucherUploadCallback(
    pref,
    erpFileUploadAPI,
    erpSystemCode,
    companyCode,
    sellerWorkspaceId,
    selectedCompany
  );
  await TallyAPIVouchers({
    workspaceId: mappedWorkspaceId,
    config,
    selectedCompany: selectedCompany?.name,
    selectedCompanyGuid: selectedCompany?.guid || pref?.settings?.companyGuid,
    uploadVoucherDataCallback,
  });
};

export const handleManualSyncCompletion = async (
  isManual: boolean
): Promise<void> => {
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
};

export const handleNavigationAfterSync = (
  erpSystemCode: string,
  config: any,
  navigate: any,
  isManual?: boolean
): void => {
  if (
    erpSystemCode === getErpSystem(ErpSystem.TALLY) &&
    config.syncType === 'Automatic Sync' &&
    isManual === true
  ) {
    navigate('/home?screen=syncHistory');
  }
};
