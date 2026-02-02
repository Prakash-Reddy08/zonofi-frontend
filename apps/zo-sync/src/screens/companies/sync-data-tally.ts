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
  useUpdateErpSyncAdvancedSettingsMutation,
  ErpSyncSettingsResponse,
  useLazyGetSyncWorkspaceQuery,
  useSyncWorkspaceMutation,
} from '@zonofi/sync-store';
import { useState } from 'react';
import { useUploadFiles } from '../helper/presignedUrl';
import { callSyncWorkspace } from '../helper/utils';
import { useNavigate } from 'react-router-dom';
import { Company, SyncConfirmation, Preferences, SalesOrder } from './types';
import { formatSyncDateForPreferences } from '@zonofi/sync-components';
import { useCompanies } from './useCompanies';
import {
  getCurrentTimestamp,
  buildHostname,
  getActiveCompanyInfo,
  updateCompanyPreferences,
  updatePreviousCompanyPreferences,
  handleCompanySelection,
  handleCompanyConfirmation,
  handleInvoiceDocuments,
  handleProductsAndCustomers,
  handleVouchersWithProductsCustomers,
  handleTrialBalanceOnce,
  handleVouchers,
  handleManualSyncCompletion,
  handleNavigationAfterSync,
  isCompanyDifferent,
} from './sync-data-helpers';
import {
  validateSalesOrderSettings,
  handleOrderCompanyConfirmation,
  updateOrderPreferences,
  fetchSalesOrders,
  updateLatestAuditLogDate,
  filterCancelledOrders,
  processOrders,
  saveSalesOrders,
} from './sync-order-helpers';

