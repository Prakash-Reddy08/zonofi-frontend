import React from 'react';
import { DetailWrapper } from '../detail-wrapper/detail-wrapper';
import './integration-detail.scss';
import { IntegrationCardProps } from '../integration-cards/integration-cards';
import { NewSwitchTabs, SHARED_SVGS } from '@zonofi/shared';
import { useIntegrationDetail } from './use-integration-details';
import { IntegrationModal } from './integration-modal';
import {
  AppListCodes,
  AppTabList,
  ErpSystemsAppEnum,
  MasterEnum,
} from '@zonofi/seller-rtk-store';
import { ZotokApisInstallView } from '../zotokapis-install-view/zotokapis-install-view';
import { UploadWithZosyncDownload } from './upload-with-zosync-download';
import { ErpSyncConfigDrawer } from '../erp-sync-config-drawer/erp-sync-config-drawer';
import { InvoicePdfViewer } from '../invoice-pdf-parser/invoice-pdf-viewer';
import { ZoButton } from '@zonofi/zo-components';
import moment from 'moment';
import { ZoSyncInstallView } from '../zo-sync-install-view/zo-sync-install-view';
import { SFTPCredentialsDrawer } from '../sftp-credentials-drawer/sftp-credentials-drawer';
import { RazorPayInstallView } from '../razorpay-install-view/razorpay-install-view';
import { ZohoInstallView } from '../zoho-install-view/zoho-install-view';
import { ZoTallyConfigModal } from '../zo-tally-config/zo-tally-config-modal';
import { WebhookConfigDrawer } from '../zotokapis-install-view/webhook-config-drawer';

interface MetadataItemProps {
  label: string;
  value: string;
}

const MetadataItem: React.FC<MetadataItemProps> = ({ label, value }) => {
  return (
    <div className="metadata-item primary-font-regular">
      <div className="metadata-item__label">{label}</div>
      <div className="metadata-item__value">{value}</div>
    </div>
  );
};

