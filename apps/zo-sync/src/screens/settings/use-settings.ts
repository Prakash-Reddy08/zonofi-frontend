import React, { useEffect, useState } from 'react';
import {
  dispatch,
  getSelectedErpType,
  getSettingsPreference,
  getWorkspace,
  getWorkspaceId,
  updatePreferences,
  useAppSelector,
  useErpFileUploadMutation,
  useGetErpColumnMappingMutation,
  useSyncWorkspaceMutation,
} from '@zonofi/sync-store';
import './settings.scss';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import moment from 'moment';
import { formatSyncDate, callSyncWorkspace } from '../helper/utils';
import { getCurrentTimestamp } from '../companies/sync-data-helpers';

export const migrateRootSettingsToCompanies = async () => {
  try {
    // @ts-ignore
    const pref = await window.electron?.getPreferences();
    if (!pref?.settings) return;

    const companies = Array.isArray(pref?.settings?.companies)
      ? pref.settings.companies
      : [];

    if (companies.length === 0) return;

    const currentCompany = companies.find(
      (company: any) => company?.isCurrent === true
    );
    const targetCompanyName = currentCompany?.name;

    const excludeFields = [
      'ipAddress',
      'port',
      'logRotation',
      'frequency',
      'syncType',
      'isTallyConnected',
      'companies',
      'selectedErpType',
      'appVersion',
      'defaultWorkspaceId',
      'inviteId',
    ];

    // Get all root-level settings to migrate
    const rootSettings: any = {};
    Object.keys(pref.settings).forEach((key) => {
      if (!excludeFields.includes(key) && pref.settings[key] !== undefined) {
        rootSettings[key] = pref.settings[key];
      }
    });

    // Migrate settings to companies array
    const migratedCompanies = companies.map((company: any) => {
      const isTargetCompany = company?.name === targetCompanyName;
      const existingMapping = company?.alterIds?.mapping || {};

      // Get alter IDs from root settings if they exist
      const alterIdsFromRoot: any = {};
      if (pref.settings.customerAlterId) {
        alterIdsFromRoot.temp_customer_alterid = pref.settings.customerAlterId;
        alterIdsFromRoot.customer_alterid = pref.settings.customerAlterId;
      }
      if (pref.settings.productAlterId) {
        alterIdsFromRoot.temp_product_alterid = pref.settings.productAlterId;
        alterIdsFromRoot.product_alterid = pref.settings.productAlterId;
      }
      if (pref.settings.voucherProductAlterID) {
        alterIdsFromRoot.temp_voucher_products_alterid =
          pref.settings.voucherProductAlterID;
        alterIdsFromRoot.voucher_product_alterid =
          pref.settings.voucherProductAlterID;
      }
      if (pref.settings.voucherAlterId) {
        alterIdsFromRoot.temp_vouchers_alterid = pref.settings.voucherAlterId;
        alterIdsFromRoot.voucher_alterid = pref.settings.voucherAlterId;
      }
      if (pref.settings.voucherCustomerAlterId) {
        alterIdsFromRoot.temp_voucher_customers_alterid =
          pref.settings.voucherCustomerAlterId;
        alterIdsFromRoot.voucher_customer_alterid =
          pref.settings.voucherCustomerAlterId;
      }

      const migratedCompany: any = { ...company };
      Object.keys(rootSettings).forEach((key) => {
        if (
          !key.includes('AlterId') &&
          !key.includes('AlterID') &&
          migratedCompany[key] === undefined
        ) {
          migratedCompany[key] = rootSettings[key];
        }
      });

      if (isTargetCompany && Object.keys(alterIdsFromRoot).length > 0) {
        migratedCompany.alterIds = {
          ...company?.alterIds,
          mapping: {
            ...existingMapping,
            ...alterIdsFromRoot,
          },
        };
      }

      return migratedCompany;
    });

    const cleanedSettings: any = {
      ...pref.settings,
      companies: migratedCompanies,
    };

    Object.keys(rootSettings).forEach((key) => {
      delete cleanedSettings[key];
    });
    // @ts-ignore
    await window.electron?.setPreferences({
      ...pref,
      settings: cleanedSettings,
    });
  } catch (error) {
    console.error('Error migrating root settings to companies:', error);
  }
};

