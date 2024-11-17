import React, { useState } from 'react';
import { CampaignHeader } from './sections/header';
import { Campaign } from './sections/campaign';
import { CampaignFooter } from './sections/footer';
import './create-campaign-drawer.scss';
import { DrawerWrapperNew, GetString } from '@zonofi/zo-components';
import { useCreateCampaign } from './hooks/useCreateCampaign';
import {
  globalStyles,
  Modal,
  SuccessModal,
  WarningModal,
} from '@zonofi/shared';
import { SHARED_SVGS } from '@zonofi/shared';
import { CampaignActionType, PublishStatus } from '@zonofi/seller-rtk-store';
import { ImageUploadModalContent } from './views';

interface CreateCampaignDrawerProps {
  open: boolean;
  onClose: () => void;
  actionType: CampaignActionType;
}
export interface CampaignDataProps {
  campaignName: string;
  campaignDescription: string;
  campaignType: string;
  productView: string;
  productsIds?: string[];
  assignedProductIds?: string[];
  assignedCustomerIds?: string[];
  customersIds?: string[];
  uri?: string;
  imageUri?: string;
  fileError?: boolean;
  uploadFile?: File | undefined;
  publishNow: boolean;
  status?: PublishStatus;
}

export const CreateCampaignDrawer: React.FC<CreateCampaignDrawerProps> = ({
  open,
  onClose,
  actionType,
}) => {
  const {
    currentStep,
    steps,
    setCurrentStep,
    onClickPublish,
    campaignData,
    warningModal,
    setWarningModal,
    onCloseActionDrawer,
    onChange,
    successModal,
    setSuccessModal,
    openUploadModal,
    setOpenUploadModal,
    fileUploaded,
    setFileUploaded,
    fileData,
    setFileData,
    uploadedFileDetails,
    setUploadedFileDetails,
  } = useCreateCampaign({ onClose, actionType, open });

  const cancelUpload = () => {
    setUploadedFileDetails(undefined);
    setFileUploaded(false);
  };

  return (
    <>
      <DrawerWrapperNew
        width="800px"
        open={open}
        onClose={() => setWarningModal(true)}
        variant="default"
      >
        <div className="create-campaign-drawer">
          <CampaignHeader
            onClose={() => setWarningModal(true)}
            currentStep={currentStep}
            steps={steps}
            actionType={actionType}
            onClick={() =>
              setCurrentStep(steps[steps.indexOf(currentStep) - 1])
            }
            status={campaignData.status}
          />
          <Campaign
            currentStep={currentStep}
            campaignData={campaignData}
            onChange={onChange}
            fileUploaded={fileUploaded}
            setFileUploaded={setFileUploaded}
          />
          <CampaignFooter
            campaignData={campaignData}
            actionType={actionType}
            currentStep={currentStep}
            onClick={() =>
              setCurrentStep(steps[steps.indexOf(currentStep) + 1])
            }
            onClickPublish={async (publishedNow: boolean) => {
              await onClickPublish(publishedNow);
              onCloseActionDrawer();
            }}
            onChange={onChange}
          />
        </div>
      </DrawerWrapperNew>
      <Modal
        open={openUploadModal}
        onClickClose={() => setOpenUploadModal(false)}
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
          width: '48%',
          height: '65%',
          borderRadius: 16,
          minWidth: 480,
          minHeight: 440,
          padding: 50,
          paddingRight: 70,
          paddingLeft: 70,
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
      <WarningModal
        open={warningModal}
        onClose={() => setWarningModal(false)}
        heading={
          actionType === CampaignActionType.CREATE_CAMPAIGN
            ? 'Discard Creating Campaign'
            : actionType === CampaignActionType.CAMPAIGN_EDIT
            ? 'Discard Campaign Edit'
            : actionType === CampaignActionType.CUSTOMER_EDIT
            ? 'Discard Customer Edit'
            : 'Discard Product Edit'
        }
        content={
          actionType === CampaignActionType.CREATE_CAMPAIGN
            ? 'All unsaved data will be lost if you discard this campaign'
            : 'All unsaved changes will be lost'
        }
        primaryButton={{
          text: 'Discard',
          onPress: () => {
            setWarningModal(false);
            onCloseActionDrawer();
          },
        }}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setWarningModal(false),
        }}
      />
      <SuccessModal
        open={successModal}
        onClose={() => setWarningModal(false)}
        heading={
          campaignData.publishNow === true
            ? 'Campaign Published'
            : 'Campaign Saved as Draft'
        }
        content={
          campaignData.publishNow === true ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center', // or 'center' if you want centered alignment
              }}
            >
              <p
                style={{
                  fontSize: 16,
                  fontWeight: 400,
                  color: '#595959',
                  fontFamily: 'Segeo UI',
                }}
              >
                You have successfully published campaign
              </p>
              <p
                style={{
                  backgroundColor: '#EBF6FD',
                  padding: 8,
                  gap: 4,
                  fontFamily: 'Segeo UI',
                }}
              >
                {`${campaignData?.productsIds?.length} products  & ${campaignData?.customersIds?.length} customers are added to this campaign`}{' '}
              </p>
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center', // or 'center' if you want centered alignment
              }}
            >
              <p
                style={{
                  fontSize: 16,
                  fontWeight: 400,
                  color: '#595959',
                  fontFamily: 'Segeo UI',
                }}
              >
                Campaign saved successfully! You can publish later from the
                campaign list or detailed view
              </p>
              <p
                style={{
                  backgroundColor: '#EBF6FD',
                  padding: 8,
                  gap: 4,
                  fontFamily: 'Segeo UI',
                }}
              >
                {`${campaignData?.productsIds?.length} products  & ${campaignData?.customersIds?.length} customers are added to this campaign`}{' '}
              </p>
            </div>
          )
        }
        primaryButton={{
          text: 'View Campaign',
          onPress: () => setSuccessModal(true),
        }}
        cancelButton={{
          text: 'Close',
          onPress: () => setSuccessModal(false),
        }}
        headingStyle={{ fontSize: 14, color: '#000000', fontWeight: 600 }}
        contentStyle={{ fontSize: 16, fontWeight: 400, color: '#595959' }}
        imageContent={
          <img src={SHARED_SVGS?.CampaginSuccessSvg} alt="campaginSuccess" />
        }
      />
    </>
  );
};
