import React from 'react';
import { DetailWrapper } from '../detail-wrapper/detail-wrapper';
import './integration-detail.scss';
import { IntegrationCardProps } from '../integration-cards/integration-cards';
import { NewSwitchTabs, SHARED_SVGS } from '@zonofi/shared';
import { useIntegrationDetail } from './use-integration-details';
import { IntegrationModal } from './integration-modal';
import { ZoButton } from '@zonofi/zo-components';
import { AppListCodes } from '@zonofi/seller-rtk-store';
import { ZotokApisInstallView } from '../zotokapis-install-view/zotokapis-install-view';
import { UploadWithZosyncDownload } from './upload-with-zosync-download';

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
}
export const IntegrationDetail: React.FC<IntegrationDetailProps> = ({
  availableIntegrations,
  handleBack,
  id,
  appId,
  isInstallView,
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
  } = useIntegrationDetail({
    availableIntegrations,
    id,
    handleBack,
    appId,
    isInstallView,
  });
  return (
    <>
      <DetailWrapper
        title={integration?.title || ''}
        subtitle={integration?.subtitle || ''}
        logoSrc={integration?.logoSrc || ''}
        isInstallView={isInstallView || false}
        onGoBack={handleGoBack}
        onInstall={handleInstall}
        showPrimaryButton={!isInstallView && !installed}
        showSecondaryButton={isInstallView || installed}
        primaryButtonText={'Install'}
        secondaryButtonText="Uninstall"
        onSecondaryButtonClick={onUninstall}
        isSecondaryButtonLoading={unInstallAppAPIResponse?.isLoading}
        showGenerateButton={id === AppListCodes.ZOTOKAPIS && isInstallView}
        onGenerateButtonClick={onGenerateCredentials}
        isGenerateLoading={generateCredentialsResponse?.isLoading}
      >
        {!isInstallView && (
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
        {isInstallView && AppListCodes.TALLY === id && (
          //   <div className="tally-integration-setup-wrapper">
          //     <div className="tally-integration-setup-wrapper-header primary-font-semibold">
          //       Choose how you want to configure your Tally setup below.
          //     </div>
          //     <div className="tally-integration-setup-wrapper-actions">
          //       <div className="tally-integration-setup-wrapper-actions-upload-file">
          //         <div className="upload-option">
          //           <div className="upload-option-content">
          //             <div className="upload-option-content-header">
          //               <div className="upload-option-content-header-icon">
          //                 <img src={SHARED_SVGS.UploadIconFillBlue} alt="" />
          //               </div>
          //               <div className="upload-option-content-header-text">
          //                 <div className="upload-option-title primary-font-semibold">
          //                   Upload Tally XML File
          //                 </div>
          //                 <div className="upload-option-description primary-font-regular">
          //                   Upload the Tally XML configuration file to set up the
          //                   connection manually
          //                 </div>
          //               </div>
          //             </div>
          //             <div
          //               className={`upload-option-dropzone ${
          //                 isDragOver ? 'drag-over' : ''
          //               }`}
          //               onDragOver={(e) => {
          //                 e.preventDefault();
          //                 setIsDragOver(true);
          //               }}
          //               onDragLeave={() => setIsDragOver(false)}
          //               onDrop={handleDrop}
          //             >
          //               {!uploadedFile && (
          //                 <div className="upload-option-dropzone-content">
          //                   <img src={SHARED_SVGS.UploadFileBlack} alt="" />
          //                   <div className="upload-option-dropzone-text">
          //                     <div className="upload-option-dropzone-text primary-font-regular">
          //                       Drop file here or{' '}
          //                       <span
          //                         className="browse-link"
          //                         onClick={openFileSelector}
          //                       >
          //                         Browse
          //                       </span>
          //                     </div>
          //                     <div className="upload-option-dropzone-hint primary-font-regular">
          //                       Upload XML file to process it
          //                     </div>
          //                   </div>
          //                 </div>
          //               )}
          //               {uploadedFile && (
          //                 <div className="integration-uploaded-file-container">
          //                   <div className="file-name primary-font-regular">
          //                     {uploadedFile?.name || 'Unknown File Name'}
          //                   </div>
          //                   <div className="file-actions">
          //                     <img
          //                       src={SHARED_SVGS.CloseRed}
          //                       onClick={() => setUploadedFile(undefined)}
          //                       alt=""
          //                     />
          //                     <img
          //                       src={SHARED_SVGS.RefreshIcon}
          //                       alt=""
          //                       onClick={openFileSelector}
          //                     />
          //                   </div>
          //                 </div>
          //               )}
          //             </div>
          //             <ZoButton
          //               onClick={onFileUpload}
          //               label={'Upload'}
          //               variant="primary"
          //               className="tally-integration-app-upload-btn"
          //               disabled={
          //                 !uploadedFile || erpFileUploadAPIResponse?.isLoading
          //               }
          //               isLoading={erpFileUploadAPIResponse?.isLoading}
          //             />
          //           </div>
          //         </div>
          //       </div>
          //       <div className="tally-integration-setup-wrapper-actions-download-exe">
          //         <div className="download-option">
          //           <div className="download-option-content-header">
          //             <div className="upload-option-content-header-icon">
          //               <img src={SHARED_SVGS.ZotokCircle} />
          //             </div>
          //             <div className="download-option-content-header-text">
          //               <div className="download-option-title primary-font-semibold">
          //                 ZoSync.exe
          //               </div>
          //               <div className="download-option-version primary-font-regular">
          //                 v1.20
          //               </div>
          //             </div>
          //           </div>
          //           <div className="download-option-description">
          //             <div className="download-option-description primary-font-regular">
          //               Supported for Windows 10 & above. Download the Windows
          //               app. Install and run it. Follow the on-screen instructions
          //               to connect with Tally.
          //             </div>
          //           </div>
          //           <ZoButton
          //             className="zosync-download-button primary-font-semibold"
          //             label={'Install'}
          //             onClick={() => {}}
          //             startIcon={<img src={SHARED_SVGS.DownloadWhiteIcon} />}
          //           />
          //         </div>
          //       </div>
          //     </div>
          //   </div>
          <UploadWithZosyncDownload
            onFileUpload={onFileUpload}
            onZoSyncDownload={() => {}}
            header={'Choose how you want to configure your Tally setup below.'}
            uploadConfig={{
              acceptedFileTypes: ['text/xml'],
              title: 'Upload Tally XML File',
              description:
                'Upload the Tally XML configuration file to set up the connection manually',
              hint: 'Upload XML file to process it.',
            }}
          />
        )}
        {isInstallView && AppListCodes.ZOTOKAPIS === id && (
          <ZotokApisInstallView
            getData={getCredentialsData}
            isLoading={getCredentialsResponse.isLoading}
          />
        )}
      </DetailWrapper>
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
    </>
  );
};
