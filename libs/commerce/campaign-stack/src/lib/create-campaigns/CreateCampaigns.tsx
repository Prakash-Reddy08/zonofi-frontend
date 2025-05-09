import React, { useState } from 'react';
import { CampaignHeader } from './sections/header';
import { Campaign } from './sections/campaign';
import { CampaignFooter } from './sections/footer';
import './create-campaign.scss';
import { DrawerWrapperNew, GetString } from '@zonofi/zo-components';
import { useCreateCampaign } from './hooks/useCreateCampaign';
import {
  CFA_COMMERCE_APP_ROUTES,
  globalStyles,
  Modal,
  SuccessModal,
  WarningModal,
} from '@zonofi/shared';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  CampaignActionType,
  PublishStatus,
  dispatch,
  updateSearchKey,
  updateSearchActive,
  WhatsappTemplateData,
  actionToastContent,
  updateActionToastData,
  MultiToastType,
} from '@zonofi/seller-rtk-store';
import { ImageUploadModalContent } from './views';
import { Templates } from './views/templates';
import { CampaignCustomerUploadDrawer } from './views/campaign-customers-upload-drawer';
import { CampaignProductUploadDrawer } from './views/campaign-products-upload-drawer';

interface CreateCampaignProps {
  onClose: () => void;
  actionType: CampaignActionType;
  setRecentAddedCustomerIds?: (ids: string[]) => void;
  setRecentAddedProductIds?: (ids: string[]) => void;
  setIsDetailsUpdated?: React.Dispatch<React.SetStateAction<boolean>>;
  setActionType?: React.Dispatch<React.SetStateAction<CampaignActionType>>;
  setIsScheduled?: React.Dispatch<React.SetStateAction<boolean>>;
  customerRefresh?: () => void;
  productRefresh?: () => void;
  setSuccessModal?: React.Dispatch<React.SetStateAction<boolean>>;
  successModal?: boolean;
  setPublishNow?: React.Dispatch<React.SetStateAction<boolean>>;
}
export interface CampaignDataProps {
  campaignName: string;
  campaignDescription: string;
  campaignType: string;
  productView: any;
  productsIds?: string[];
  assignedProductIds?: string[];
  assignedCustomerIds?: string[];
  assignedParsedCustomerIds?: string[];
  assignedParsedProductIds?: number[];
  selectedCampaignId?: string;
  customersIds?: string[];
  draftCustomerIds?: string[];
  draftProductIds?: number[];
  uri?: string;
  imageUri?: string;
  fileError?: boolean;
  uploadFile?: File | undefined;
  publishNow: boolean;
  status?: PublishStatus;
  messages?: { id: string; value: string; msgId: string; isActive: boolean }[];
  template?: WhatsappTemplateData;
  whatsAddEnabled?: boolean;
  AddId?: string;
  postId?: string;
  templateDescription?: string;
  scheduleEnable?: boolean;
  startDate?: any;
  endDate?: any;
  startTime?: any;
  endTime?: any;
  totalCustomers?: number;
  totalProducts?: number;
  buttons?: string[];
  headerDetails?: {
    campaignHeaderFormat: string;
    headerText: string;
    dataUrl: any;
  };
  footerText?: string;
  isfooterIncludes?: boolean;
  productList?: {
    imgUrl: string;
    messages: { id: string; value: string }[];
    productDescription: string;
  }[];
  dateError: string;
}

