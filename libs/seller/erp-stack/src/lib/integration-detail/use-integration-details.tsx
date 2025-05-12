import React, { useEffect, useMemo, useState } from 'react';
import { IntegrationCardProps } from '../integration-cards/integration-cards';
import {
  AppListCodes,
  dispatch,
  ErrorVariants,
  getWorkspace,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useErpFileUploadMutation,
  useInstallAppMutation,
  useUninstallAppMutation,
} from '@zonofi/seller-rtk-store';
import { getDocumentAsync } from '@zonofi/shared';
interface UseIntegrationDetailProps {
  availableIntegrations: Omit<
    IntegrationCardProps,
    'onInstall' | 'onViewDetails'
  >[];
  handleBack: () => void;
  id: AppListCodes;
  appId?: string;
}
const allowedExtensions = ['application/xml'];
export const useIntegrationDetail = ({
  availableIntegrations,
  id,
  handleBack,
  appId,
}: UseIntegrationDetailProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;

  const [activeTab, setActiveTab] = useState(0);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [erpFileUploadAPI] = useErpFileUploadMutation();
  const [uploadedFile, setUploadedFile] = useState<File>();
  const [isDragOver, setIsDragOver] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [installAppAPI, installAppAPIResponse] = useInstallAppMutation();
  const [unInstallAppAPI, unInstallAppAPIResponse] = useUninstallAppMutation();

  const integration = availableIntegrations.find((item) => item.id === id);

  const metadata = useMemo(() => {
    switch (id) {
      case AppListCodes.ZOTOKAPIS:
        return {
          deploymentType: 'API & Integrations',
          publishedDate: 'Feb 26, 2020',
          version: 'v 1.20',
          category: 'Dev',
          pricing: 'Free',
          compatibleEditions: 'Starter & Pro',
        };
      case AppListCodes.TALLY:
      case AppListCodes.CUSTOM:
        return {
          deploymentType: 'Windows app',
          publishedDate: 'Feb 26, 2020',
          version: 'v 1.20',
          category: 'Sales & Marketing',
          pricing: 'Free',
          compatibleEditions: 'Starter & Pro',
        };
      default:
        return {
          deploymentType: 'Desktop app',
          publishedDate: 'Feb 26, 2020',
          version: 'v 1.0',
          category: 'Integration',
          pricing: 'Free',
          compatibleEditions: 'Starter & Pro',
        };
    }
  }, [id]);

  const openFileSelector = () => {
    getDocumentAsync({
      type: allowedExtensions.join(','),
      multiple: false,
    })
      .then(handleFileResult)
      .catch(console.log);
  };
  const onFileUpload = (uploadedFile: File) => {
    const formData = new FormData();
    formData.append('files', uploadedFile, `customer-${uploadedFile?.name}`);

    erpFileUploadAPI({
      workspaceId,
      params: {
        syncType: 'Manual',
        erpSystemCode: 'TALLY',
        companyCode: workspaceCode,
        isBulkUpload: false,
      },
      body: formData,
    });
  };
  const handleFileResult = (result: any) => {
    const file = result?.output?.[0]?.file;

    if (!file) return;

    if (!allowedExtensions.includes(file.type)) {
      showErrorToast(`Invalid file type uploaded`);
      return;
    }

    setUploadedFile(file);
  };
  const showErrorToast = (msg: string) => {
    dispatch(
      showToast({
        canDisplay: true,
        message: msg,
        responseStatus: 'Upload failed!',
        type: ErrorVariants.DANGER,
      })
    );
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    handleFileResult({ output: [{ file }] });
  };
  const handleGoBack = () => {
    handleBack();
  };

  const handleInstall = () => {
    setIsInstallModalOpen(true);
  };

  const handleConfirmInstall = () => {
    if (!appId) return;
    installAppAPI({
      body: {
        appId: appId || '',
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const handleCancelInstall = () => {
    setIsInstallModalOpen(false);
  };

  const handleSuccessDone = () => {
    setIsSuccessModalOpen(false);
    // handleBack();
  };
  const onUninstall = () => {
    if (!appId) return;
    unInstallAppAPI({
      body: {
        appId: appId || '',
        sellerWorkspaceId: workspaceId,
      },
    });
  };
  const getDescription = () => {
    switch (id) {
      case AppListCodes.ZOTOKAPIS:
        return (
          <p className="primary-font-regular">
            Manage and generate secure API keys to connect your applications
            with the Zōtok platform. Control access levels, monitor usage, and
            integrate seamlessly with orders, invoices, payments, and customer
            data APIs. Easily create, revoke, or rotate keys to ensure safe and
            reliable connectivity for your business.
          </p>
        );
      case AppListCodes.TALLY:
        return (
          <>
            <p className="primary-font-semibold">
              The Tally sync platform that helps you connect your data
              seamlessly with Zotok.
            </p>
            <p className="primary-font-regular">
              Sync your Tally data effortlessly with Zotok's smart integration.
              Our TDL-based solution keeps your business in sync by
              automatically pushing orders, invoices, payments, ledgers, and
              customer details from Tally to the Zotok web app. This ensures
              your accounts and operations are always up to date, reducing
              manual work and errors. Get started by connecting your Tally with
              Zotok for smooth and real-time data flow.
            </p>
            <div className="key-features primary-font-regular">
              <p className="primary-font-semibold">Key features:</p>
              <ul>
                <li>
                  Sync sales and purchase orders from Tally to your Zotok
                  dashboard
                </li>
                <li>
                  Automatically push invoices and payment records for real-time
                  tracking
                </li>
                <li>
                  Keep your customer and supplier databases updated across both
                  platforms
                </li>
                <li>
                  Sync ledger balances and transactions to maintain financial
                  accuracy
                </li>
                <li>
                  Save time with automated, scheduled syncs—no manual exports
                  needed
                </li>
              </ul>
            </div>
          </>
        );
      default:
        return (
          <p className="primary-font-regular">{integration?.description}</p>
        );
    }
  };

  const tabOptions = (() => {
    if (
      id === AppListCodes.ZOTOKAPIS ||
      id === AppListCodes.ZOSYNC ||
      id === AppListCodes.TALLY
    ) {
      return [{ tabName: 'Details' }];
    }
    return [];
  })();

  useEffect(() => {
    if (installAppAPIResponse?.isSuccess) {
      setIsInstallModalOpen(false);
      setIsSuccessModalOpen(true);
      setInstalled(true);
    }
  }, [installAppAPIResponse]);
  useEffect(() => {
    if (unInstallAppAPIResponse?.isSuccess) {
      setInstalled(false);
    }
  }, [unInstallAppAPIResponse]);
  return {
    integration,
    metadata,
    activeTab,
    setActiveTab,
    tabOptions,
    handleGoBack,
    handleInstall,
    getDescription,
    isInstallModalOpen,
    isSuccessModalOpen,
    handleConfirmInstall,
    handleCancelInstall,
    handleSuccessDone,
    openFileSelector,
    onFileUpload,
    handleDrop,
    isDragOver,
    setIsDragOver,
    installed,
    installAppAPIResponse,
    onUninstall,
    unInstallAppAPIResponse,
  };
};
