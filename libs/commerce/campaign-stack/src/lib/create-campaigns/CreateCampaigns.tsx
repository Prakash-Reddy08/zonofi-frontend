import React from 'react';
import { CampaignHeader } from './sections/header';
import { Campaign } from './sections/campaign';
import './create-campaign.scss';
import { useCreateCampaign } from './hooks/useCreateCampaign';
import { DetailsDrawerData } from '../campaign-detail/hooks/useCampaignDetail';
import { Modal, ToastNew, WarningModal } from '@zonofi/shared';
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
  CampaignItem,
} from '@zonofi/seller-rtk-store';
import { ImageUploadModalContent } from './views/image-upload-modal-content';
import { Templates } from './views/templates';
import { CampaignCustomerUploadDrawer } from './views/campaign-customers-upload-drawer';
import { CampaignProductUploadDrawer } from './views/campaign-products-upload-drawer';
import _ from 'lodash';
import { TypebotPreviewDrawer } from './views/typebot-preview-drawer';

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
  setBotId?: React.Dispatch<React.SetStateAction<string>>;
  productsData?: Product[];
  selectedDraftCampaign?: CampaignItem;
  detailsDrawerData?: DetailsDrawerData;
  setDetailsDrawerData?: React.Dispatch<
    React.SetStateAction<DetailsDrawerData>
  >;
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
  setBotId,
  productsData,
  selectedDraftCampaign,
  detailsDrawerData,
  setDetailsDrawerData,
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
    openTeamMemberDrawer,
    setOpenTeamMemberDrawer,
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
    teamMembers,
    setTeamMembers,
    selectedTemplate,
    currentCampaignTemplateId,
    warningModalTemplate,
    setWarningModalTemplate,
    isCreationPage,
    isJourneyFlow,
    botLibraryData,
    typebotPreviewDrawerOpen,
    setTypebotPreviewDrawerOpen,
    journeyId,
    updateJourneyData,
    journeyActiveTab,
    setJourneyActiveTab,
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
    setBotId,
    productsData,
    selectedDraftCampaign,
  });

  const renderCampaign = () => (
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
      draftCampaignId={selectedDraftCampaign?.id}
      setOpenCustomerUploadDrawer={setOpenCustomerUploadDrawer}
      setOpenCustomersDrawer={setOpenCustomersDrawer}
      openCustomersDrawer={openCustomersDrawer}
      openProductsDrawer={openProductsDrawer}
      setOpenProductsDrawer={setOpenProductsDrawer}
      openTeamMemberDrawer={openTeamMemberDrawer}
      setOpenTeamMemberDrawer={setOpenTeamMemberDrawer}
      openProductUploadDrawer={openProductUploadDrawer}
      setOpenProductUploadDrawer={setOpenProductUploadDrawer}
      teamMembers={teamMembers}
      setTeamMembers={setTeamMembers}
      detailsDrawerData={detailsDrawerData}
      setDetailsDrawerData={setDetailsDrawerData}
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
      onCloseDrawer={onCloseActionDrawer}
      getCampaignFrequencyText={getCampaignFrequencyText}
      addCustomerSuccess={(newIds) => {
        setRecentAddedCustomerIds && setRecentAddedCustomerIds(newIds ?? []);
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
      isJourneyFlow={isJourneyFlow}
    />
  );

  return (
    <>
      {detailsDrawerData?.openCustomersDrawer ||
      detailsDrawerData?.openProductsDrawer ? (
        renderCampaign()
      ) : detailsDrawerData?.openCustomerUploadDrawer ? null : (
        <div
          className="create-campaign"
          style={{ ...(currentStep === 'Designer' ? { gap: '0px' } : {}) }}
        >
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
            currentCampaignTemplateId={currentCampaignTemplateId}
            isDraft={!_.isUndefined(selectedDraftCampaign)}
            setActionType={setActionType}
            status={campaignData.status}
            campaignData={campaignData}
            error={error}
            fileData={fileData}
            setPublishNow={setPublishNow}
            setCurrentStep={setCurrentStep}
            selectedTemplate={selectedTemplate}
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
            setWarningModalTemplate={setWarningModalTemplate}
            isCreationPage={isCreationPage}
            isJourneyFlow={isJourneyFlow}
            journeyId={journeyId ?? ''}
            updateJourneyData={updateJourneyData}
          />
          {currentStep === 'Templates' ? (
            <Templates
              setSelectedTemplate_={setSelectedTemplate}
              selectedTemplate_={selectedTemplate}
              goBack={() => {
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
              isJourneyFlow={isJourneyFlow}
              setCurrentStep={setCurrentStep}
              botLibraryData={botLibraryData}
              onChange={onChange}
              campaignData={campaignData}
              setTypebotPreviewDrawerOpen={setTypebotPreviewDrawerOpen}
              typebotPreviewDrawerOpen={typebotPreviewDrawerOpen}
              journeyId={journeyId ?? ''}
              onClickPublish={async (publishedNow: boolean) => {
                await onClickPublish(publishedNow);
              }}
              journeyActiveTab={journeyActiveTab}
              setJourneyActiveTab={setJourneyActiveTab}
            />
          ) : (
            <>
              <div
                className="create-campaign-main-conatiner"
                style={{
                  ...(currentStep === 'Designer'
                    ? { width: '100%' }
                    : currentStep === 'Details'
                      ? { width: '70%' }
                      : {}),
                }}
              >
                {renderCampaign()}
              </div>
            </>
          )}
        </div>
      )}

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
            setActionType && setActionType(CampaignActionType.CREATE_CAMPAIGN);
          },
        }}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setWarningModal(false),
        }}
      />

      <WarningModal
        open={warningModalTemplate}
        onClose={() => setWarningModalTemplate(false)}
        heading={'Are you sure you want to change the template?'}
        content={
          'Changing the template will reset template-specific content. However, audience & products, scheduling, recurrence, team member assignments, and bot assignments will remain unchanged.'
        }
        primaryButton={{
          text: 'Procced',
          onPress: () => {
            dispatch(updateSearchKey(''));
            dispatch(updateSearchActive(false));
            onClickPublish(false);
            setWarningModalTemplate(false);
            setActionType && setActionType(CampaignActionType.CREATE_CAMPAIGN);
          },
        }}
        cancelButton={{
          text: 'Cancel',
          onPress: () => {
            setWarningModalTemplate(false);
          },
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
        open={
          detailsDrawerData?.openCustomerUploadDrawer ||
          openCustomerUploadDrawer
        }
        onClose={() => {
          if (detailsDrawerData?.openCustomerUploadDrawer) {
            setDetailsDrawerData &&
              setDetailsDrawerData((prevState) => ({
                ...prevState,
                openCustomerUploadDrawer: false,
              }));
            onCloseActionDrawer();
          }
          setOpenCustomerUploadDrawer(false);
        }}
        campaignData={campaignData}
        setActionType={setActionType}
        draftCampaignId={selectedDraftCampaign?.id}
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
