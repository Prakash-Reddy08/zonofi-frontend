import React, { useEffect, useMemo, useState } from 'react';
import { IntegrationCardProps } from '../integration-cards/integration-cards';
import {
  AppListCodes,
  AppTabList,
  dispatch,
  ErpSystemsAppEnum,
  ErrorVariants,
  GetAppsListResponse,
  getWorkspace,
  getWorkspaceId,
  MasterEnum,
  showToast,
  useAppSelector,
  useChangeApiKeyStatusMutation,
  useDeleteApiKeyMutation,
  useErpFileUploadMutation,
  useGenerateCredentialsMutation,
  useGenerateSFTPPasswordMutation,
  useInstallAppMutation,
  useLazyGetCredentialsQuery,
  useLazyGetSFTPCredentialsQuery,
  useUninstallAppMutation,
  useUploadPdfTemplateMutation,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, getDocumentAsync, SHARED_SVGS } from '@zonofi/shared';
import { useNavigate, useSearchParams } from 'react-router-dom';
import moment from 'moment';
import { KebabMenu, ZoAvatar, ZoTooltip } from '@zonofi/zo-components';
import { capitalize } from 'lodash';
import { TypeOptions } from 'react-toastify';
import { triggerToast } from '@zonofi/seller-design-system';
interface UseIntegrationDetailProps {
  availableIntegrations: Omit<
    IntegrationCardProps,
    'onInstall' | 'onViewDetails'
  >[];
  handleBack: () => void;
  id: AppListCodes;
  appId?: string;
  isInstallView?: boolean;
  navigateToDataSyncTab?: () => void;
  navigateToAppsTab?: () => void;
  appListData?: AppTabList[];
}

interface WebhookConfigDrawerState {
  isOpen: boolean;
  clientId: string;
  clientSecret: string;
}