export const useSettings = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const getSettingsConfig = useAppSelector(getSettingsPreference);
  const selectedErpType = useAppSelector(getSelectedErpType);
  const workspaceId = useAppSelector(getWorkspaceId);
  const companyCode = useAppSelector(getWorkspace)?.code; // Do not remove this line
  const [loading, setLoading] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [erpFileUploadAPI, erpFileUploadAPIResponse] =
    useErpFileUploadMutation();
  const [vouchersAlterId, setVouchersAlterId] = useState(null);
  const [productHideAlterId, setProductHideAlterId] = useState(null);
  const [voucherProductHideAlterId, setVoucherProductHideAlterId] =
    useState(null);
  const [customerHideAlterId, setCustomerHideAlterId] = useState(null);
  const [voucherCustomerHideAlterId, setVoucherCustomerHideAlterId] =
    useState(null);
  const [erpColumnMapping] = useGetErpColumnMappingMutation();
  const [syncWorkspace] = useSyncWorkspaceMutation();
  const [isAllMapped, setIsAllMapped] = useState(false);
  const [Mapped, setMapped] = useState(false);
  const [salesOrderDate, setSalesOrderDate] = useState(null);

  const [config, setConfig] = useState({
    ipAddress: '',
    port: '9000',
    syncType: '',
    frequency: process.env.NX_APP_ENV === 'PROD' ? '1' : '5',
    logRotation: 15,
    folderPath: '',
    salesFolderPath: '',
    invoicedFolderPath: '',
    invoicedFolderPathCustom: '',
    startDate: '',
    soDate: '',
    batchSize: 2000,
    isProductMaster: false,
    isSyncVoucherProductMaster: false,
    isSyncCustomerMaster: false,
    isVoucherCustomerMaster: false,
    isSyncVoucher: false,
    isInvoicedDocuments: false,
    isInvoicedDocumentCustom: false,
    isSalesOrder: false,
    taxMapping: '',
    isSyncCustomer: false,
    isSyncProducts: false,
    isSyncPriceList: false,
    isSyncInvoices: false,
    isSyncLedger: false,
    isSyncCfa: false,
    isSyncDivisions: false,
    isSyncTrialBalance: false,
    isSyncOrderInbound: false,
    isSyncDispatchInbound: false,
    isAll: false,
    soLastSynctAt: null,
    productAlterId: '0',
    voucherProductAlterID: '0',
    customerAlterId: '0',
    voucherAlterId: '0',
    voucherCustomerAlterId: '0',
    isTallyConnected: false,
    companyName: '',
    companyNamePrev: '',
    totalBatches: '0',
    uploadedBatches: '0',
  });
  const [isChanged, setChanged] = useState(false);
  const [startDate, setStartDate] = useState<Date | null>(
    config?.startDate ? moment(config.startDate, 'YYYYMMDD').toDate() : null
  );

  const [isCustomerMapped, setIsCustomerMapped] = useState(false);
  const [isProductMapped, setIsProductMapped] = useState(false);
  const [isLedgerMapped, setIsLedgerMapped] = useState(false);
  const [isInvoiceMapped, setIsInvoiceMapped] = useState(false);
  const [isPriceListMapped, setIsPriceListMapped] = useState(false);
  const [isCfaMapped, setIsCfaMapped] = useState(false);
  const [isDivisionMapped, setIsDivisionMapped] = useState(false);
  const [isTrialBalanceMapped, setIsTrialBalanceMapped] = useState(false);
  const [isOrderInboundMapped, setIsOrderInboundMapped] = useState(false);
  const [isDispatchInboundMapped, setisDispatchInboundMapped] = useState(false);

  const getDataFromPrefAndUpdateStore = async () => {
    try {
      // @ts-ignore
      const pref = await window.electron?.getPreferences();
      if (!pref) {
        console.error('Preferences could not be fetched');
        return;
      }

      console.log('Preferences Response:', pref);

      const effectiveErpType =
        pref?.userData?.selectedErpType ?? selectedErpType;
      const companies = Array.isArray(pref?.settings?.companies)
        ? pref.settings.companies
        : [];
      const currentCompany =
        companies.find((company: any) => company?.isCurrent === true) ||
        companies.find((company: any) => company?.name);
      const companyNameKey = currentCompany?.name || '';
      const companySettings =
        companies.find((company: any) => company?.name === companyNameKey) ||
        currentCompany ||
        {};
      const customCompanySettings =
        companies.find((company: any) => company?.companyType === 'CUSTOM') ||
        {};

      const soDate =
        effectiveErpType === 'CUSTOM'
          ? (customCompanySettings?.soDate ?? pref?.settings?.soDate)
          : (companySettings?.soDate ?? pref?.settings?.soDate);
      const soLastSynctAt =
        effectiveErpType === 'CUSTOM'
          ? (customCompanySettings?.soLastSynctAt ??
            pref?.settings?.soLastSynctAt)
          : (companySettings?.soLastSynctAt ?? pref?.settings?.soLastSynctAt);

      const productAlterIdValue =
        companySettings?.alterIds?.mapping?.product_alterid ??
        companySettings?.alterIds?.mapping?.temp_product_alterid;
      setProductHideAlterId(Number(productAlterIdValue) || null);

      const voucherProductsAlterIdValue =
        companySettings?.alterIds?.mapping?.voucher_product_alterid ??
        companySettings?.alterIds?.mapping?.temp_voucher_products_alterid;

      setVoucherProductHideAlterId(Number(voucherProductsAlterIdValue) || null);

      const customerAlterIdValue =
        companySettings?.alterIds?.mapping?.customer_alterid ??
        companySettings?.alterIds?.mapping?.temp_customer_alterid;

      setCustomerHideAlterId(Number(customerAlterIdValue) || null);
      const voucherCustomerAlterIdValue =
        companySettings?.alterIds?.mapping?.voucher_customer_alterid ??
        companySettings?.alterIds?.mapping?.temp_voucher_customers_alterid;
      setVoucherCustomerHideAlterId(
        Number(voucherCustomerAlterIdValue) || null
      );
      const vouchersAlterIdValue =
        companySettings?.alterIds?.mapping?.voucher_alterid ??
        companySettings?.alterIds?.mapping?.temp_vouchers_alterid;
      setVouchersAlterId(Number(vouchersAlterIdValue) || null);

      dispatch(
        updatePreferences({
          ipAddress: pref?.settings?.ipAddress,
          port: pref?.settings?.port || '9000',
          companies,
          defaultWorkspaceId: pref?.userData?.defaultWorkspaceId,
          startDate: companySettings?.startDate || pref?.settings?.startDate,
          soDate,
          folderPath:
            effectiveErpType === 'CUSTOM'
              ? (customCompanySettings?.folderPath ??
                pref?.settings?.folderPath)
              : pref?.settings?.folderPath,
          syncType:
            effectiveErpType === 'CUSTOM'
              ? (customCompanySettings?.syncType ?? pref?.settings?.syncType)
              : pref?.settings?.syncType,
          frequency:
            (effectiveErpType === 'CUSTOM'
              ? (customCompanySettings?.frequency ?? pref?.settings?.frequency)
              : (companySettings?.frequency ?? pref?.settings?.frequency)) ??
            (process.env.NX_APP_ENV === 'PROD' ? '1' : '5'),
          logRotation:
            (effectiveErpType === 'CUSTOM'
              ? (customCompanySettings?.logRotation ??
                pref?.settings?.logRotation)
              : (companySettings?.logRotation ??
                pref?.settings?.logRotation)) || 15,
          batchSize:
            companySettings?.batchSize ?? pref?.settings?.batchSize ?? 2000,
          isProductMaster:
            companySettings?.isProductMaster ?? pref?.settings?.isProductMaster,
          isSyncVoucherProductMaster:
            companySettings?.isSyncVoucherProductMaster ??
            pref?.settings?.isSyncVoucherProductMaster,
          isSyncCustomerMaster:
            companySettings?.isSyncCustomerMaster ??
            pref?.settings?.isSyncCustomerMaster,
          isVoucherCustomerMaster:
            companySettings?.isVoucherCustomerMaster ??
            pref?.settings?.isVoucherCustomerMaster,
          isSyncVoucher:
            companySettings?.isSyncVoucher ?? pref?.settings?.isSyncVoucher,
          isInvoicedDocuments:
            companySettings?.isInvoicedDocuments ??
            pref?.settings?.isInvoicedDocuments,
          isInvoicedDocumentCustom:
            customCompanySettings?.isInvoicedDocumentCustom ??
            pref?.settings?.isInvoicedDocumentCustom,
          isSalesOrder:
            effectiveErpType === 'CUSTOM'
              ? (customCompanySettings?.isSalesOrder ??
                pref?.settings?.isSalesOrder)
              : (companySettings?.isSalesOrder ?? pref?.settings?.isSalesOrder),
          soLastSynctAt,
          totalBatches:
            companySettings?.totalBatches ?? pref?.settings?.totalBatches,
          uploadedBatches:
            companySettings?.uploadedBatches ?? pref?.settings?.uploadedBatches,
          salesFolderPath:
            customCompanySettings?.salesFolderPath ??
            pref?.settings?.salesFolderPath,
          invoicedFolderPath:
            companySettings?.invoicedFolderPath ??
            pref?.settings?.invoicedFolderPath,
          invoicedFolderPathCustom:
            customCompanySettings?.invoicedFolderPathCustom ??
            pref?.settings?.invoicedFolderPathCustom,
          isSyncCustomer:
            customCompanySettings?.isSyncCustomer ??
            pref?.settings?.isSyncCustomer,
          isSyncProducts:
            customCompanySettings?.isSyncProducts ??
            pref?.settings?.isSyncProducts,
          isSyncPriceList:
            customCompanySettings?.isSyncPriceList ??
            pref?.settings?.isSyncPriceList,
          isSyncInvoices:
            customCompanySettings?.isSyncInvoices ??
            pref?.settings?.isSyncInvoices,
          isSyncLedger:
            customCompanySettings?.isSyncLedger ?? pref?.settings?.isSyncLedger,
          isSyncDivisions:
            customCompanySettings?.isSyncDivisions ??
            pref?.settings?.isSyncDivisions,
          isSyncTrialBalance:
            customCompanySettings?.isSyncTrialBalance ??
            pref?.settings?.isSyncTrialBalance,
          isSyncOrderInbound:
            customCompanySettings?.isSyncOrderInbound ??
            pref?.settings?.isSyncOrderInbound,
          isSyncDispatchInbound:
            customCompanySettings?.isSyncDispatchInbound ??
            pref?.settings?.isSyncDispatchInbound,
          isSyncCfa:
            customCompanySettings?.isSyncCfa ?? pref?.settings?.isSyncCfa,
          isAll: pref?.settings?.isAll,
          isTallyConnected: pref?.settings?.isTallyConnected,
          taxMapping: companySettings?.taxMapping || pref?.settings?.taxMapping,
          customerAlterId: customerAlterIdValue,
          productAlterId: productAlterIdValue,
          voucherProductAlterID: voucherProductsAlterIdValue,
          voucherAlterId: vouchersAlterIdValue,
          voucherCustomerAlterId: voucherCustomerAlterIdValue,
        })
      );
    } catch (error) {
      console.error('Error loading preferences:', error);
    }
  };

  const saveChangesNavigation = () => {
    if (selectedErpType === 'TALLY') {
      navigate('/home?screen=companies');
    } else {
      navigate('/home?screen=syncHistory');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let isSalesDateUpdated = false;
    //@ts-ignore
    const pref = await window.electron.getPreferences();
    const workspaceIdPref = pref?.userData?.workspaceId;

    try {
      //@ts-ignore
      if (window.electron?.getPreferences) {
        //@ts-ignore
        const pref = await window.electron.getPreferences();

        const companies = Array.isArray(pref?.settings?.companies)
          ? pref.settings.companies
          : [];
        const currentCompanyForCompare =
          companies.find((company: any) => company?.isCurrent === true) ||
          companies.find((company: any) => company?.isSelected) ||
          companies[0];
        const prefSoDate =
          currentCompanyForCompare?.soDate ?? pref?.settings?.soDate;
        if (config?.soDate !== prefSoDate) {
          isSalesDateUpdated = true;
        }
        const soDateValue = new Date(config.soDate).getTime();
        const soLastSynctAtValue = isSalesDateUpdated
          ? soDateValue
          : config?.soLastSynctAt;
        const configAny = config as any;
        const currentCompany =
          companies.find((company: any) => company?.isCurrent === true) ||
          companies.find((company: any) => company?.isSelected);
        const targetCompanyName = currentCompany?.name;
        const updatedCompanies = companies.map((company: any) => {
          const isTargetCompany = company?.name === targetCompanyName;
          const existingMapping = company?.alterIds?.mapping || {};
          const voucherProductsAlterIds = isTargetCompany
            ? {
                temp_voucher_products_alterid: config.voucherProductAlterID,
                voucher_product_alterid: config.voucherProductAlterID,
              }
            : {};
          const customerAlterIds = isTargetCompany
            ? {
                temp_customer_alterid: config.customerAlterId,
                customer_alterid: config.customerAlterId,
              }
            : {};
          const voucherAlterIds = isTargetCompany
            ? {
                temp_vouchers_alterid: config.voucherAlterId,
                voucher_alterid: config.voucherAlterId,
              }
            : {};
          const productAlterIds = isTargetCompany
            ? {
                temp_product_alterid: config.productAlterId,
                product_alterid: config.productAlterId,
              }
            : {};
          const voucherCustomerAlterIds = isTargetCompany
            ? {
                temp_voucher_customers_alterid: config.voucherCustomerAlterId,
                voucher_customer_alterid: config.voucherCustomerAlterId,
              }
            : {};

          return {
            ...company,
            startDate: config?.startDate,
            isSyncCustomerMaster: config?.isSyncCustomerMaster,
            isVoucherCustomerMaster: config?.isVoucherCustomerMaster,
            isProductMaster: config?.isProductMaster,
            isSyncVoucherProductMaster: config?.isSyncVoucherProductMaster,
            isInvoicedDocuments: config?.isInvoicedDocuments,
            isSalesOrder: config?.isSalesOrder,
            excludedProductCategories: configAny?.excludedProductCategories,
            taxMapping: config?.taxMapping || pref?.settings?.taxMapping,
            isSyncVoucher: config?.isSyncVoucher,
            invoicedFolderPath: config?.invoicedFolderPath,
            batchSize:
              config?.batchSize ??
              company?.batchSize ??
              pref?.settings?.batchSize ??
              2000,
            ...(isTargetCompany
              ? {
                  alterIds: {
                    ...company?.alterIds,
                    mapping: {
                      ...existingMapping,
                      ...voucherProductsAlterIds,
                      ...customerAlterIds,
                      ...voucherAlterIds,
                      ...productAlterIds,
                      ...voucherCustomerAlterIds,
                    },
                  },
                }
              : {}),
            ...(company?.isSelected
              ? {
                  soDate: soDateValue,
                  soLastSynctAt: soLastSynctAtValue,
                }
              : {}),
          };
        });

        const customCompanyIndex = updatedCompanies.findIndex(
          (company: any) => company?.companyType === 'CUSTOM'
        );
        const customCompanyData = {
          ...(customCompanyIndex >= 0
            ? updatedCompanies[customCompanyIndex]
            : {}),
          companyType: 'CUSTOM',
          folderPath: config?.folderPath,
          salesFolderPath: config?.salesFolderPath,
          invoicedFolderPathCustom: config?.invoicedFolderPathCustom,
          isInvoicedDocumentCustom: config?.isInvoicedDocumentCustom,
          isSyncCustomer: config?.isSyncCustomer,
          isSyncProducts: config?.isSyncProducts,
          isSyncPriceList: config?.isSyncPriceList,
          isSyncInvoices: config?.isSyncInvoices,
          isSyncLedger: config?.isSyncLedger,
          isSyncCfa: config?.isSyncCfa,
          isSyncDivisions: config?.isSyncDivisions,
          isSyncTrialBalance: config?.isSyncTrialBalance,
          isSyncOrderInbound: config?.isSyncOrderInbound,
          isSyncDispatchInbound: config?.isSyncDispatchInbound,
          isSalesOrder: config?.isSalesOrder,
          soDate: soDateValue,
          soLastSynctAt: config?.soLastSynctAt,
          logRotation: config?.logRotation,
          batchSize: config?.batchSize ?? pref?.settings?.batchSize ?? 2000,
        };

        if (customCompanyIndex >= 0) {
          updatedCompanies[customCompanyIndex] = customCompanyData;
        } else {
          updatedCompanies.push(customCompanyData);
        }

        const cleanedPref = { ...pref };
        delete cleanedPref.VOUCHERS_PRODUCTS_ALTERID;
        delete cleanedPref.TEMP_VOUCHERS_PRODUCTS_ALTERID;
        delete cleanedPref.CUSTOMER_ALTERID;
        delete cleanedPref.TEMP_CUSTOMER_ALTERID;
        delete cleanedPref.VOUCHERS_ALTERID;
        delete cleanedPref.TEMP_VOUCHERS_ALTERID;
        delete cleanedPref.PRODUCT_ALTERID;
        delete cleanedPref.TEMP_PRODUCT_ALTERID;
        delete cleanedPref.VOUCHERS_CUSTOMERS_ALTERID;
        delete cleanedPref.TEMP_VOUCHERS_CUSTOMERS_ALTERID;

        const {
          folderPath: _folderPath,
          salesFolderPath: _salesFolderPath,
          invoicedFolderPathCustom: _invoicedFolderPathCustom,
          isInvoicedDocumentCustom: _isInvoicedDocumentCustom,
          isSyncCustomer: _isSyncCustomer,
          isSyncProducts: _isSyncProducts,
          isSyncPriceList: _isSyncPriceList,
          isSyncInvoices: _isSyncInvoices,
          isSyncLedger: _isSyncLedger,
          isSyncCfa: _isSyncCfa,
          isSyncDivisions: _isSyncDivisions,
          isSyncTrialBalance: _isSyncTrialBalance,
          isSyncOrderInbound: _isSyncOrderInbound,
          isSyncDispatchInbound: _isSyncDispatchInbound,
          batchSize: _batchSize,
          ...customSettings
        } = cleanedPref?.settings || {};

        const appVersion =
          //@ts-ignore
          (await window.electron?.getAppVersion?.()) || '0.0.0';
        //@ts-ignore
        await window?.electron?.setPreferences({
          ...cleanedPref,
          // Voucher product, customer, voucher, and product alterIds are saved per company
          // Voucher product, customer, and voucher alterIds are saved per company
          // Voucher product, customer, voucher, product, and voucher customer alterIds are saved per company
          settings: {
            ...customSettings,
            companies: updatedCompanies,
            ipAddress: config?.ipAddress,
            port: config?.port,
            startDate: config?.startDate,
            soDate: new Date(config.soDate).getTime(),
            syncType: config?.syncType,
            frequency: config?.frequency,
            logRotation: config?.logRotation,
            selectedErpType,
            appVersion,
            defaultWorkspaceId: pref?.userData?.defaultWorkspaceId,
            inviteId: pref?.userData?.inviteId,
            isProductMaster: config?.isProductMaster,
            isSyncVoucherProductMaster: config?.isSyncVoucherProductMaster,
            isSyncCustomerMaster: config?.isSyncCustomerMaster,
            isVoucherCustomerMaster: config?.isVoucherCustomerMaster,
            isSyncVoucher: config?.isSyncVoucher,
            isInvoicedDocuments: config?.isInvoicedDocuments,
            isSalesOrder: config?.isSalesOrder,
            soLastSynctAt: isSalesDateUpdated
              ? new Date(config?.soDate).getTime()
              : config?.soLastSynctAt,
            totalBatches: config?.totalBatches,
            uploadedBatches: config?.uploadedBatches,
            invoicedFolderPath: config?.invoicedFolderPath,
            isSyncCfa: config?.isSyncCfa,
            isAll: config?.isAll,
            isTallyConnected: config?.isTallyConnected,
            taxMapping: config?.taxMapping || pref?.settings?.taxMapping,
          },
        });
      }

      //@ts-ignore
      const savedPref = await window.electron?.getPreferences();
      console.log('savedPref', savedPref);
      const savedCompanies = Array.isArray(savedPref?.settings?.companies)
        ? savedPref.settings.companies
        : [];
      const savedCurrentCompany =
        savedCompanies.find((company: any) => company?.isCurrent === true) ||
        savedCompanies.find((company: any) => company?.isSelected) ||
        savedCompanies[0];
      const savedStartDate = savedCurrentCompany?.startDate;

      if (
        savedPref?.userData?.selectedErpType === 'TALLY' &&
        !config?.startDate
      ) {
        toast.error('Sync date is required', {
          position: 'top-right',
          autoClose: 3000,
        });
        return;
      }

      if (workspaceIdPref) {
        await callSyncWorkspace(syncWorkspace, getCurrentTimestamp);
      }

      // @ts-ignore
      window.electron.initializeAutomaticSync();

      // @ts-ignore
      const preferences = await window.electron?.getPreferences();

      // @ts-ignore
      window.electron.setAlterId4({
        workspaceId: preferences?.userData?.workspaceId,
        companyNamePrev: preferences?.settings?.companyNamePrev,
      });

      getDataFromPrefAndUpdateStore();
      localStorage.setItem('settingsSaved', 'true');
      setChanged(false);
      saveChangesNavigation();
      toast.success('Changes Saved Successfully.', {
        position: 'top-right',
        autoClose: 3000,
      });
    } catch (error) {
      console.error('Error saving preferences:', error);
    }
  };

  const onChangeVal = (name, value) => {
    const temp = { ...config };
    temp[name] = value;
    setConfig({ ...temp });
    setChanged(true);
  };

  const handleSelectFolder = async () => {
    //@ts-ignore
    window.electron
      .selectFolder()
      .then((response) => {
        console.log('Raw API Response:', response);
        if (response?.success) {
          onChangeVal('folderPath', response?.folderPath);
        } else {
          console.log('Folder selection was canceled.');
        }
      })
      .catch((error) => {
        console.error('Error fetching companies:', error);
      });
  };

  const handleSalesSelectFolder = async () => {
    //@ts-ignore
    window.electron
      .selectSalesFolder()
      .then((response) => {
        console.log('Raw API Response2:', response);
        if (response?.success) {
          onChangeVal('salesFolderPath', response?.salesFolderPath);
        } else {
          console.log('Folder selection was canceled.');
        }
      })
      .catch((error) => {
        console.error('Error fetching companies:', error);
      });
  };

  const handleInvoicedFolderChange = async () => {
    //@ts-ignore
    window.electron
      .selectInvoicedFolder()
      .then((response) => {
        console.log('Raw API Response3:', response);
        if (response?.success) {
          onChangeVal('invoicedFolderPath', response?.invoicedFolderPath);
        } else {
          console.log('Folder selection was canceled.');
        }
      })
      .catch((error) => {
        console.error('Error fetching companies:', error);
      });
  };

  const handleInvoicedFolderChangeCustom = async () => {
    //@ts-ignore
    window.electron
      .selectInvoicedFolderCustom()
      .then((response) => {
        console.log('Raw API Response3:', response);
        if (response?.success) {
          onChangeVal(
            'invoicedFolderPathCustom',
            response?.invoicedFolderPathCustom
          );
        } else {
          console.log('Folder selection was canceled.');
        }
      })
      .catch((error) => {
        console.error('Error fetching companies:', error);
      });
  };

  const unmappedColumns: string[] = [
    !isProductMapped && 'Products',
    !isInvoiceMapped && 'Invoices',
    !isPriceListMapped && 'Price List',
    !isCustomerMapped && 'Customers',
    !isLedgerMapped && 'Ledgers',
    !isCfaMapped && 'CFA',
    !isDivisionMapped && 'Divisions',
    !isTrialBalanceMapped && 'Trial Balance',
    !isOrderInboundMapped && 'Order Inbound',
    !isDispatchInboundMapped && 'Dispatch Inbound',
  ].filter(Boolean) as string[];

  const handleCheckConfiguration = () => {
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
      'DISPATCH_INBOUND',
    ];

    Promise.allSettled(
      masters.map((master) =>
        erpColumnMapping({
          params: {
            master,
            workspaceId,
          },
        }).unwrap()
      )
    )
      .then((results) => {
        results.forEach((result, index) => {
          const master = masters[index];
          const isMapped =
            result.status === 'fulfilled' && result.value?.isMapped === true;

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
            case 'TRIALBALANCE_MASTER':
              setIsTrialBalanceMapped(isMapped);
              break;
            case 'ORDER_INBOUND':
              setIsOrderInboundMapped(isMapped);
              break;
            case 'DISPATCH_INBOUND':
              setisDispatchInboundMapped(isMapped);
              break;
            default:
              break;
          }
        });

        const allMapped = results.every(
          (r) => r.status === 'fulfilled' && r.value?.isMapped === true
        );
        setIsAllMapped(allMapped);
      })
      .catch((error) => {
        console.error('Error fetching column mappings:', error);
      });
  };

  const handleGoToWebApp = () => {
    const url = process.env.NX_APP_ENDPOINT || 'https://app-qa.zotok.ai/';
    window.open(url, '_blank');
  };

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
  }, [erpFileUploadAPIResponse]);

  useEffect(() => {
    setConfig({
      ipAddress: getSettingsConfig?.ipAddress,
      port: getSettingsConfig?.port || '9000',
      startDate: getSettingsConfig?.startDate,
      soDate: getSettingsConfig?.soDate,
      syncType: getSettingsConfig?.syncType,
      frequency:
        getSettingsConfig?.frequency ??
        (process.env.NX_APP_ENV === 'PROD' ? '1' : '5'),
      logRotation: getSettingsConfig?.logRotation || 15,
      folderPath: getSettingsConfig?.folderPath,
      batchSize: getSettingsConfig?.batchSize || 2000,
      isProductMaster: getSettingsConfig?.isProductMaster,
      isSyncVoucherProductMaster: getSettingsConfig?.isSyncVoucherProductMaster,
      isSyncCustomerMaster: getSettingsConfig?.isSyncCustomerMaster,
      isVoucherCustomerMaster: getSettingsConfig?.isVoucherCustomerMaster,
      isSyncVoucher: getSettingsConfig?.isSyncVoucher,
      isInvoicedDocuments: getSettingsConfig?.isInvoicedDocuments,
      isInvoicedDocumentCustom: getSettingsConfig?.isInvoicedDocumentCustom,
      isSalesOrder: getSettingsConfig?.isSalesOrder,
      soLastSynctAt: getSettingsConfig?.soLastSynctAt,
      totalBatches: getSettingsConfig?.totalBatches,
      uploadedBatches: getSettingsConfig?.uploadedBatches,
      salesFolderPath: getSettingsConfig?.salesFolderPath,
      invoicedFolderPath: getSettingsConfig?.invoicedFolderPath,
      invoicedFolderPathCustom: getSettingsConfig?.invoicedFolderPathCustom,
      isSyncCustomer: getSettingsConfig?.isSyncCustomer,
      isSyncProducts: getSettingsConfig?.isSyncProducts,
      isSyncPriceList: getSettingsConfig?.isSyncPriceList,
      isSyncInvoices: getSettingsConfig?.isSyncInvoices,
      isSyncLedger: getSettingsConfig?.isSyncLedger,
      isSyncDivisions: getSettingsConfig?.isSyncDivisions,
      isSyncTrialBalance: getSettingsConfig?.isSyncTrialBalance,
      isSyncOrderInbound: getSettingsConfig?.isSyncOrderInbound,
      isSyncDispatchInbound: getSettingsConfig?.isSyncDispatchInbound,
      isSyncCfa: getSettingsConfig?.isSyncCfa,
      isAll: getSettingsConfig?.isAll,
      customerAlterId: getSettingsConfig?.customerAlterId,
      productAlterId: getSettingsConfig?.productAlterId,
      voucherProductAlterID: getSettingsConfig?.voucherProductAlterID,
      voucherAlterId: getSettingsConfig?.voucherAlterId,
      voucherCustomerAlterId: getSettingsConfig?.voucherCustomerAlterId,
      isTallyConnected: getSettingsConfig?.isTallyConnected,
      companyName: getSettingsConfig?.companyName,
      companyNamePrev: getSettingsConfig?.companyNamePrev,
      taxMapping: getSettingsConfig?.taxMapping,
    });
  }, [getSettingsConfig, location?.pathname]);

  useEffect(() => {
    const fetchMappings = async () => {
      setLoading(true);
      try {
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
          'DISPATCH_INBOUND',
        ];

        const results = await Promise.allSettled(
          masters.map((master) =>
            erpColumnMapping({
              params: {
                master,
                workspaceId,
              },
            }).unwrap()
          )
        );

        results.forEach((result, index) => {
          const master = masters[index];
          const isMapped =
            result.status === 'fulfilled' && result.value?.isMapped === true;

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
            case 'TRIALBALANCE_MASTER':
              setIsTrialBalanceMapped(isMapped);
              break;
            case 'ORDER_INBOUND':
              setIsOrderInboundMapped(isMapped);
              break;
            case 'DISPATCH_INBOUND':
              setisDispatchInboundMapped(isMapped);
              break;
            default:
              break;
          }
        });

        const allMapped = results.every(
          (r) => r.status === 'fulfilled' && r.value?.isMapped === true
        );
        setIsAllMapped(allMapped);
        // handleCheckConfiguration();
      } catch (error) {
        console.error('Error fetching column mappings:', error);
      } finally {
        setLoading(false);
      }
    };

    if (workspaceId && selectedErpType === 'CUSTOM') {
      fetchMappings();
    }
  }, [workspaceId, selectedErpType]);

  useEffect(() => {
    if (isAllMapped) {
      setMapped(true);
      console.log(true);
    } else {
      setMapped(false);
      console.log('falseeee');
    }
  }, [isAllMapped]);

  useEffect(() => {
    getDataFromPrefAndUpdateStore();
  }, [workspaceId, location?.pathname]);

  // useEffect(() => {
  //   if (!config.isSyncCustomerMaster) {
  //     setConfig((prev) => ({
  //       ...prev,
  //       isVoucherCustomerMaster: false,
  //     }));
  //   }
  // }, [config?.isSyncCustomerMaster]);

  // useEffect(() => {
  //   if (!config.isProductMaster) {
  //     setConfig((prev) => ({
  //       ...prev,
  //       isSyncVoucherProductMaster: false,
  //     }));
  //   }
  // }, [config?.isProductMaster]);

  useEffect(() => {
    if (!config?.isSyncVoucher) {
      setConfig((prev) => ({
        ...prev,
        isInvoicedDocuments: false,
      }));
    }
  }, [config?.isSyncVoucher]);

  useEffect(() => {
    if (config?.soDate) {
      const dateObj =
        typeof config.soDate === 'number'
          ? new Date(config.soDate)
          : moment(config.soDate).toDate();
      setSalesOrderDate(dateObj);
    } else if (config?.soLastSynctAt && !config?.soDate) {
      const dateObj =
        typeof config.soLastSynctAt === 'number'
          ? new Date(config.soLastSynctAt)
          : moment(config.soLastSynctAt).toDate();
      setSalesOrderDate(dateObj);
    }
  }, [config?.soDate, config?.soLastSynctAt]);

  useEffect(() => {
    if (config?.startDate) {
      setStartDate(moment(config.startDate, 'YYYYMMDD').toDate());
    }
  }, [config?.startDate]);

  return {
    getSettingsConfig,
    selectedErpType,
    workspaceId,
    companyCode,
    erpFileUploadAPIResponse,
    unmappedColumns,
    loading,
    isSyncing,
    erpFileUploadAPI,
    vouchersAlterId,
    productHideAlterId,
    voucherProductHideAlterId,
    customerHideAlterId,
    voucherCustomerHideAlterId,
    erpColumnMapping,
    isAllMapped,
    Mapped,
    config,
    isChanged,
    startDate,
    isCustomerMapped,
    isProductMapped,
    isLedgerMapped,
    isInvoiceMapped,
    isPriceListMapped,
    isCfaMapped,
    isDivisionMapped,
    isTrialBalanceMapped,
    isOrderInboundMapped,
    isDispatchInboundMapped,
    getDataFromPrefAndUpdateStore,
    saveChangesNavigation,
    handleSubmit,
    onChangeVal,
    handleSelectFolder,
    handleSalesSelectFolder,
    handleInvoicedFolderChange,
    handleInvoicedFolderChangeCustom,
    handleCheckConfiguration,
    handleGoToWebApp,
    setConfig,
    setMapped,
    setIsCustomerMapped,
    setIsProductMapped,
    setIsLedgerMapped,
    setIsInvoiceMapped,
    setIsPriceListMapped,
    setStartDate,
    salesOrderDate,
    setSalesOrderDate,
  };
};
