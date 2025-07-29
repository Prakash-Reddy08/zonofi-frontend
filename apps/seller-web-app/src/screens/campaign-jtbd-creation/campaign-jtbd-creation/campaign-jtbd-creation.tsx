import React from 'react';
import './campaign-jtbd-creation.scss';
import { CampaignMobilePreview } from '../campaign-mobile-preview/campaign-mobile-preview';
import { useCampaignJtbdCreation } from '../hooks/use-campaign-jtbd-creation';
import { Modal, globalStyles } from '@zonofi/shared';
import { ImageUploadModalContent } from '../image-upload-modal-content/image-upload-modal-content';
import { CampaignForm } from '../campaign-form/campaign-form';
import { GetString } from '@zonofi/zo-components';
import { PaymentModal } from '@zonofi/seller-tour-stack';
import { BookSlotDrawer, WabaSetupDrawerNew } from '@zonofi/seller-components';

export const CampaignJTBDCreation: React.FC = () => {
  const {
    onClickPublish,
    campaignData,
    setCampaignData,
    warningModal,
    setWarningModal,
    onChange,
    openUploadModal,
    setOpenUploadModal,
    fileUploaded,
    setFileUploaded,
    fileData,
    setFileData,
    uploadedFileDetails,
    setUploadedFileDetails,
    campaignInitialState,
    error,
    fileSize,
    openFileSelector,
    cancelUpload,
    trialImages,
    selectedTrialImage,
    setSelectedTrialImage,
    trialCampaignAction,
    isOpen,
    setIsOpen,
    wabaSetupDrawerOpen,
    setWabaSetupDrawerOpen,
    bookSlotDrawerOpen,
    setBookSlotDrawerOpen,
  } = useCampaignJtbdCreation();
  return (
    <div className="campaign-jtbd-creation">
      <div className="seller-font-size-sub-heading campaign-jtbd-creation-header primary-font-bold">
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          <span>Seems no plan is active.</span>
          <GetString
            text="Select your plan"
            fontColor="#32A7E8"
            fontSize="14px"
            fontStyle="semibold"
            style={{ ...globalStyles.mL10 }}
          />
        </div>

        <span>
          Let us still publish the test campaign and review the customer
          experience here{' '}
          <span role="img" aria-label="rocket">
            🚀
          </span>
        </span>
      </div>
      <div className="campaign-jtbd-creation-body">
        <CampaignForm
          campaignData={campaignData}
          onChange={onChange}
          fileUploaded={fileUploaded}
          openUploadModal={openUploadModal}
          uploadedFileDetails={uploadedFileDetails}
          fileSize={fileSize}
          error={error}
          fileData={fileData}
          cancelUpload={cancelUpload}
          openFileSelector={openFileSelector}
          setSelectedTrialImage={setSelectedTrialImage}
          selectedTrialImage={selectedTrialImage}
          trialImages={trialImages}
        />

        <CampaignMobilePreview
          campaignData={campaignData}
          fileData={fileData}
          error={error}
          fileUploaded={fileUploaded}
          openUploadModal={openUploadModal}
          selectedTrialImage={selectedTrialImage}
          trialCampaignAction={trialCampaignAction}
        />
      </div>

      <Modal
        open={openUploadModal}
        onClickClose={() => {
          cancelUpload();
          setOpenUploadModal(false);
        }}
        modalContent={
          <ImageUploadModalContent
            setFileUploaded={setFileUploaded}
            fileUploaded={fileUploaded}
            setFileData={setFileData}
            fileData={fileData}
            cancelUpload={cancelUpload}
            setOpenUploadModal={setOpenUploadModal}
            setUploadedFileDetails={setUploadedFileDetails}
          />
        }
        customModalStyle={{
          width: 730,
          height: 550,
          borderRadius: 16,
          minWidth: 480,
          minHeight: 440,
          padding: 34,
          paddingRight: 70,
          paddingLeft: 70,
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
      {isOpen && (
        <PaymentModal
          onSetupWaba={() => {
            setIsOpen(false);
            setWabaSetupDrawerOpen(true);
          }}
          setIsOpen={setIsOpen}
        />
      )}
      {wabaSetupDrawerOpen && (
        <WabaSetupDrawerNew
          isOpen={wabaSetupDrawerOpen}
          onClose={() => setWabaSetupDrawerOpen(false)}
          setBookSlotDrawerOpen={setBookSlotDrawerOpen}
        />
      )}
      {bookSlotDrawerOpen && (
        <BookSlotDrawer
          isOpen={bookSlotDrawerOpen}
          onClose={() => setBookSlotDrawerOpen(false)}
        />
      )}
    </div>
  );
};