export const CreateCampaign: React.FC<CreateCampaignProps> = ({
  onClose,
  actionType,
  setRecentAddedCustomerIds,
  setRecentAddedProductIds,
  setIsDetailsUpdated,
  setActionType,
  setIsScheduled,
  customerRefresh,
  productRefresh,
  setSuccessModal,
  successModal,
  setPublishNow,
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
    openUploadModal,
    setOpenUploadModal,
    fileUploaded,
    setFileUploaded,
    fileData,
    setFileData,
    uploadedFileDetails,
    setUploadedFileDetails,
    openFileSelector,
    setCampaignData,
    campaignInitialState,
    updatedCampaignId,
    navigate,
    error,
    fileSize,
    cancelUpload,
    base64Uri,
    setSelectedTemplate,
    openCustomerUploadDrawer,
    setOpenCustomerUploadDrawer,
    openCustomersDrawer,
    setOpenCustomersDrawer,
    openProductsDrawer,
    setOpenProductsDrawer,
    openProductUploadDrawer,
    setOpenProductUploadDrawer,
    templateData,
    showTemplateSelectWarning,
    setShowTemplateSelectWarning,
    selectedTemplate_,
    setSelectedTemplate_,
    templates,
    isTemplatesLoading,
    languagePopup,
    setLanguagePopup,
    selectedLanguage,
    setSelectedLanguage,
    handleKeyEnter,
    isNoRecords,
  } = useCreateCampaign({
    onClose,
    actionType,
    setRecentAddedCustomerIds,
    setRecentAddedProductIds,
    setIsDetailsUpdated,
    setIsScheduled,
    customerRefresh,
    productRefresh,
    setActionType,
    setSuccessModal,
    successModal,
  });

  return (
    <>
      <div className="create-campaign">
        <CampaignHeader
          onClose={() => {
            setWarningModal(true);
          }}
          currentStep={currentStep}
          steps={steps}
          actionType={actionType}
          onClick={() => {
            dispatch(updateSearchKey(''));
            dispatch(updateSearchActive(false));
            setCurrentStep(steps[steps.indexOf(currentStep) - 1]);
          }}
          setActionType={setActionType}
          status={campaignData.status}
          campaignData={campaignData}
          error={error}
          fileData={fileData}
          setPublishNow={setPublishNow}
          setCurrentStep={setCurrentStep}
          onButtonClick={() => {
            dispatch(updateSearchKey(''));
            dispatch(updateSearchActive(false));
            setCurrentStep(steps[steps.indexOf(currentStep) + 1]);
          }}
          onCloseDrawer={onCloseActionDrawer}
          onClickPublish={async (publishedNow: boolean) => {
            await onClickPublish(publishedNow);
            if (currentStep === 'Preview') {
              onCloseActionDrawer();
              setActionType && setActionType(CampaignActionType?.TEMPLATE_VIEW);
              dispatch(updateSearchActive(false));
              dispatch(updateSearchKey(''));
              setSuccessModal && setSuccessModal(true);
            }
          }}
          setShowTemplateSelectWarning={setShowTemplateSelectWarning}
          onChange={onChange}
        />
        {actionType === CampaignActionType.TEMPLATE_VIEW ? (
          <Templates
            setSelectedTemplate_={setSelectedTemplate}
            goBack={() => {
              setActionType &&
                setActionType(CampaignActionType.CREATE_CAMPAIGN);
              setFileData({
                uri: '',
                type: '',
                data: '',
              });
              setFileUploaded(false);
            }}
            templateData={templateData}
            selectedTemplate={selectedTemplate_}
            setSelectedTemplate={setSelectedTemplate_}
            templates={templates}
            isTemplatesLoading={isTemplatesLoading}
            languagePopup={languagePopup}
            setLanguagePopup={setLanguagePopup}
            selectedLanguage={selectedLanguage}
            setSelectedLanguage={setSelectedLanguage}
            showTemplateSelectWarning={showTemplateSelectWarning}
            setShowTemplateSelectWarning={setShowTemplateSelectWarning}
            handleKeyEnter={handleKeyEnter}
            isNoRecords={isNoRecords}
          />
        ) : (
          <>
            <div
              className="create-campaign-main-conatiner"
              style={{
                ...(currentStep === 'Products' || currentStep === 'customers'
                  ? { marginLeft: '-40px' }
                  : {
                      ...(currentStep === 'Preview'
                        ? { marginLeft: '-26px' }
                        : {}),
                    }),
              }}
            >
              <Campaign
                currentStep={currentStep ?? ''}
                campaignData={campaignData}
                onChange={onChange}
                fileUploaded={fileUploaded}
                fileData={fileData}
                setFileData={setFileData}
                openUploadModal={openUploadModal}
                openFileSelector={openFileSelector}
                uploadedFileDetails={uploadedFileDetails}
                openCustomerUploadDrawer={openCustomerUploadDrawer}
                cancelUpload={cancelUpload}
                fileSize={fileSize}
                error={error}
                actionType={actionType}
                setOpenCustomerUploadDrawer={setOpenCustomerUploadDrawer}
                setOpenCustomersDrawer={setOpenCustomersDrawer}
                openCustomersDrawer={openCustomersDrawer}
                openProductsDrawer={openProductsDrawer}
                setOpenProductsDrawer={setOpenProductsDrawer}
                openProductUploadDrawer={openProductUploadDrawer}
                setOpenProductUploadDrawer={setOpenProductUploadDrawer}
                addProductSuccess={() => {
                  setRecentAddedProductIds &&
                    setRecentAddedProductIds(campaignData?.productsIds ?? []);
                  setIsDetailsUpdated && setIsDetailsUpdated(false);
                  const actionToastContentData = actionToastContent({
                    actionPerformed: 'updated',
                    entity: 'products',
                  });
                  dispatch(
                    updateActionToastData({
                      visibility: true,
                      title: actionToastContentData.title,
                      description: actionToastContentData.description,
                      type: MultiToastType.SUCCESS,
                    })
                  );
                }}
                addCustomerSuccess={() => {
                  setRecentAddedCustomerIds &&
                    setRecentAddedCustomerIds(campaignData?.customersIds ?? []);
                  setRecentAddedProductIds && setRecentAddedProductIds([]);
                  setIsDetailsUpdated && setIsDetailsUpdated(false);
                  const actionToastContentData = actionToastContent({
                    actionPerformed: 'updated',
                    entity: 'customers',
                  });
                  dispatch(
                    updateActionToastData({
                      visibility: true,
                      title: actionToastContentData.title,
                      description: actionToastContentData.description,
                      type: MultiToastType.SUCCESS,
                    })
                  );
                }}
              />
            </div>
            {/* <CampaignFooter
              campaignData={campaignData}
              actionType={actionType}
              currentStep={currentStep}
              error={error}
              fileData={fileData}
              onClick={() => {
                dispatch(updateSearchKey(''));
                dispatch(updateSearchActive(false));
                setCurrentStep(steps[steps.indexOf(currentStep) + 1]);
              }}
              onCloseDrawer={onCloseActionDrawer}
              onClickPublish={async (publishedNow: boolean) => {
                await onClickPublish(publishedNow);
                if (currentStep === 'Preview') {
                  onCloseActionDrawer();
                  setActionType &&
                    setActionType(CampaignActionType?.TEMPLATE_VIEW);
                  dispatch(updateSearchActive(false));
                  dispatch(updateSearchKey(''));
                }
              }}
              onChange={onChange}
              setCampaignData={setCampaignData}
            /> */}
          </>
        )}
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
            base64Uri={base64Uri}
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
      <WarningModal
        open={warningModal}
        onClose={() => setWarningModal(false)}
        heading={
          actionType === CampaignActionType.CREATE_CAMPAIGN ||
          actionType === CampaignActionType.TEMPLATE_VIEW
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
            dispatch(updateSearchKey(''));
            dispatch(updateSearchActive(false));
            setActionType && setActionType(CampaignActionType?.TEMPLATE_VIEW);
          },
        }}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setWarningModal(false),
        }}
      />
      {/* <SuccessModal
        open={successModal ?? false}
        onClose={() => {
          setSuccessModal(false);
          setWarningModal(false);
          setCampaignData(campaignInitialState);
        }}
        heading={
          campaignData.publishNow
            ? 'Campaign Published'
            : 'Campaign Saved as Draft'
        }
        content={
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <GetString
              text={
                campaignData.publishNow
                  ? 'You have successfully published campaign'
                  : 'Campaign saved successfully! You can publish later from the campaign list or detailed view'
              }
              fontColor="#595959"
              fontSize="16px"
              fontStyle="regular"
            />
            <GetString
              text={
                campaignData.publishNow
                  ? `${campaignData?.productsIds?.length} products  & ${campaignData?.customersIds?.length} customers are added to this campaign `
                  : `${campaignData?.productsIds?.length} products  & ${campaignData?.customersIds?.length} customers are added to this campaign`
              }
              fontColor="#595959"
              fontSize="16px"
              fontStyle="regular"
              style={{ backgroundColor: '#EBF6FD', padding: 8, gap: 4 }}
            />
          </div>
        }
        primaryButton={{
          text: 'View Campaign',
          onPress: () => {
            if (updatedCampaignId) {
              navigate(
                `${CFA_COMMERCE_APP_ROUTES.CAMPAIGN_DETAILS}?id=${updatedCampaignId}`
              );
            }
          },
        }}
        cancelButton={{
          text: 'Close',
          onPress: () => {
            setCampaignData(campaignInitialState);
            setSuccessModal(false);
          },
        }}
        headingStyle={{ fontSize: 14, color: '#000000', fontWeight: 600 }}
        contentStyle={{ fontSize: 16, fontWeight: 400, color: '#595959' }}
        imageContent={
          <img src={SHARED_SVGS?.CampaginSuccessSvg} alt="campaginSuccess" />
        }
      /> */}
      <CampaignCustomerUploadDrawer
        open={openCustomerUploadDrawer}
        onClose={() => {
          setOpenCustomerUploadDrawer(false);
        }}
        campaignData={campaignData}
        setActionType={setActionType}
      />

      <CampaignProductUploadDrawer
        open={openProductUploadDrawer}
        onClose={() => {
          setOpenProductUploadDrawer(false);
        }}
        campaignData={campaignData}
        setActionType={setActionType}
      />
    </>
  );
};