export const useSyncData = () => {
  // State management
  const [checkCompanyGUID, setActiveCompanyGUID] = useState<string | null>(
    null
  );
  const [checkCompanyName, setActiveCompanyName] = useState<string | null>(
    null
  );
  const [showSyncConfirmation, setShowSyncConfirmation] =
    useState<SyncConfirmation>({
      open: false,
      type: 'order',
    });
  const [showCompanyGuidDialog, setShowCompanyGuidDialog] = useState(false);
  const [companyNameFromPref, setCompanyNameFromPref] = useState('');
  const [orderLoading, setOrderLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  // Hooks and selectors
  const {
    fetchAndUploadLocalFiles,
    uploadLogFiles,
    isSyncing: isUploadSyncing,
  } = useUploadFiles();
  const { fetchCompaniesData } = useCompanies();
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const [erpFileUploadAPI] = useErpFileUploadMutation();
  const [salesOrderApi] = useGetSalesOrdersMutation();
  const [resetAlterId] = useResetAlterIdMutation();
  const [updateErpSyncAdvancedSettings] =
    useUpdateErpSyncAdvancedSettingsMutation();
  const [getSyncWorkspace] = useLazyGetSyncWorkspaceQuery();
  const [syncWorkspace] = useSyncWorkspaceMutation();
  const companyCode = useAppSelector(getWorkspace)?.code;
  const userData = useAppSelector(getUserData);
  const sellerWorkspaceId = userData.workspaceId;
  const workspaceId = useAppSelector(getWorkspaceId);
  const config = useAppSelector(getSettingsPreference);
  const navigate = useNavigate();

  // Main sync data function
  const SyncData = async (
    isManual?: boolean,
    skipCompanyCheck?: boolean,
    selectedCompany?: Company,
    fromButton?: boolean,
    batchMode: boolean = false
  ): Promise<void> => {
    console.log(`SyncData called at ${getCurrentTimestamp()} IST`);
    if (!batchMode) {
      setIsSyncing(true);
    }

    try {
      // @ts-ignore
      const pref = await window.electron?.getPreferences();
      const workspaceId = pref?.userData?.workspaceId;

      if (workspaceId) {
        const syncResponse = await getSyncWorkspace({
          params: {
            sellerWorkspaceId: workspaceId,
          },
        }).unwrap();

        if (syncResponse?.deletionStatus === 'IN_PROGRESS') {
          console.log('Deletion is in progress, aborting sync');
          setIsSyncing(false);
          return;
        }

        if (syncResponse?.syncDate) {
          const { formattedDate } = formatSyncDateForPreferences(
            syncResponse.syncDate
          );

          const updatedPreferences = {
            ...pref,
            settings: {
              ...(pref?.settings || {}),
              startDate: formattedDate,
            },
          };

          // @ts-ignore
          await window.electron
            .setPreferences(updatedPreferences)
            .then(() =>
              console.log('startDate saved in preferences:', formattedDate)
            )
            .catch((err) =>
              console.error('Failed to update startDate in preferences:', err)
            );
        }
      }
    } catch (error) {
      console.error('Error checking deletion status:', error);
    }

    try {
      try {
        // @ts-ignore
        const pref = await window.electron?.getPreferences();
        const erpSyncSettingsResponse = await updateErpSyncAdvancedSettings({
          params: {
            sellerWorkspaceId: pref?.userData?.workspaceId || '',
          },
        });

        if ('data' in erpSyncSettingsResponse && erpSyncSettingsResponse.data) {
          const responseData: ErpSyncSettingsResponse =
            erpSyncSettingsResponse.data;
          // @ts-ignore
          const pref = await window.electron?.getPreferences();
          // @ts-ignore
          await window.electron?.setPreferences({
            ...pref,
            settings: {
              ...pref?.settings,
              excludedProductCategories:
                responseData.excludedProductCategories || '',
            },
          });
        }
      } catch (apiError) {
        console.error('Error updating ERP sync settings:', apiError);
      }

      // Fetch companies data before sync
      await fetchCompaniesData();

      // @ts-ignore
      const pref = await window.electron?.getPreferences();

      const companiesPrefList = Array.isArray(pref?.settings?.companies)
        ? (pref?.settings?.companies as Company[])
        : [];
      const selectedCompanyNames = companiesPrefList
        .filter((company: any) => company?.isSelected)
        .map((company: any) => company?.name)
        .filter(Boolean);

      if (!batchMode && !selectedCompany && selectedCompanyNames.length > 0) {
        for (const name of selectedCompanyNames) {
          const companyEntry =
            companiesPrefList.find((company) => company.name === name) || null;
          await SyncData(
            isManual,
            skipCompanyCheck,
            companyEntry,
            fromButton,
            true
          );
        }
        return;
      }

      if (!batchMode) {
        if (!pref?.settings?.companyNamePrev && !isManual) {
          console.log('No connected company to auto sync');
          setIsSyncing(false);
          return;
        }

        if (!pref?.settings?.companyNamePrev && fromButton) {
          const companyName = pref?.settings?.companyName;
          setCompanyNameFromPref(companyName);
          setShowCompanyGuidDialog(true);
          setIsSyncing(false);
          return;
        }
      }

      const finalSelectedCompany =
        await handleCompanySelection(selectedCompany);

      // Check if the selected company is disconnected
      const allCompanies = Array.isArray(pref?.settings?.companies)
        ? pref.settings.companies
        : [];
      const selectedCompanyData = allCompanies.find(
        (company) =>
          company.guid === finalSelectedCompany?.guid &&
          company.name === finalSelectedCompany?.name
      );
      const isDisconnectedCompany =
        finalSelectedCompany && selectedCompanyData?.isDisconnected === true;

      if (!batchMode && isDisconnectedCompany) {
        console.log('Selected company is disconnected, skipping sync');
        setIsSyncing(false);
        return;
      }

      const { name: activeCompanyName, guid: activeCompanyGUID } =
        await getActiveCompanyInfo(pref);
      console.log('Active Company GUID syncData:', activeCompanyGUID);

      await updateCompanyPreferences(finalSelectedCompany);

      // @ts-ignore
      const prefs = await window.electron?.getPreferences();
      const isDifferentCompany = isCompanyDifferent(prefs);

      if (!batchMode) {
        const shouldStop = await handleCompanyConfirmation(
          skipCompanyCheck,
          isManual,
          pref,
          activeCompanyName,
          activeCompanyGUID,
          isDifferentCompany,
          setActiveCompanyGUID,
          setActiveCompanyName,
          setShowSyncConfirmation
        );

        if (shouldStop) return;
      }

      // @ts-ignore
      await window.electron?.logCompany(activeCompanyName);
      await updatePreviousCompanyPreferences(finalSelectedCompany);
      // @ts-ignore
      const updatedPref = await window.electron?.getPreferences();

      const isTrialBalanceSynced = updatedPref?.settings?.isTrialBalanceSynced;
      const companyNamePrev = updatedPref?.settings?.companyNamePrev;
      const companies = Array.isArray(updatedPref?.settings?.companies)
        ? updatedPref.settings.companies
        : [];
      const companySettings =
        companies.find((company: any) => company?.name === companyNamePrev) ||
        {};
      const CUSTOMER_ALTERID =
        companySettings?.alterIds?.mapping?.customer_alterid ??
        companySettings?.alterIds?.mapping?.temp_customer_alterid;
      if (
        isTrialBalanceSynced !== true &&
        updatedPref?.settings?.isCustomerMaster === true &&
        CUSTOMER_ALTERID > 0
      ) {
        await handleTrialBalanceOnce(
          updatedPref,
          config,
          finalSelectedCompany,
          erpFileUploadAPI,
          erpSystemCode,
          companyCode,
          sellerWorkspaceId
        );
      }

      await handleProductsAndCustomers(
        pref,
        config,
        finalSelectedCompany,
        erpFileUploadAPI,
        erpSystemCode,
        companyCode,
        sellerWorkspaceId
      );
      await handleVouchersWithProductsCustomers(
        pref,
        config,
        finalSelectedCompany,
        erpFileUploadAPI,
        erpSystemCode,
        companyCode,
        sellerWorkspaceId
      );
      await handleVouchers(
        pref,
        config,
        finalSelectedCompany,
        erpFileUploadAPI,
        erpSystemCode,
        companyCode,
        sellerWorkspaceId
      );
      await handleInvoiceDocuments(pref, fetchAndUploadLocalFiles);
      await handleManualSyncCompletion(isManual);
      handleNavigationAfterSync(erpSystemCode, config, navigate, isManual);
      // Upload log files
      await uploadLogFiles();

      try {
        // @ts-ignore
        const pref = await window.electron?.getPreferences();
        // @ts-ignore
        await window.electron?.setPreferences({
          ...pref,
          settings: {
            ...(pref?.settings || {}),
            syncComplete: true,
          },
        });
        console.log('Sync complete flag saved to preferences');
      } catch (prefError) {
        console.error('Failed to save syncComplete to preferences:', prefError);
      }

      await callSyncWorkspace(syncWorkspace, getCurrentTimestamp);
    } catch (error) {
      console.error('Error in API calls or combining XML data:', error);
      // Upload log files
      await uploadLogFiles();
    } finally {
      if (!batchMode) {
        setIsSyncing(false);
      }
    }
  };

  // Main sync order function
  const SyncOrder = async (
    isManual?: boolean,
    skipCompanyCheck?: boolean,
    selectedCompany?: Company,
    fromButton?: boolean,
    batchMode: boolean = false
  ): Promise<void> => {
    console.log(`SyncOrder called at ${getCurrentTimestamp()} IST sync_Order`);

    try {
      // Fetch companies data before sync
      await fetchCompaniesData();

      // @ts-ignore
      const configOrder = await window.electron?.getPreferences();

      const orderCompaniesPrefList = Array.isArray(
        configOrder?.settings?.companies
      )
        ? (configOrder?.settings?.companies as Company[])
        : [];
      const selectedCompanyNames = orderCompaniesPrefList
        .filter((company: any) => company?.isSelected)
        .map((company: any) => company?.name)
        .filter(Boolean);

      if (!batchMode && !selectedCompany && selectedCompanyNames.length > 0) {
        for (const name of selectedCompanyNames) {
          const companyEntry =
            orderCompaniesPrefList.find((company) => company.name === name) ||
            null;
          await SyncOrder(
            isManual,
            skipCompanyCheck,
            companyEntry,
            fromButton,
            true
          );
        }
        return;
      }

      if (!batchMode && !configOrder?.settings?.companyNamePrev && !isManual) {
        console.log('No connected company to auto sync orders');
        setIsSyncing(false);
        return;
      }

      // For manual sync, show dialog if no previous company GUID
      if (!batchMode && !configOrder?.settings?.companyNamePrev && fromButton) {
        const companyName = configOrder?.settings?.companyName;
        setCompanyNameFromPref(companyName);
        setShowCompanyGuidDialog(true);
        setIsSyncing(false);
        return;
      }

      const finalSelectedCompany =
        await handleCompanySelection(selectedCompany);

      const companyNameForOrdersValidation =
        finalSelectedCompany?.name ||
        configOrder?.settings?.companyNamePrev ||
        configOrder?.settings?.companyName ||
        '';
      validateSalesOrderSettings(configOrder, companyNameForOrdersValidation);

      // Check if the selected company is disconnected
      const companies = Array.isArray(configOrder?.settings?.companies)
        ? configOrder.settings.companies
        : [];
      const selectedCompanyData = companies.find(
        (company) =>
          company.guid === finalSelectedCompany?.guid &&
          company.name === finalSelectedCompany?.name
      );
      const isDisconnectedCompany =
        finalSelectedCompany && selectedCompanyData?.isDisconnected === true;

      if (!batchMode && isDisconnectedCompany) {
        console.log('Selected company is disconnected, skipping sync');
        setIsSyncing(false);
        return;
      }

      const { name: activeCompanyName, guid: activeCompanyGUID } =
        await getActiveCompanyInfo(configOrder);
      console.log('Active Company GUID syncData:', activeCompanyGUID);

      // Set current company info
      // @ts-ignore
      await window.electron?.setPreferences({
        ...configOrder,
        settings: {
          ...configOrder?.settings,
          companyName: finalSelectedCompany?.name,
        },
      });

      // @ts-ignore
      const prefs = await window.electron?.getPreferences();
      const isDifferentCompany = isCompanyDifferent(prefs);

      if (!batchMode) {
        const shouldStop = await handleOrderCompanyConfirmation(
          skipCompanyCheck,
          isManual,
          prefs,
          activeCompanyName,
          activeCompanyGUID,
          isDifferentCompany,
          setActiveCompanyGUID,
          setActiveCompanyName,
          setShowSyncConfirmation
        );

        if (shouldStop) return;
      }

      // @ts-ignore
      await window.electron?.logCompany(activeCompanyName);

      // @ts-ignore
      const preferences = await window.electron?.getPreferences();
      await updateOrderPreferences(preferences, isManual);

      if (!config?.port) return;
      setOrderLoading(true);

      const hostname = buildHostname(
        configOrder?.settings?.ipAddress,
        configOrder?.settings?.port
      );

      // Fetch sales orders
      const orderCompaniesPref = Array.isArray(prefs?.settings?.companies)
        ? prefs.settings.companies
        : [];
      const companyNameForOrders =
        finalSelectedCompany?.name ||
        prefs?.settings?.companyNamePrev ||
        prefs?.settings?.companyName ||
        '';
      const companyOrderPrefs =
        orderCompaniesPref.find(
          (company: any) => company?.name === companyNameForOrders
        ) || {};
      const latestAuditLogDate =
        companyOrderPrefs?.latestAuditLogDate ||
        prefs?.settings?.latestAuditLogDate;
      const salesOrderDate =
        companyOrderPrefs?.salesOrderDate || prefs?.settings?.salesOrderDate;
      const epochTime = latestAuditLogDate || salesOrderDate;

      const ordersArray = await fetchSalesOrders(
        configOrder,
        prefs,
        epochTime,
        salesOrderApi,
        sellerWorkspaceId
      );
      await updateLatestAuditLogDate(ordersArray, prefs, companyNameForOrders);

      const updatedJson = await filterCancelledOrders(
        ordersArray,
        finalSelectedCompany,
        hostname,
        isManual
      );
      await processOrders(
        updatedJson,
        finalSelectedCompany,
        hostname,
        isManual
      );

      console.log('updated json', updatedJson);
      await saveSalesOrders(updatedJson);
      if (ordersArray.length > 0) {
        toast.success('Successfully synced orders');
      } else {
        toast.error('No orders to sync');
      }

      if (isManual) {
        await updatePreviousCompanyPreferences(finalSelectedCompany);
      }

      // Upload log files
      await uploadLogFiles();
      await callSyncWorkspace(syncWorkspace, getCurrentTimestamp);
      setOrderLoading(false);
    } catch (error) {
      console.error('Error in SyncOrder:', error);

      // Upload log files
      await uploadLogFiles();

      setOrderLoading(false);
    }
  };

  // Confirmation handlers
  // const confirmCompany = async (
  //   activeCompanyGUID: string,
  //   checkCompanyName: string,
  //   selectedCompany: Company
  // ): Promise<void> => {
  //   if (!activeCompanyGUID) {
  //     console.error('Active Company GUID is missing!');
  //     return;
  //   }

  //   console.log('check company', checkCompanyName);

  //   // @ts-ignore
  //   const pref = await window.electron?.getPreferences();
  //   // @ts-ignore
  //   await window.electron?.logCompany(checkCompanyName);

  //   setShowSyncConfirmation({ open: false, type: 'order' });

  //   if (showSyncConfirmation.type === 'order') {
  //     await SyncOrder(true, true, selectedCompany);
  //   } else {
  //     try {
  //       const response = await resetAlterId({
  //         params: {
  //           companyCode: companyCode || pref?.userData?.code,
  //         },
  //       });

  //       if (response) {
  //         await SyncData(true, true, selectedCompany);
  //       }
  //     } catch (error) {
  //       console.error('Error resetting alter ID:', error);
  //       // @ts-ignore
  //       toast.error('Failed to reset alter ID. Please try again.');
  //     }
  //   }
  // };

  const handleCancelSync = async (): Promise<void> => {
    setShowSyncConfirmation({ open: false, type: 'order' });
    setIsSyncing(false);
    setOrderLoading(false);
  };

  const handleCompanyGuidDialogConfirm = async (): Promise<void> => {
    setShowCompanyGuidDialog(false);
    await SyncData(true, false, null);
  };

  const handleCompanyGuidDialogCancel = (): void => {
    setShowCompanyGuidDialog(false);
    setIsSyncing(false);
  };

  return {
    SyncData,
    SyncOrder,
    Syncing: isSyncing,
    isSyncing: isUploadSyncing,
    checkCompanyGUID,
    checkCompanyName,
    orderLoading,
    showSyncConfirmation,
    showCompanyGuidDialog,
    companyNameFromPref,
    // confirmCompany,
    setShowSyncConfirmation,
    handleCancelSync,
    handleCompanyGuidDialogConfirm,
    handleCompanyGuidDialogCancel,
  };
};