export const useIntegrationDetail = ({
  availableIntegrations,
  id,
  handleBack,
  appId,
  isInstallView,
  navigateToDataSyncTab,
  navigateToAppsTab,
  appListData,
}: UseIntegrationDetailProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;
  const navigate = useNavigate();
  const [_, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(0);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [erpFileUploadAPI, erpFileUploadAPIResponse] =
    useErpFileUploadMutation();
  const [getCredentials, getCredentialsResponse] = useLazyGetCredentialsQuery();
  const [generateCredentials, generateCredentialsResponse] =
    useGenerateCredentialsMutation();
  const [deleteApiKey, deleteApiKeyResponse] = useDeleteApiKeyMutation();
  const [changeApiKeyStatus, changeApiKeyStatusResponse] =
    useChangeApiKeyStatusMutation();
  const [installed, setInstalled] = useState(isInstallView);
  const [installAppAPI, installAppAPIResponse] = useInstallAppMutation();
  const [unInstallAppAPI, unInstallAppAPIResponse] = useUninstallAppMutation();
  const [openConfigSettings, setOpenConfigSettings] = useState(false);
  const [openTallyConfigSettings, setOpenTallyConfigSettings] = useState(false);
  const [selectedMaster, setSelectedMaster] = useState<MasterEnum>();
  const [uploadPdfApi, uploadPdfApiResponse] = useUploadPdfTemplateMutation();
  const [isPreview, setIsPreview] = useState(false);
  const [showPdfParser, setShowPdfParser] = useState(false);
  const [showSFTPCredentialsDrawer, setShowSFTPCredentialsDrawer] =
    useState(false);
  const [copiedTableCredential, setCopiedTableCredential] = useState('');
  const [getSFTPCredentialsAPI, getSFTPCredentialsAPIResponse] =
    useLazyGetSFTPCredentialsQuery();
  const [generateSFTPPasswordAPI, generateSFTPPasswordAPIResponse] =
    useGenerateSFTPPasswordMutation();
  const [webhookConfigDrawerState, setWebhookConfigDrawerState] =
    useState<WebhookConfigDrawerState>({
      isOpen: false,
      clientId: '',
      clientSecret: '',
    });
  const integration = availableIntegrations.find((item) => item?.id === id);

  const metadata = useMemo(() => {
    let attributes = appListData?.find((app) => app?.code === id)?.attributes;
    if (!attributes && id === AppListCodes.ZOSYNC) {
      attributes = appListData?.find(
        (app) => app?.code === AppListCodes.CUSTOM
      )?.attributes;
    }
    return {
      deploymentType: attributes?.deployment_type || '-',
      publishedDate: attributes?.published_date || '-',
      version: attributes?.version || '-',
      category: attributes?.category || '-',
      pricing: attributes?.pricing || '-',
      compatibleEditions: attributes?.compatible_editions || '-',
    };
  }, [id, appListData]);

  const onFileUpload = (uploadedFile: File, option?: MasterEnum) => {
    const formData = new FormData();
    if (id === AppListCodes.TALLY) {
      formData.append('files', uploadedFile);
    } else {
      formData.append('files', uploadedFile, `${option}-${uploadedFile?.name}`);
    }
    if (option) {
      setSelectedMaster(option);
    }
    erpFileUploadAPI({
      workspaceId,
      params: {
        syncType: 'Manual',
        erpSystemCode: id === AppListCodes.TALLY ? 'TALLY' : 'CUSTOM',
        companyCode: workspaceCode,
      },
      body: formData,
    });
  };
  const handleGoBack = () => {
    handleBack();
  };

  const handleInstall = () => {
    setIsInstallModalOpen(true);
  };
  const onOpenPdfPreview = (type: string) => {
    setSearchParams(
      {
        pdfType: type,
      },
      { replace: true }
    );
    setShowPdfParser(true);
    setIsPreview(true);
  };
  const handleConfirmInstall = () => {
    console.log(appId);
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

  const onDownloadZosync = () => {
    const url = appListData?.find((app) => app?.code === AppListCodes.CUSTOM)
      ?.attributes?.download?.[0]?.link;
    if (url) {
      window.open(url, '_blank');
    }
  };
  const handleSuccessDone = () => {
    setIsSuccessModalOpen(false);
    handleBack();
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

  const onClickGenerateSftpCredentials = () => {
    // if (
    //   getSFTPCredentialsAPIResponse?.isError ||
    //   !getSFTPCredentialsAPIResponse?.data
    // ) {
    //   generateSFTPPasswordAPI({
    //     params: {
    //       sellerWorkspaceId: workspaceId,
    //     },
    //   });
    // } else {
    setShowSFTPCredentialsDrawer(true);
    // }
  };

  const triggerToastMessage = ({
    message,
    type,
  }: {
    message: string;
    type: TypeOptions;
  }) => {
    triggerToast({
      title: message,
      options: {
        type,
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        position: 'top-center',
        theme: 'dark',
        closeButton: false,
        className: 'primary-font-regular seller-font-size-regular',
        style: {
          width: 'fit-content',
          minWidth: 'unset',
          maxWidth: '100%',
          height: 'fit-content',
          minHeight: 'unset',
          maxHeight: '100%',
        },
        icon(props) {
          return props.type === 'success' ? (
            <SHARED_SVGS.VerificationSuccess />
          ) : (
            <SHARED_SVGS.ErrorIconRed />
          );
        },
      },
      showDefault: true,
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
      case AppListCodes.ZOSYNC:
        return (
          <>
            <p className="primary-font-semibold">
              Transform your e-commerce operations and simplify your overall
              billing management.
            </p>
            <p className="primary-font-regular">
              With this extension, you can seamlessly integrate your Shopify
              store with Zotok to enhance and automate your workflow. You can
              sync your customers, items, and payments from Shopify to Zotok.
              You can also create and send invoices automatically for your
              customers when they purchase goods from Shopify to ensure smooth
              billing management.
            </p>
            <div className="key-features primary-font-regular">
              <p className="primary-font-semibold">Key features:</p>
              <ul>
                <li>Create items in Zotok when they are added to Shopify.</li>
                <li>Sync customer information from Shopify to Zotok.</li>
                <li>
                  Generate and send invoices to your customers through Zotok
                  upon purchase from Shopify.
                </li>
                <li>
                  Record payments for the associated invoice in Zotok when a
                  payment is recorded for orders through Shopify.
                </li>
              </ul>
            </div>
          </>
        );
      case AppListCodes.RAZORPAY:
        return (
          <>
            <p className="primary-font-regular">
              Razorpay is used by businesses to securely and efficiently accept
              and process online customer payments. It provides a comprehensive
              payment gateway that integrates with websites and mobile apps.
            </p>
            <div className="key-features primary-font-regular">
              <p className="primary-font-semibold">Key features:</p>
              <ul>
                <li>
                  Supports a wide range of payment options, including debit
                  cards, credit cards, UPI, net banking, e-wallets, and more
                </li>
                <li>
                  Provide a customizable, branded checkout experience that is
                  intuitive and helps boost conversion rates.
                </li>
                <li>
                  Benefit from enhanced security features and fraud prevention
                  mechanisms to protect transactions.
                </li>
                <li>
                  Enable quicker checkouts with features like saved cards and
                  native OTP (One-Time Password)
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

  const onDeleteApiKey = (id: string) => {
    deleteApiKey({
      clientId: id,
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };
  const onChangeStatus = (id: string, isActive: boolean) => {
    changeApiKeyStatus({
      body: {
        sellerWorkspaceId: workspaceId,
        clientId: id,
        isActive,
      },
    });
  };
  const tabOptions = (() => {
    if (
      id === AppListCodes.ZOTOKAPIS ||
      id === AppListCodes.ZOSYNC ||
      id === AppListCodes.TALLY ||
      id === AppListCodes.CUSTOM ||
      id === AppListCodes.RAZORPAY ||
      id === AppListCodes.ZOHO
    ) {
      return [{ tabName: 'Details' }];
    }
    return [];
  })();
  const onCopyToClipboard = (id: string) => {
    navigator.clipboard.writeText(id);
  };
  const onGenerateCredentials = (label: ErpSystemsAppEnum) => {
    generateCredentials({
      body: {
        workspaceId: workspaceId,
        label,
      },
    });
  };
  const onCopyTableCredentials = (id: string) => {
    onCopyToClipboard(id);
    setCopiedTableCredential(id);
    setTimeout(() => {
      setCopiedTableCredential('');
    }, 1500);
  };
  const getCredentialsData = () => {
    return (
      getCredentialsResponse?.data?.records?.map((item, index) => {
        return {
          sNo: (getCredentialsResponse?.data?.startRecord || 0) + index,
          name: item?.label || '-',
          apiKey: (
            <div className="primary-font-regular seller-font-size-regular zoho-credentials-table-item">
              {item?.clientId}{' '}
              <ZoTooltip title="Copy" hideIcon placement="bottom">
                <img
                  src={
                    copiedTableCredential === item?.clientId
                      ? SHARED_SVGS.AcceptTick
                      : SHARED_SVGS.Copy
                  }
                  width={16}
                  height={16}
                  alt=""
                  onClick={() => {
                    onCopyTableCredentials(item?.clientId);
                  }}
                />
              </ZoTooltip>
            </div>
          ),
          apiSecrect: (
            <div className="primary-font-regular seller-font-size-regular zoho-credentials-table-item">
              {item?.clientSecret}{' '}
              <ZoTooltip title="Copy" hideIcon placement="bottom">
                <img
                  src={
                    copiedTableCredential === item?.clientSecret
                      ? SHARED_SVGS.AcceptTick
                      : SHARED_SVGS.Copy
                  }
                  width={16}
                  height={16}
                  alt=""
                  onClick={() => {
                    onCopyTableCredentials(item?.clientSecret);
                  }}
                />
              </ZoTooltip>
            </div>
          ),
          status: (
            <div
              className={`primary-font-regular api-key-status ${
                item?.isActive ? 'active' : 'inactive'
              }`}
            >
              {item?.isActive ? 'Active' : 'Deactivated'}
            </div>
          ),
          createdDate: moment(item?.createdAt).format('DD/MM/YYYY, hh:mm A'),
          createdBy: (
            <div className="apps-integration-customer-detail primary-font-regular">
              <ZoAvatar title={item?.teamMember?.employeeName || 'Unknown'} />
              {item?.teamMember?.employeeName || 'Unknown'}
            </div>
          ),
          actions: (
            <KebabMenu
              options={[
                {
                  icon: SHARED_SVGS.CloneIcon,
                  text: 'Copy Key',
                  onClick: () => onCopyToClipboard(item?.clientId),
                },
                {
                  icon: SHARED_SVGS.CloneIcon,
                  text: 'Copy Secret',
                  onClick: () => onCopyToClipboard(item?.clientSecret),
                },
                {
                  icon: SHARED_SVGS.ConfigIcon,
                  text: 'Configure Web hook',
                  onClick: () =>
                    setWebhookConfigDrawerState({
                      clientId: item?.clientId,
                      isOpen: true,
                      clientSecret: item?.clientSecret,
                    }),
                },
                {
                  // icon: SHARED_SVGS.DeactivateIconRed,
                  // text: item?.isActive ? 'Deactivate' : 'Activate',
                  icon: item?.isActive
                    ? SHARED_SVGS.ToggleOff
                    : SHARED_SVGS.EnableIcon,
                  text: item?.isActive ? 'Deactivate' : 'Activate',
                  fontColor: item?.isActive ? '#DD360C' : '',
                  onClick: () =>
                    onChangeStatus(item?.clientId, !item?.isActive),
                },
                {
                  icon: SHARED_SVGS.DeleteNewIcon,
                  text: 'Delete',
                  onClick: () => onDeleteApiKey(item?.clientId),
                  fontColor: '#DD360C',
                },
              ]}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
            />
          ),
        };
      }) || []
    );
  };

  const openPdfUpload = (type: string) => {
    getDocumentAsync({
      type: 'application/pdf',
      multiple: false,
    })
      .then((res) => handleFileResult(res, type))
      .catch(console.log);
  };
  const handleFileResult = (result: any, type: string) => {
    const file = result?.output?.[0]?.file;

    if (!file) return;
    const formData = new FormData();

    formData.append('file', file);

    uploadPdfApi({
      params: {
        companyCode: workspaceCode,
        type,
      },
      sellerWorkspaceId: workspaceId,
      body: formData,
    });
  };
  useEffect(() => {
    if (!showSFTPCredentialsDrawer) return;
    getSFTPCredentialsAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, [showSFTPCredentialsDrawer]);
  useEffect(() => {
    if (installAppAPIResponse?.isSuccess) {
      setIsInstallModalOpen(false);
      setIsSuccessModalOpen(true);
    }
  }, [installAppAPIResponse]);

  useEffect(() => {
    if (uploadPdfApiResponse?.isSuccess) {
      setSearchParams(
        {
          pdfType: uploadPdfApiResponse?.originalArgs?.params?.type || '',
        },
        { replace: true }
      );
      setShowPdfParser(true);
    }
  }, [uploadPdfApiResponse]);
  useEffect(() => {
    if (erpFileUploadAPIResponse?.isSuccess) {
      if (selectedMaster) {
        const isColumnMappingNotDone =
          erpFileUploadAPIResponse?.data?.columnMappingDetails?.mastersWithNoColumnMapping.includes(
            selectedMaster
          );
        if (isColumnMappingNotDone) {
          const master = capitalize(selectedMaster?.split('_')?.[0] || '');
          navigate(
            `${ALL_ROUTES.ERP_UPLOAD_BATCH_COLUMN_MAPPING.path}/?masters=${master}&erpSyncBatchId=${erpFileUploadAPIResponse?.data?.id}`
          );
        } else {
          navigateToDataSyncTab?.();
        }
      } else {
        navigateToDataSyncTab?.();
      }
    }
  }, [erpFileUploadAPIResponse]);
  useEffect(() => {
    if (isInstallView && id === AppListCodes.ZOTOKAPIS) {
      getCredentials({
        params: {
          sellerWorkspaceId: workspaceId,
          label: ErpSystemsAppEnum.THIRD_PARTY,
        },
      });
    }
  }, [isInstallView, id]);

  useEffect(() => {
    if (
      generateCredentialsResponse.isSuccess ||
      deleteApiKeyResponse?.isSuccess ||
      changeApiKeyStatusResponse?.isSuccess
    ) {
      getCredentials({
        params: {
          sellerWorkspaceId: workspaceId,
          label: ErpSystemsAppEnum.THIRD_PARTY,
        },
      });
    }
  }, [
    generateCredentialsResponse,
    deleteApiKeyResponse,
    changeApiKeyStatusResponse,
  ]);
  useEffect(() => {
    if (generateCredentialsResponse.isSuccess) {
      triggerToastMessage({
        message: 'API key generated',
        type: 'success',
      });
    }
  }, [generateCredentialsResponse]);

  useEffect(() => {
    if (unInstallAppAPIResponse.isSuccess) {
      navigateToAppsTab?.();
    }
  }, [unInstallAppAPIResponse]);

  useEffect(() => {
    if (generateSFTPPasswordAPIResponse.isSuccess) {
      getSFTPCredentialsAPI({
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [generateSFTPPasswordAPIResponse]);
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
    onFileUpload,
    installed,
    installAppAPIResponse,
    onUninstall,
    unInstallAppAPIResponse,
    erpFileUploadAPIResponse,
    getCredentialsData,
    getCredentialsResponse,
    onGenerateCredentials,
    generateCredentialsResponse,
    openConfigSettings,
    setOpenConfigSettings,
    onDownloadZosync,
    selectedMaster,
    openPdfUpload,
    showPdfParser,
    setShowPdfParser,
    isPreview,
    setIsPreview,
    onClickGenerateSftpCredentials,
    showSFTPCredentialsDrawer,
    setShowSFTPCredentialsDrawer,
    getSFTPCredentialsAPIResponse,
    generateSFTPPasswordAPIResponse,
    triggerToastMessage,
    onOpenPdfPreview,
    openTallyConfigSettings,
    setOpenTallyConfigSettings,
    webhookConfigDrawerState,
    setWebhookConfigDrawerState,
  };
};
