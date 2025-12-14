import { Drawer, Button, TextField } from '@mui/material';
import React, { useContext, useEffect, useState } from 'react';
import {
  ThemeContext,
  SHARED_SVGS,
  TemplatePreview,
  NewSwitchTabs,
  ToggleSwitch,
  SHARED_PNGS,
  WarningModal,
  globalStyles,
} from '@zonofi/shared';

import './whatsapp-template-list-details.scss';
// import EditableJson from './editableJson';
import JsonEditorComponent from './editableJson';
import { useWabaTemplateDetails } from './useWabaTemplateDetails';
import {
  BodyComponent,
  ComponentTypeEnum,
  dispatch,
  getLastUpdated,
  getTemplateCategory,
  getTemplateComponents,
  getTemplateLanguage,
  getTemplateName,
  PrincipalWorkspaceDetails,
  updateTemplateCategory,
  updateTemplateComponents,
  updateTemplateLanguage,
  updateTemplateName,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Spinner } from '../../loading-spinner/loading-spinner';
import { FileUploadOutput } from '@zonofi/common';
import { TemplateForm } from '../../template-form/template-form';

interface WabaTemplateDetailsProps {
  // whatsappTemplateDrawer?: {
  //   open: boolean;
  //   screen: string;
  // };
  // setWhatsappTemplateDrawer?: ({
  //   open,
  //   screen,
  // }: WhatsappTemplateDrawerState) => void;
  initialJson: any;
  templateDetails: any;
  handleGetTemplateList?: () => void;
  templateCustom: any;
  templateCustomResponse: any;
  updatedDate: string;
  // templateItemData?: any;
  wabaUser: string;
  uploadedFile: FileUploadOutput | any | undefined;
  setUploadedFile: (file: FileUploadOutput | any | undefined) => void;
  cardUploadedFile: FileUploadOutput | any | undefined;
  setCardUploadedFile: (file: FileUploadOutput | any | undefined) => void;
  navigateBack: () => void;
  selectedPrincipal: PrincipalWorkspaceDetails;
  templateId: string;
  screen: 'edit' | 'view' | 'add';
  wabaId: string;
  getTemplateWithIdResponse: any;
  headerMedia: {
    url: string;
    type: File['type'];
    file: File | null;
  } | null;
  setHeaderMedia: (
    media: {
      url: string;
      type: File['type'];
      file: File | null;
    } | null
  ) => void;
  isCarouselCampaign: boolean;
}

