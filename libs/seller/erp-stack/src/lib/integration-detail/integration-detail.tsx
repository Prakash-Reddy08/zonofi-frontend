import React from 'react';
import { DetailWrapper } from '../detail-wrapper/detail-wrapper';
import './integration-detail.scss';
import { IntegrationCardProps } from '../integration-cards/integration-cards';
import { NewSwitchTabs, SHARED_SVGS } from '@zonofi/shared';
import { useIntegrationDetail } from './use-integration-details';
import { IntegrationModal } from './integration-modal';
import { AppListCodes, AppTabList, MasterEnum } from '@zonofi/seller-rtk-store';
import { ZotokApisInstallView } from '../zotokapis-install-view/zotokapis-install-view';
import { UploadWithZosyncDownload } from './upload-with-zosync-download';
import { ErpSyncConfigDrawer } from '../erp-sync-config-drawer/erp-sync-config-drawer';
import { InvoicePdfViewer } from '../invoice-pdf-parser/invoice-pdf-viewer';
import { ZoButton } from '@zonofi/zo-components';
import moment from 'moment';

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
    openInvoicePdfUpload,
    showInvoicePdfParser,
    setShowInvoicePdfParser,
    isPreview,
    setIsPreview,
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
      {showInvoicePdfParser &&
      [AppListCodes.ZOSYNC, AppListCodes.CUSTOM].includes(id) ? (
        <InvoicePdfViewer
          onBack={() => setShowInvoicePdfParser(false)}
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
            } else {
              handleInstall();
            }
          }}
          showPrimaryButton={
            !installed ||
            [AppListCodes.ZOSYNC, AppListCodes.CUSTOM].includes(id)
          }
          showSecondaryButton={installed}
          primaryButtonText={
            installed && [AppListCodes.ZOSYNC, AppListCodes.CUSTOM].includes(id)
              ? 'Configure'
              : 'Install'
          }
          secondaryButtonText="Uninstall"
          onSecondaryButtonClick={onUninstall}
          isSecondaryButtonLoading={unInstallAppAPIResponse?.isLoading}
          showGenerateButton={id === AppListCodes.ZOTOKAPIS && installed}
          onGenerateButtonClick={onGenerateCredentials}
          isGenerateLoading={generateCredentialsResponse?.isLoading}
          primaryButtonIcon={
            [AppListCodes.ZOSYNC, AppListCodes.CUSTOM].includes(id)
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
                    item.id === AppListCodes.CUSTOM,
                )?.version
              }
              isUploadLoading={erpFileUploadAPIResponse?.isLoading}
            />
          )}
          {installed &&
            [AppListCodes.ZOSYNC, AppListCodes.CUSTOM].includes(id) && (
              <>
                <UploadWithZosyncDownload
                  onFileUpload={onFileUpload}
                  onZoSyncDownload={onDownloadZosync}
                  header={'Choose how you want to sync your data.'}
                  zoSyncVersion={integration?.version}
                  uploadConfig={{
                    acceptedFileTypes: [
                      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                      'application/vnd.ms-excel',
                      'text/csv',
                    ],
                    title: 'New Data Sync',
                    description: 'Bulk upload the custom master files',
                    hint: 'Upload CSV, XLS or XLXS file to process it.',
                    showDropdown: true,
                    dropdownOptions: [
                      {
                        value: MasterEnum.CUSTOMER_MASTER,
                        label: 'Customer Master',
                      },
                      {
                        value: MasterEnum.PRODUCT_MASTER,
                        label: 'Product Master',
                      },
                      {
                        value: MasterEnum.LEDGER_DETAILS,
                        label: 'Ledger',
                      },
                      {
                        value: MasterEnum.ORDER_INBOUND,
                        label: 'Order',
                      },
                      {
                        value: MasterEnum.INVOICE_INBOUND,
                        label: 'Invoice',
                      },
                    ],
                  }}
                  isUploadLoading={erpFileUploadAPIResponse?.isLoading}
                />
                <div className="invoice-pdf-upload-container">
                  <div className="invoice-pdf-upload-heading">
                    <img src={SHARED_SVGS.InvoicePDF} alt="" />
                    <div className="invoice-pdf-upload-heading-right">
                      <div className="primary-font-semibold invoice-pdf-upload-title">
                        Intelligent Invoice Processing (IIP)
                      </div>
                      <div className="primary-font-regular invoice-pdf-upload-subtitle">
                        Automate Your Invoice Data Extraction
                      </div>
                    </div>
                  </div>
                  <div className="invoice-pdf-upload-body primary-font-regular">
                    Upload your invoice documents to intelligently extract key
                    information. Our system learns your unique invoice formats,
                    enabling accurate and efficient parsing of all your uploaded
                    documents, saving you time and reducing manual entry.
                  </div>
                  <div className="invoice-pdf-upload-footer">
                    <ZoButton
                      label={isInvoiceUploaded ? 'View Mapping' : 'Upload'}
                      onClick={
                        isInvoiceUploaded
                          ? () => {
                              setShowInvoicePdfParser(true);
                              setIsPreview(true);
                            }
                          : openInvoicePdfUpload
                      }
                      startIcon={
                        <img src={SHARED_SVGS.UploadWhiteIcon} alt="" />
                      }
                      style={{ width: 'max-content' }}
                    />
                    <div className="primary-font-regular invoice-pdf-upload-hint">
                      {/*use moment to show like this 29 July 2025, 10:39 AM */}
                      {isInvoiceUploaded
                        ? 'Last Upload on ' +
                          moment(invoiceLastUpdatedAt).format(
                            'D MMMM YYYY, h:mm A',
                          )
                        : 'Upload Pdf file to process.'}
                    </div>
                  </div>
                </div>
              </>
            )}
          {installed && AppListCodes.ZOTOKAPIS === id && (
            <ZotokApisInstallView
              getData={getCredentialsData}
              isLoading={getCredentialsResponse.isLoading}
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
    </>
  );
};
