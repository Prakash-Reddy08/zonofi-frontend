import { isEmpty, isNull, isUndefined } from 'lodash';
import {
  tallyActiveCompanyRequestPayload,
  TallyAPIProductsCustomers,
  TallyAPIVouchers,
  TallyVouchersProductsCustomersAPI,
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

// Get the current company from the companies array
export const getCurrentCompanyFromArray = (
  pref: Preferences
): Company | null => {
  const companies = Array.isArray(pref?.settings?.companies)
    ? pref.settings.companies
    : [];

  const currentCompany = companies.find(
    (company: any) => company?.isCurrent === true
  );
  if (currentCompany && currentCompany.name && currentCompany.guid) {
    return {
      name: currentCompany.name,
      guid: currentCompany.guid,
    };
  }

  return null;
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

export const updateAlterIds = async (workspaceId: string): Promise<void> => {
  // @ts-ignore
  await window.electron.setAlterId1({ workspaceId });
  // @ts-ignore
  await window.electron.setAlterId2({ workspaceId });
  // @ts-ignore
  await window.electron.setAlterId3({ workspaceId });
};

export const updateAlterIdsForVouchers = async (
  workspaceId: string
): Promise<void> => {
  // @ts-ignore
  await window.electron.setAlterId4({ workspaceId });
  // @ts-ignore
  await window.electron.setAlterId5({ workspaceId });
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

export const isCompanyDifferent = (
  prefs: Preferences,
  currentCompany: Company | null
): boolean => {
  // Compare current company with the one marked as current in companies array
  if (!currentCompany) {
    return false;
  }
  const currentCompanyFromArray = getCurrentCompanyFromArray(prefs);
  if (!currentCompanyFromArray) {
    return false;
  }
  return currentCompany.name !== currentCompanyFromArray.name;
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

    // Get current company from companies array
    return getCurrentCompanyFromArray(pref);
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

  const companies = Array.isArray(preference?.settings?.companies)
    ? preference.settings.companies
    : [];

  // If selectedCompany is a Company object, mark it as current in the array
  let updatedCompanies = companies;
  if (
    typeof selectedCompany !== 'string' &&
    selectedCompany?.name &&
    selectedCompany?.guid
  ) {
    updatedCompanies = companies.map((company: any) => {
      if (
        company?.name === selectedCompany.name &&
        company?.guid === selectedCompany.guid
      ) {
        return { ...company, isCurrent: true };
      }
      return { ...company, isCurrent: false };
    });
  }

  // @ts-ignore
  await window.electron?.setPreferences({
    ...preference,
    settings: {
      ...preference?.settings,
      companies: updatedCompanies,
    },
  });
};

export const updatePreviousCompanyPreferences = async (
  finalSelectedCompany: Company
): Promise<void> => {
  // Update the companies array to mark the current company
  // @ts-ignore
  const preferences = await window.electron?.getPreferences();

  const companies = Array.isArray(preferences?.settings?.companies)
    ? preferences.settings.companies
    : [];

  // Mark all companies as not current, then mark the syncing company as current
  // Also reset batch counts for the synced company (sync completed)
  const updatedCompanies = companies.map((company: any) => {
    if (
      company?.name === finalSelectedCompany?.name &&
      company?.guid === finalSelectedCompany?.guid
    ) {
      return {
        ...company,
        isCurrent: true,
        hasSyncedOnce: true,
        // Reset batch counts after sync completes
        totalBatches: 0,
        uploadedBatches: 0,
      };
    }
    return { ...company, isCurrent: false };
  });

  // @ts-ignore
  await window.electron?.setPreferences({
    ...preferences,
    settings: {
      ...preferences?.settings,
      companies: updatedCompanies,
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

  // Use the currently syncing company from selectedCompanies
  const currentCompanyFromArray = getCurrentCompanyFromArray(pref);
  const companyName =
    selectedCompany?.name || currentCompanyFromArray?.name || '';
  const companyGuid =
    selectedCompany?.guid || currentCompanyFromArray?.guid || '';
  const companyLabel = companyName || 'Company';

  // Get workspaceId from the companies array for the currently syncing company
  const companySettings = getCompanySettings(pref, companyName);
  const companyWorkspaceId = companySettings?.workSpaceId;

  // Get mapped workspaceId for the company
  const mappedWorkspaceId = await getMappedWorkspaceId(
    companyName,
    companyWorkspaceId || pref?.userData?.workspaceId || sellerWorkspaceId
  );
  const mappedCompanyCode = await getMappedCompanyCode(
    companyName,
    companySettings?.companyCode || pref?.userData?.code || companyCode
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

      // Use the currently syncing company
      await updateAlterIds(mappedWorkspaceId);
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

  // Use the currently syncing company from selectedCompanies
  const currentCompanyFromArray = getCurrentCompanyFromArray(pref);
  const companyName =
    selectedCompany?.name || currentCompanyFromArray?.name || '';
  const companyGuid =
    selectedCompany?.guid || currentCompanyFromArray?.guid || '';
  const companyLabel = companyName || 'Company';

  // Get workspaceId from the companies array for the currently syncing company
  const companySettings = getCompanySettings(pref, companyName);
  const companyWorkspaceId = companySettings?.workSpaceId;

  // Get mapped workspaceId for the company
  const mappedWorkspaceId = await getMappedWorkspaceId(
    companyName,
    companyWorkspaceId || pref?.userData?.workspaceId || sellerWorkspaceId
  );
  const mappedCompanyCode = await getMappedCompanyCode(
    companyName,
    companySettings?.companyCode || pref?.userData?.code || companyCode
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

      // Use the currently syncing company
      await updateAlterIds(mappedWorkspaceId);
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

    // Use the currently syncing company
    const currentCompanyFromArray = getCurrentCompanyFromArray(pref);
    const companyName =
      selectedCompany?.name || currentCompanyFromArray?.name || '';
    const companyGuid =
      selectedCompany?.guid || currentCompanyFromArray?.guid || '';
    const companyLabel = companyName || 'Company';

    // Only show toast for voucher data, not trial balance data
    if (hasVoucherInCombinedData(data)) {
      toast.info('Initiated uploading Vouchers');
    }

    // Get workspaceId from the companies array for the currently syncing company
    const companySettings = getCompanySettings(pref, companyName);
    const companyWorkspaceId = companySettings?.workSpaceId;

    // Get mapped workspaceId for the company
    const mappedWorkspaceId = await getMappedWorkspaceId(
      companyName,
      companyWorkspaceId || pref?.userData?.workspaceId || sellerWorkspaceId
    );
    const mappedCompanyCode = await getMappedCompanyCode(
      companyName,
      companySettings?.companyCode || pref?.userData?.code || companyCode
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

        // Use the currently syncing company
        await updateAlterIds(mappedWorkspaceId);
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
  const currentCompanyFromArray = getCurrentCompanyFromArray(pref);
  const companyName =
    selectedCompany?.name || currentCompanyFromArray?.name || '';
  const companySettings = getCompanySettings(pref, companyName);
  const companyWorkspaceId = companySettings?.workSpaceId;
  const mappedWorkspaceId = await getMappedWorkspaceId(
    companyName,
    companyWorkspaceId || pref?.userData?.workspaceId || sellerWorkspaceId
  );

  const {
    combinedXmlDataProductsCustomers,
    validDataMap,
    trialBalanceResponse,
  } = await TallyAPIProductsCustomers({
    workspaceId: mappedWorkspaceId,
    config: {
      ...config,
      isSyncVoucherProductMaster:
        companySettings?.isSyncVoucherProductMaster ??
        pref?.settings?.isSyncVoucherProductMaster,
      isVoucherCustomerMaster:
        companySettings?.isVoucherCustomerMaster ??
        pref?.settings?.isVoucherCustomerMaster,
    },
    selectedCompany: selectedCompany?.name,
    selectedCompanyGuid:
      selectedCompany?.guid || currentCompanyFromArray?.guid || '',
  });

  if (
    !isNull(combinedXmlDataProductsCustomers) &&
    validDataMap &&
    Object.keys(validDataMap).length > 0 &&
    (((companySettings?.isProductMaster ?? pref?.settings?.isProductMaster) &&
      !(
        companySettings?.isSyncVoucherProductMaster ??
        pref?.settings?.isSyncVoucherProductMaster
      ) &&
      validDataMap.product) ||
      ((companySettings?.isSyncCustomerMaster ??
        pref?.settings?.isSyncCustomerMaster) &&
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
  const currentCompanyFromArray = getCurrentCompanyFromArray(pref);
  const companyName =
    selectedCompany?.name || currentCompanyFromArray?.name || '';
  const companySettings = getCompanySettings(pref, companyName);
  const companyWorkspaceId = companySettings?.workSpaceId;
  const mappedWorkspaceId = await getMappedWorkspaceId(
    companyName,
    companyWorkspaceId || pref?.userData?.workspaceId || sellerWorkspaceId
  );
  const mappedCompanyCode = await getMappedCompanyCode(
    companyName,
    companySettings?.companyCode || pref?.userData?.code || companyCode
  );

  const {
    combinedXmlDataVouchersProductsCustomers,
    validDataMaps,
    trialBalanceResponse,
  } = await TallyVouchersProductsCustomersAPI({
    workspaceId: mappedWorkspaceId,
    config,
    selectedCompany: selectedCompany?.name,
    selectedCompanyGuid:
      selectedCompany?.guid || currentCompanyFromArray?.guid || '',
  });

  if (
    !isNull(combinedXmlDataVouchersProductsCustomers) &&
    validDataMaps &&
    Object.keys(validDataMaps).length > 0 &&
    (((companySettings?.isVoucherCustomerMaster ??
      pref?.settings?.isVoucherCustomerMaster) &&
      validDataMaps?.voucherCustomer) ||
      ((companySettings?.isSyncVoucherProductMaster ??
        pref?.settings?.isSyncVoucherProductMaster) &&
        validDataMaps?.voucherProduct))
  ) {
    let successMessage = '';
    const currentCompanyFromArray = getCurrentCompanyFromArray(pref);
    const companyLabel =
      selectedCompany?.name || currentCompanyFromArray?.name || 'Company';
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

        // Use the currently syncing company
        await updateAlterIdsForVouchers(mappedWorkspaceId);
      });
  }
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
  const currentCompanyFromArray = getCurrentCompanyFromArray(pref);
  const companyName =
    selectedCompany?.name || currentCompanyFromArray?.name || '';
  const companySettings = getCompanySettings(pref, companyName);
  const companyWorkspaceId = companySettings?.workSpaceId;
  const mappedWorkspaceId = await getMappedWorkspaceId(
    companyName,
    companyWorkspaceId || pref?.userData?.workspaceId || sellerWorkspaceId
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
    selectedCompanyGuid:
      selectedCompany?.guid || currentCompanyFromArray?.guid || '',
    uploadVoucherDataCallback,
  });
};

export const handleManualSyncCompletion = async (
  isManual: boolean
): Promise<void> => {
  // No longer needed - companyName is already set during sync
  return;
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