export const WabaTemplateDetails: React.FC<WabaTemplateDetailsProps> = ({
  initialJson,
  templateDetails,
  templateCustom,
  templateCustomResponse,
  updatedDate,
  wabaUser,
  uploadedFile,
  setUploadedFile,
  cardUploadedFile,
  setCardUploadedFile,
  navigateBack,
  selectedPrincipal,
  templateId,
  wabaId,
  screen,
  getTemplateWithIdResponse,
  headerMedia,
  setHeaderMedia,
  isCarouselCampaign,
}) => {
  console.log('Received props from new waba template details screen Json : ', {
    templateDetails,
    wabaUser,
  });
  const {
    updatedJson,
    setUpdatedJson,
    onPublish,
    onPublishCard,
    handleCancelTemplateScreen,
    handleCloseWarningModal,
    openWarningModal,
    handleOpenWarningModal,
  } = useWabaTemplateDetails({
    initialJson,
    templateDetails,
    templateCustom,
    uploadedFile,
    cardUploadedFile,
    templateCustomResponse,
    navigateBack,
    templateId,
    selectedPrincipal,
    wabaId,
    headerMedia,
    screen,
  });
  const [activeTab, setActiveTab] = useState<number>(0);
  const lastUpdated = useAppSelector(getLastUpdated);
  const [lastEdited, setLastEdited] = useState<string>('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [isFileLoading, setIsFileLoading] = useState<boolean>(false);
  const [isCardFileLoading, setIsCardFileLoading] = useState<boolean>(false);
  const [isDevMode, setIsDevMode] = useState<boolean>(false);
  const [numberOfCards, setNumberOfCards] = useState<string>('2');

  // Function to save JSON Editor changes to Redux
  const handleSaveJson = () => {
    dispatch(updateTemplateName(updatedJson.name));
    dispatch(updateTemplateLanguage(updatedJson.language));
    dispatch(updateTemplateCategory(updatedJson.category));
    dispatch(updateTemplateComponents(updatedJson.components));
  };

  const templateName = useAppSelector(getTemplateName);
  const templateLanguage = useAppSelector(getTemplateLanguage);
  const templateCategory = useAppSelector(getTemplateCategory);
  const templateComponenents = useAppSelector(getTemplateComponents);

  useEffect(() => {
    if (lastUpdated && updatedDate) {
      setLastEdited(
        lastUpdated?.find((item) => item?.updatedDate === updatedDate)
          ?.lastUpdated || ''
      );
    }
  }, [lastUpdated, updatedDate]);

  useEffect(() => {
    if (isCarouselCampaign) {
      setActiveTab(1);
    } else {
      setActiveTab(0);
    }
  }, [isCarouselCampaign]);

  // useEffect(() => {
  //   if (
  //     (screen === 'edit' || screen === 'view') &&
  //     !getTemplateWithIdResponse?.isLoading &&
  //     templateDetails
  //   ) {
  //     const template = templateDetails;
  //     dispatch(
  //       updateTemplateName(
  //         template?.templateName ||
  //           template?.templateDetails?.name ||
  //           template?.templateBody?.name
  //       )
  //     );
  //     dispatch(
  //       updateTemplateLanguage(
  //         template?.language ||
  //           template?.templateDetails?.language ||
  //           template?.templateBody?.language
  //       )
  //     );
  //     dispatch(
  //       updateTemplateCategory(
  //         template.category ||
  //           template?.templateDetails?.category ||
  //           template?.templateBody?.category
  //       )
  //     );
  //     dispatch(
  //       updateTemplateComponents(
  //         template?.templateDetails?.components ||
  //           template?.templateBody?.components ||
  //           []
  //       )
  //     );
  //   }
  // }, [templateDetails, templateId, getTemplateWithIdResponse]);

  useEffect(() => {
    console.log('wabaTemplateDetails : ', {
      templateDetails,
      templateId,
      getTemplateWithIdResponse,
    });
  }, [templateDetails, templateId, getTemplateWithIdResponse]);

  return (
    <>
      <div
        className="template-management-screen"
        style={{
          backgroundImage: `url(${SHARED_PNGS.TemplateMangerBackground})`,
          backgroundRepeat: 'round',
        }}
      >
        <div
          className="template-management-screen-container"
          style={{ fontFamily: theme.fontConfig.regular.fontFamily }}
        >
          <div className="template-management-container-head">
            <div className="template-mangement-container-head-start">
              <span className='primary-font-semibold template-management-container-header-left-text"'>
                {screen === 'add'
                  ? 'New Message Template'
                  : screen === 'edit'
                    ? 'Edit Message Template'
                    : 'Message Template'}
              </span>
            </div>
            <div
              style={{
                ...globalStyles.flexRow,
                ...globalStyles.alignItemsCenter,
                gap: 8,
              }}
            >
              <Button
                variant="contained"
                className="primary-font-semibold template-right-container-details-preview-cancel-btn"
                onClick={handleOpenWarningModal}
                style={{
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  boxShadow: 'none',
                  width: '100%',
                  padding: '12px 16px',
                  border: '1px solid #32a7e8',
                  boxSizing: 'border-box',
                  borderRadius: '4px',
                  fontSize: '14px',
                  lineHeight: '20px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: '#32a7e8',
                  textTransform: 'none',
                  backgroundColor: 'transparent',
                }}
              >
                Cancel
              </Button>
              {screen !== 'view' && (
                <Button
                  variant="contained"
                  className="primary-font-semibold template-right-container-details-preview-publish-btn"
                  style={{
                    ...globalStyles.mR8,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    boxShadow: 'none',
                    width: '310px',
                    padding: '12px 16px',
                    boxSizing: 'border-box',
                    borderRadius: '4px',
                    fontSize: '14px',
                    lineHeight: '20px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: 'white',
                    textTransform: 'none',
                    backgroundColor: '#32a7e8',
                    cursor: 'pointer',
                    pointerEvents: 'auto',
                  }}
                  onClick={() => {
                    if (activeTab === 1) {
                      onPublishCard(screen === 'add' ? true : false);
                    } else {
                      onPublish(screen === 'add' ? true : false);
                    }
                  }}
                  disabled={
                    templateCustomResponse?.isLoading ||
                    !templateName ||
                    !templateCategory ||
                    !templateLanguage ||
                    !(
                      templateComponenents?.find(
                        (component) =>
                          component?.type === ComponentTypeEnum.BODY
                      ) as BodyComponent
                    )?.text
                  }
                >
                  {templateCustomResponse?.isLoading ? (
                    <Spinner color="white" size="small" key={'spinner'} />
                  ) : (
                    'Submit for Approval'
                  )}
                </Button>
              )}
            </div>
          </div>
          <div className="template-management-container-body-wrapper">
            <div className="template-management-container-body">
              <div className="template-management-container-body-editor">
                {!isDevMode ? (
                  <div
                    style={{
                      ...globalStyles.flexRow,
                      ...globalStyles.flexRowAlCenterJcSpaceBetn,
                    }}
                  >
                    <span className="primary-font-regular template-management-container-header">
                      Choose the primary objective for your campaign
                    </span>

                    <ToggleSwitch
                      isDevMode={isDevMode}
                      setIsDevMode={setIsDevMode}
                    />
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    <span className="primary-font-regular template-management-container-header">
                      Template Json
                      <span
                        className="primary-font-semibold"
                        style={{ color: 'red' }}
                      >
                        *
                      </span>
                    </span>
                    <div
                      style={{
                        ...globalStyles.flexRow,
                        ...globalStyles.alignItemsCenter,
                        gap: 8,
                      }}
                    >
                      {screen === 'edit' && (
                        <span className="primary-font-regular template-management-container-header">
                          {lastEdited ? `${lastEdited} days ago` : `Just Now`}
                        </span>
                      )}
                      <ToggleSwitch
                        isDevMode={isDevMode}
                        setIsDevMode={setIsDevMode}
                      />
                    </div>
                  </div>
                )}
                {!isDevMode ? (
                  // <div className="templateForm_sec">
                  <TemplateForm
                    screen={screen}
                    setUpdatedJson={setUpdatedJson}
                    updatedJson={updatedJson}
                    headerMedia={headerMedia}
                    setHeaderMedia={setHeaderMedia}
                    uploadedFile={uploadedFile}
                    setUploadedFile={setUploadedFile}
                    isFileLoading={isFileLoading}
                    setIsFileLoading={setIsFileLoading}
                    templateDetails={templateDetails}
                    cardUploadedFile={cardUploadedFile}
                    setCardUploadedFile={setCardUploadedFile}
                    isCardFileLoading={isCardFileLoading}
                    setIsCardFileLoading={setIsCardFileLoading}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    numberOfCards={numberOfCards}
                    setNumberOfCards={setNumberOfCards}
                    isTemplateLoading={getTemplateWithIdResponse?.isLoading}
                  />
                ) : (
                  // </div>
                  <div
                    className="details_sec"
                    style={{
                      maxWidth: '746px',
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <div
                      className="dataSec"
                      style={{
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        fontSize: '14px',
                        width: '100%',
                        height: '100%',
                      }}
                    >
                      <JsonEditorComponent
                        setUpdateJson={setUpdatedJson}
                        updateJson={updatedJson}
                        disableEdit={
                          screen === 'view' || templateCustomResponse?.isLoading
                        }
                        onSave={handleSaveJson}
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="template-management-container-body-preview">
                <TemplatePreview
                  wabaUser={wabaUser}
                  headerMedia={headerMedia}
                  uploadedFile={uploadedFile}
                  isFileLoading={isFileLoading}
                  activeTab={activeTab}
                  numberOfCards={numberOfCards}
                />
                <div className="template-management-container-body-preview-bottom">
                  <span className="primary-font-regular template-management-container-body-preview-disclaimer">
                    <span className="primary-font-semibold">Note:</span> Once
                    you submit this template, it will be sent to Meta for
                    verification. After approval, you can start using this
                    template.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <WarningModal
        open={openWarningModal}
        onClose={handleCloseWarningModal}
        cancelButton={{ text: 'No', onPress: handleCloseWarningModal }}
        content={
          "The data you have entered won't be saved! Are you sure you want to cancel?"
        }
        warningIcon={SHARED_SVGS.WarningIcon}
        primaryButton={{ text: 'Yes', onPress: handleCancelTemplateScreen }}
        key={wabaId}
      />
    </>
  );
};