interface IntegrationDetailProps {
  availableIntegrations: Omit<
    IntegrationCardProps,
    'onInstall' | 'onViewDetails'
  >[];
  handleBack: () => void;
  id: AppListCodes;
  isInstallView?: boolean;
  appId?: string;
  navigateToDataSyncTab?: () => void;
  navigateToAppsTab?: () => void;
  appListData?: AppTabList[];
  isInvoiceUploaded?: boolean;
  invoiceLastUpdatedAt?: string;
}
export const IntegrationDetail: React.FC<IntegrationDetailProps> = ({
  availableIntegrations,
  handleBack,
  id,
  appId,
  isInstallView,
  navigateToDataSyncTab,
  navigateToAppsTab,
  appListData,
  isInvoiceUploaded,
  invoiceLastUpdatedAt,
}) => {
  const {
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
  } = useIntegrationDetail({
    availableIntegrations,
    id,
    handleBack,
    appId,
    isInstallView,
    navigateToDataSyncTab,
    navigateToAppsTab,
    appListData,
  });
  return (
    <>
      {showPdfParser &&
      [AppListCodes.ZOSYNC, AppListCodes.CUSTOM].includes(id) ? (
        <InvoicePdfViewer
          onBack={() => setShowPdfParser(false)}
          isPreview={isPreview}
          setIsPreview={setIsPreview}
        />
      ) : (
        <DetailWrapper
          title={integration?.title || ''}
          subtitle={integration?.subtitle || ''}
          logoSrc={integration?.logoSrc || ''}
          isInstallView={installed || false}
          onGoBack={handleGoBack}
          onInstall={() => {
            if (
              [AppListCodes.ZOSYNC, AppListCodes.CUSTOM].includes(id) &&
              installed
            ) {
              setOpenConfigSettings(true);
            } else if ([AppListCodes.TALLY].includes(id) && installed) {
              setOpenTallyConfigSettings(true);
            } else {
              handleInstall();
            }
          }}
          showPrimaryButton={
            !installed ||
            [
              AppListCodes.ZOSYNC,
              AppListCodes.CUSTOM,
              AppListCodes.TALLY,
            ].includes(id)
          }
          showSecondaryButton={installed}
          primaryButtonText={
            installed &&
            [
              AppListCodes.ZOSYNC,
              AppListCodes.CUSTOM,
              AppListCodes.TALLY,
            ].includes(id)
              ? 'Configure'
              : 'Install'
          }
          secondaryButtonText="Uninstall"
          onSecondaryButtonClick={onUninstall}
          isSecondaryButtonLoading={unInstallAppAPIResponse?.isLoading}
          showGenerateButton={
            [AppListCodes.ZOTOKAPIS].includes(id) && installed
          }
          onGenerateButtonClick={() => {
            onGenerateCredentials(
              id === AppListCodes.ZOTOKAPIS
                ? ErpSystemsAppEnum.THIRD_PARTY
                : ErpSystemsAppEnum.ZOHO
            );
          }}
          isGenerateLoading={generateCredentialsResponse?.isLoading}
          primaryButtonIcon={
            [
              AppListCodes.ZOSYNC,
              AppListCodes.CUSTOM,
              AppListCodes.TALLY,
            ].includes(id)
              ? undefined
              : SHARED_SVGS.DownloadWhiteIcon
          }
          generateButtonIcon={SHARED_SVGS.GenerateKey}
        >
          {!installed && (
            <div className="integration-detail__content">
              <div className="integration-detail__main">
                <div className="integration-detail__tabs">
                  <NewSwitchTabs
                    tabs={tabOptions}
                    selectedTab={activeTab}
                    setSelectedTab={setActiveTab}
                  />
                </div>
                <div className="integration-detail__description">
                  {getDescription()}
                </div>
              </div>
              <div className="integration-detail__sidebar">
                <MetadataItem
                  label="Deployment type"
                  value={metadata.deploymentType}
                />
                <MetadataItem
                  label="Published date"
                  value={metadata.publishedDate}
                />
                <MetadataItem label="Version" value={metadata.version} />
                <MetadataItem label="Category" value={metadata.category} />
                <MetadataItem label="Pricing" value={metadata.pricing} />
                <MetadataItem
                  label="Compatible Editions"
                  value={metadata.compatibleEditions}
                />
                <MetadataItem
                  label="For Support Request"
                  value="Report an issue"
                />
              </div>
            </div>
          )}
          {installed && AppListCodes.TALLY === id && (
            <UploadWithZosyncDownload
              onFileUpload={onFileUpload}
              onZoSyncDownload={onDownloadZosync}
              header={
                'Choose how you want to configure your Tally setup below.'
              }
              uploadConfig={{
                acceptedFileTypes: ['text/xml'],
                title: 'Upload Tally XML File',
                description:
                  'Upload the Tally XML configuration file to set up the connection manually',
                hint: 'Upload XML file to process it.',
              }}
              zoSyncVersion={
                availableIntegrations.find(
                  (item) =>
                    item.id === AppListCodes.ZOSYNC ||
                    item.id === AppListCodes.CUSTOM
                )?.version
              }
              isUploadLoading={erpFileUploadAPIResponse?.isLoading}
            />
          )}
          {installed &&
            [AppListCodes.ZOSYNC, AppListCodes.CUSTOM].includes(id) && (
              <ZoSyncInstallView
                onFileUpload={onFileUpload}
                onZoSyncDownload={onDownloadZosync}
                onOpenPdfPreview={onOpenPdfPreview}
                openPdfUpload={openPdfUpload}
                isInvoiceUploaded={isInvoiceUploaded}
                onClickGenerateSftpCredentials={onClickGenerateSftpCredentials}
                getSFTPCredentialsAPIResponse={getSFTPCredentialsAPIResponse}
              />
            )}
          {installed && AppListCodes.ZOTOKAPIS === id && (
            <ZotokApisInstallView
              getData={getCredentialsData}
              isLoading={getCredentialsResponse.isLoading}
            />
          )}
          {installed && AppListCodes.RAZORPAY === id && <RazorPayInstallView />}
          {installed && AppListCodes.ZOHO === id && (
            <ZohoInstallView
              generateCredentialsResponse={generateCredentialsResponse}
              onGenerateButtonClick={onGenerateCredentials}
              triggerToastMessage={triggerToastMessage}
            />
          )}
        </DetailWrapper>
      )}
      {isInstallModalOpen && (
        <IntegrationModal
          isOpen={isInstallModalOpen}
          type="install"
          isLoading={installAppAPIResponse?.isLoading}
          integration={integration}
          onPrimaryAction={handleConfirmInstall}
          onSecondaryAction={handleCancelInstall}
        />
      )}
      {isSuccessModalOpen && (
        <IntegrationModal
          isOpen={isSuccessModalOpen}
          type="success"
          integration={integration}
          onPrimaryAction={handleSuccessDone}
        />
      )}
      {openConfigSettings && (
        <ErpSyncConfigDrawer
          open={openConfigSettings}
          onCloseDrawer={() => setOpenConfigSettings(false)}
          selectedMaster={selectedMaster}
        />
      )}
      {openTallyConfigSettings && (
        <ZoTallyConfigModal
          onCloseDrawer={() => setOpenTallyConfigSettings(false)}
        />
      )}
      {showSFTPCredentialsDrawer && (
        <SFTPCredentialsDrawer
          onClose={() => setShowSFTPCredentialsDrawer(false)}
          host={getSFTPCredentialsAPIResponse?.data?.host || ''}
          port={getSFTPCredentialsAPIResponse?.data?.port || 0}
          username={getSFTPCredentialsAPIResponse?.data?.username || ''}
          // generatedPassword={
          //   generateSFTPPasswordAPIResponse?.data?.password || ''
          // }?pdfType=invoice
        />
      )}
      {webhookConfigDrawerState.isOpen && (
        <WebhookConfigDrawer
          clientId={webhookConfigDrawerState.clientId}
          clientSecret={webhookConfigDrawerState.clientSecret}
          onCloseDrawer={() =>
            setWebhookConfigDrawerState({
              isOpen: false,
              clientId: '',
              clientSecret: '',
            })
          }
        />
      )}
    </>
  );
};
