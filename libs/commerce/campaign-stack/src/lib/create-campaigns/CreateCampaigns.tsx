import React from 'react';
import { CampaignHeader } from './sections/header';
import { Campaign } from './sections/campaign';
import './create-campaign.scss';
import { useCreateCampaign } from './hooks/useCreateCampaign';
import { Modal, ToastNew, WarningModal, globalStyles } from '@zonofi/shared';
import {
  CampaignActionType,
  dispatch,
  updateSearchKey,
  updateSearchActive,
  actionToastContent,
  updateActionToastData,
  MultiToastType,
  updateActionToastDataVisibility,
  Product,
} from '@zonofi/seller-rtk-store';
import { ImageUploadModalContent } from './views';
import { Templates } from './views/templates';
import { CampaignCustomerUploadDrawer } from './views/campaign-customers-upload-drawer';
import { CampaignProductUploadDrawer } from './views/campaign-products-upload-drawer';
import { GetString } from '@zonofi/zo-components';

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
  setCampaignId?: React.Dispatch<React.SetStateAction<string>>;
  productsData?: Product[];
  isTrialCampaign?: boolean;
  onPublishTrialCampaign?: () => void;
}

export enum RepeatTypeEnum {
  DAY = 'DAY',
  WEEK = 'WEEK',
  MONTH = 'MONTH',
  YEAR = 'YEAR',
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
  setCampaignId,
  productsData,
  isTrialCampaign = false,
  onPublishTrialCampaign,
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
    getCampaignFrequencyText,
    actionToastData,
    isSendCampaignLoading,
    trialImages,
    selectedTrialImage,
    setSelectedTrialImage,
    trialCampaignAction,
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
    setCampaignId,
    productsData,
    isTrialCampaign,
    onPublishTrialCampaign,
  });

  return (
    <>
      <div className="create-campaign">
        {!isTrialCampaign ? (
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
            }}
            setShowTemplateSelectWarning={setShowTemplateSelectWarning}
            onChange={onChange}
            isSendCampaignLoading={isSendCampaignLoading}
          />
        ) : (
          <div>
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
                gap: '12px',
              }}
            >
              <GetString
                text={'Seems no plan is active.'}
                fontSize="20px"
                fontStyle="bold"
              />
              <GetString
                text="Select your plan"
                fontColor="#32A7E8"
                fontSize="14px"
                fontStyle="semibold"
              />
            </div>
            <GetString
              text={
                'Let us still publish the test campaign and review the customer experience here 🚀'
              }
              fontSize="20px"
              fontStyle="bold"
            />
          </div>
        )}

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
                getCampaignFrequencyText={getCampaignFrequencyText}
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
                isTrialCampaign={isTrialCampaign}
                setSelectedTrialImage={setSelectedTrialImage}
                selectedTrialImage={selectedTrialImage}
                trialImages={trialImages}
                trialCampaignAction={trialCampaignAction}
              />
            </div>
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

      {actionToastData.visibility && (
        <ToastNew
          open={actionToastData.visibility}
          type={actionToastData.type}
          onClose={() => dispatch(updateActionToastDataVisibility(false))}
          message={actionToastData.title}
        />
      )}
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
