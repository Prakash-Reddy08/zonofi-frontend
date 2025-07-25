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
import { Company, SyncConfirmation, Preferences, SalesOrder } from './types';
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
  const { fetchAndUploadLocalFiles, isSyncing: isUploadSyncing } =
    useUploadFiles();
  const erpSystemCode = useAppSelector(getSelectedErpType);
  const [erpFileUploadAPI] = useErpFileUploadMutation();
  const [salesOrderApi] = useGetSalesOrdersMutation();
  const [resetAlterId] = useResetAlterIdMutation();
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
    fromButton?: boolean
  ): Promise<void> => {
    console.log(`SyncData called at ${getCurrentTimestamp()} IST`);
    setIsSyncing(true);

    try {
      // @ts-ignore
      const pref = await window.electron?.getPreferences();

      if (!selectedCompany && !pref?.settings?.companyName) {
        try {
          const { name, guid } = await getActiveCompanyInfo(pref);
          if (name && guid) {
            // @ts-ignore
            await window.electron?.setPreferences({
              ...pref,
              settings: {
                ...pref?.settings,
                companyName: name,
                companyGuid: guid,
              },
            });
            // @ts-ignore
            pref.settings = (await window.electron?.getPreferences()).settings;
            selectedCompany = { name, guid };
          } else {
            setIsSyncing(false);
            return;
          }
        } catch (error) {
          setIsSyncing(false);
          return;
        }
      }

      if (!pref?.settings?.companyGuidPrev && fromButton) {
        const companyName = pref?.settings?.companyName;
        setCompanyNameFromPref(companyName);
        setShowCompanyGuidDialog(true);
        setIsSyncing(false);
        return;
      }

      const finalSelectedCompany = await handleCompanySelection(
        selectedCompany
      );

      // Check if the selected company is disconnected
      const disconnectedCompanies = pref?.settings?.disconnectedCompanies || [];
      const isDisconnectedCompany =
        finalSelectedCompany &&
        disconnectedCompanies.some(
          (company) => company.guid === finalSelectedCompany.guid
        );

      if (isDisconnectedCompany) {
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

      // @ts-ignore
      await window.electron?.logCompany(activeCompanyName);
      await updatePreviousCompanyPreferences();

      await handleInvoiceDocuments(pref, fetchAndUploadLocalFiles);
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
      await handleManualSyncCompletion(isManual);
      handleNavigationAfterSync(erpSystemCode, config, navigate, isManual);
    } catch (error) {
      console.error('Error in API calls or combining XML data:', error);
    } finally {
      setIsSyncing(false);
    }
  };

  // Main sync order function
  const SyncOrder = async (
    isManual?: boolean,
    skipCompanyCheck?: boolean,
    selectedCompany?: Company,
    fromButton?: boolean
  ): Promise<void> => {
    console.log(`SyncOrder called at ${getCurrentTimestamp()} IST sync_Order`);

    try {
      // @ts-ignore
      const configOrder = await window.electron?.getPreferences();

      if (!selectedCompany && !configOrder?.settings?.companyName) {
        try {
          const { name, guid } = await getActiveCompanyInfo(configOrder);
          if (name && guid) {
            // @ts-ignore
            await window.electron?.setPreferences({
              ...configOrder,
              settings: {
                ...configOrder?.settings,
                companyName: name,
                companyGuid: guid,
              },
            });
            configOrder.settings = // @ts-ignore
              (await window.electron?.getPreferences()).settings;
            selectedCompany = { name, guid };
          } else {
            toast.error(
              'No active company found in Tally. Please ensure Tally is running and a company is open.'
            );
            setIsSyncing(false);
            return;
          }
        } catch (error) {
          setIsSyncing(false);
          return;
        }
      }

      if (!configOrder?.settings?.companyGuidPrev && fromButton) {
        const companyName = configOrder?.settings?.companyName;
        setCompanyNameFromPref(companyName);
        setShowCompanyGuidDialog(true);
        setIsSyncing(false);
        return;
      }

      validateSalesOrderSettings(configOrder);

      const finalSelectedCompany = await handleCompanySelection(
        selectedCompany
      );

      // Check if the selected company is disconnected
      const disconnectedCompanies =
        configOrder?.settings?.disconnectedCompanies || [];
      const isDisconnectedCompany =
        finalSelectedCompany &&
        disconnectedCompanies.some(
          (company) => company.guid === finalSelectedCompany.guid
        );

      if (isDisconnectedCompany) {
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
      const latestAuditLogDate = prefs?.settings?.latestAuditLogDate;
      const salesOrderDate = prefs?.settings?.salesOrderDate;
      const epochTime = latestAuditLogDate || salesOrderDate;

      const ordersArray = await fetchSalesOrders(
        configOrder,
        prefs,
        epochTime,
        salesOrderApi,
        sellerWorkspaceId
      );
      console.log('after sales order call');

      await updateLatestAuditLogDate(ordersArray, prefs);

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

  // Confirmation handlers
  const confirmCompany = async (
    activeCompanyGUID: string,
    checkCompanyName: string,
    selectedCompany: Company
  ): Promise<void> => {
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
      await SyncOrder(true, true, selectedCompany);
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
        // @ts-ignore
        toast.error('Failed to reset alter ID. Please try again.');
      }
    }
  };

  const handleCancelSync = async (): Promise<void> => {
    setShowSyncConfirmation({ open: false, type: 'order' });
    setIsSyncing(false);
    setOrderLoading(false);
  };

  const handleCompanyGuidDialogConfirm = async (): Promise<void> => {
    setShowCompanyGuidDialog(false);
    await SyncData(true, false, null, false);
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
    confirmCompany,
    setShowSyncConfirmation,
    handleCancelSync,
    handleCompanyGuidDialogConfirm,
    handleCompanyGuidDialogCancel,
  };
};
