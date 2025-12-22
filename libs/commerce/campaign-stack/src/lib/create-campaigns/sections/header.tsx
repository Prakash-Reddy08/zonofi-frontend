import React from 'react';
import {
  CustomBeacon,
  CustomSvg,
  globalStyles,
  Hoverable,
  SHARED_SVGS,
  TexWithTruncate,
} from '@zonofi/shared';
import { DualButton, GetStatus, GetString } from '@zonofi/zo-components';
import {
  CampaignActionType,
  dispatch,
  PublishStatus,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  CampaignDataProps,
  getIsTourActive,
  getActiveChecklistItemIndex,
  getTourDataFromFirbase,
  getActiveTourTooltipIndex,
  updateActiveTourTooltipIndex,
  updateShowChecklistCompletionModal,
  updateTourItemsThroughNormalFlow,
  updateTourProgress,
  CampaignTemplate,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useFooter } from '../hooks/useFooter';
import { CustomerAddDrawer } from '@zonofi/commerce-customers-stack';
import { fileData } from '../hooks/useCustomerUpload';
import { ScreenStepper } from '../views/screen-stepper/screen-stepper';
import { useLocation } from 'react-router-dom';

interface CampaignHeaderProps {
  steps?: string[];
  currentStep: string;
  onClick?: () => void;
  onClose: () => void;
  actionType: CampaignActionType;
  status?: PublishStatus;
  setActionType?: React.Dispatch<React.SetStateAction<CampaignActionType>>;
  fileData: fileData;
  fileSize?: {
    size: number;
    unit: string;
  };
  setWarningModal?: React.Dispatch<React.SetStateAction<boolean>>;
  isFileParsed?: boolean;
  campaignData: CampaignDataProps;
  onButtonClick: () => void;
  onClickPublish: (publishedNow: boolean) => Promise<void>;
  onChange: (key: string, val: any) => void;
  error: string;
  onCloseDrawer?: () => void;
  setCurrentStep?: React.Dispatch<React.SetStateAction<string>>;
  setShowTemplateSelectWarning?: React.Dispatch<React.SetStateAction<boolean>>;
  setPublishNow?: React.Dispatch<React.SetStateAction<boolean>>;
  isSendCampaignLoading?: boolean;
  isDraft?: boolean;
  currentCampaignTemplateId?: string;
  selectedTemplate?: CampaignTemplate;
  setWarningModalTemplate?: React.Dispatch<React.SetStateAction<boolean>>;
  isCreationPage?: boolean;
}
export const CampaignHeader: React.FC<CampaignHeaderProps> = ({
  steps,
  currentStep,
  onClick,
  onClose,
  actionType,
  status,
  setActionType,
  fileData,
  fileSize,
  setWarningModal,
  isFileParsed,
  onButtonClick,
  campaignData,
  onClickPublish,
  onChange,
  error,
  onCloseDrawer,
  setCurrentStep,
  setShowTemplateSelectWarning,
  setPublishNow,
  isSendCampaignLoading,
  isDraft,
  currentCampaignTemplateId,
  selectedTemplate,
  setWarningModalTemplate,
  isCreationPage,
}) => {
  const location = useLocation();
  const campaignId =
    location?.pathname?.split('/')?.at(-1) === 'campaigns'
      ? (campaignData?.selectedCampaignId ?? '')
      : location?.pathname?.split('/')?.at(-1);
  const isTourActive = useAppSelector(getIsTourActive);
  const activeTourStepIndex = useAppSelector(getActiveTourTooltipIndex);
  const activeChecklistItemIndex = useAppSelector(getActiveChecklistItemIndex);
  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);
  const {
    openAddProductDrawer,
    openAddCustomerDrawer,
    setOpenCustomerDrawer,
    setOpenAddProductDrawer,
    primaryButtonStatus,
    isSaveDisabled,
  } = useFooter({ currentStep, campaignData, fileData, error, actionType });

  const isEditFlow =
    location?.pathname?.split('/')?.at(-1) === 'campaigns' ? false : true;

  const getColor = (status: PublishStatus) => {
    if (status === PublishStatus.NOT_PUBLISHED) {
      return {
        bgColor: '#fdf3ec',
        fontColor: '#F08943',
      };
    }

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  };

  const renderColseIcon = () => (
    <Hoverable>
      {(isHovered) => (
        <div
          className="create-campaign-header-coin-close-btn"
          style={{ backgroundColor: isHovered ? '#ebf6fd' : 'transparent' }}
          onClick={() => {
            onCloseDrawer && onCloseDrawer();
            onClose();
            dispatch(updateSearchActive(false));
            dispatch(updateSearchKey(''));
          }}
        >
          <CustomSvg
            svg={SHARED_SVGS.CrossIconComponent}
            colors={{ fill: isHovered ? '#32A7E8' : '#000000' }}
          />
        </div>
      )}
    </Hoverable>
  );
  return (
    <div className="create-campaign-header">
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcSpaceBetn,
          width: '75%',
        }}
      >
        {actionType === CampaignActionType.CREATE_CAMPAIGN ||
        actionType === CampaignActionType.TEMPLATE_VIEW ? (
          <>
            <div className="create-campaign-header-back-icon-header">
              {currentStep === 'Template' ? (
                renderColseIcon()
              ) : (
                <img
                  alt="back-btn"
                  src={SHARED_SVGS.LeftArrowIcon}
                  height={'20px'}
                  width={'20px'}
                  onClick={() => {
                    if (!isSendCampaignLoading) {
                      onClick && onClick();
                      if (currentStep === 'Details') {
                        setActionType &&
                          setActionType(CampaignActionType.TEMPLATE_VIEW);
                      }
                    }
                  }}
                  style={{
                    cursor: isSendCampaignLoading ? 'default' : 'pointer',
                  }}
                />
              )}

              <GetString
                text={campaignId ? 'Edit Campaign' : 'Create Campaign'}
                fontSize="16px"
                fontStyle="semibold"
              />
            </div>
            <ScreenStepper
              steps={steps ?? []}
              activeStep={currentStep ?? ''}
              isEditFlow={isEditFlow}
              setCurrentStep={(val: string) => {
                if (!isSendCampaignLoading) {
                  setCurrentStep?.(val);
                  if (val === 'Template') {
                    setActionType &&
                      setActionType(CampaignActionType.TEMPLATE_VIEW);
                  }
                }
              }}
            />
          </>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ ...globalStyles.mR10 }}>{renderColseIcon()}</div>
            <GetString
              text={
                actionType === CampaignActionType.UPLOAD_CUSTOMER
                  ? 'Upload from File'
                  : actionType === CampaignActionType.CAMPAIGN_EDIT
                    ? 'Edit Campaign'
                    : actionType === CampaignActionType.CUSTOMER_EDIT
                      ? 'Edit Customer'
                      : 'Edit Product'
              }
              fontSize="16px"
              fontStyle="semibold"
              style={{ marginRight: 4 }}
            />
            {status && (
              <GetStatus
                text={status}
                bgColor={getColor(status).bgColor}
                fontColor={getColor(status).fontColor}
                customStyles={{ marginTop: 4 }}
              />
            )}
          </div>
        )}
      </div>

      {actionType === CampaignActionType.UPLOAD_CUSTOMER && isFileParsed ? (
        <div className="create-campaign-header-upload-preview">
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <img src={SHARED_SVGS.FileNew} style={{ ...globalStyles.mR10 }} />
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
                ...globalStyles.mR4,
              }}
            >
              <TexWithTruncate
                title={fileData?.fileName ?? '-'}
                truncateValue={26}
                fontSize={12}
                fontStyle={'semibold'}
              />
              <GetString
                text={`${fileSize?.size}${fileSize?.unit}`}
                fontColor="#8C8C8C"
                fontSize="10px"
                style={{ marginTop: 0 }}
              />
            </div>
          </div>
          <div
            style={{ cursor: 'pointer' }}
            onClick={() => {
              setWarningModal && setWarningModal(true);
            }}
          >
            <SHARED_SVGS.DeleteIcon color="#DD360C" height={20} width={20} />
          </div>
        </div>
      ) : (
        <>
          {actionType === CampaignActionType.CREATE_CAMPAIGN ||
          actionType === CampaignActionType.TEMPLATE_VIEW ? (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              {(currentStep === 'Products' ||
                (currentStep === 'Customers' &&
                  campaignData?.whatsAddEnabled)) && (
                <DualButton
                  primary={{
                    text: 'Skip',
                    onClick: () => {
                      onButtonClick();
                    },
                    disabled: false,
                    backgroundColor: 'transparent',
                    borderRadius: '4px',
                    font: 'semibold',
                    fontColor: '#32A7E8',
                  }}
                  buttonStyles={{
                    ...globalStyles.mR16,
                  }}
                />
              )}
              <DualButton
                primary={{
                  isLoading: isSendCampaignLoading,
                  loadingText: '...please wait',
                  text:
                    currentStep === 'Template'
                      ? 'Next'
                      : currentStep === 'Details'
                        ? 'Next'
                        : currentStep === 'Products'
                          ? 'Next'
                          : currentStep === 'Audience'
                            ? 'Next'
                            : currentStep === 'Settings'
                              ? campaignData.scheduleEnable
                                ? 'Schedule Campaign'
                                : campaignData?.audienceType === 'ctwa' ||
                                    campaignData?.audienceType === 'events'
                                  ? 'Activate Campaign'
                                  : isEditFlow
                                    ? 'Save'
                                    : 'Publish Campaign'
                              : campaignData?.audienceType === 'ctwa' ||
                                  campaignData?.audienceType === 'events'
                                ? 'Activate Campaign'
                                : isEditFlow
                                  ? 'Save'
                                  : 'Publish Campaign',
                  onClick: () => {
                    if (currentStep === 'Details') {
                      onClickPublish(false);
                      onButtonClick();
                    } else if (currentStep === 'Settings') {
                      onClickPublish(
                        campaignData.scheduleEnable || isEditFlow ? false : true
                      );
                      setPublishNow &&
                        setPublishNow(
                          _.isEmpty(campaignData.startDate) && !isEditFlow
                            ? true
                            : false
                        );
                    } else if (currentStep === 'Template') {
                      if (
                        (campaignId &&
                          selectedTemplate?.template?.id !==
                            currentCampaignTemplateId) ||
                        (campaignId && isCreationPage)
                      ) {
                        setWarningModalTemplate &&
                          setWarningModalTemplate(true);
                      } else if (campaignId || selectedTemplate?.template) {
                        onButtonClick();
                        setActionType &&
                          setActionType(CampaignActionType.CREATE_CAMPAIGN);
                      } else {
                        setShowTemplateSelectWarning &&
                          setShowTemplateSelectWarning(true);
                        dispatch(updateSearchActive(false));
                        dispatch(updateSearchKey(''));
                      }
                    } else if (currentStep === 'Audience') {
                      onClickPublish(false);
                    } else {
                      if (isTourActive) {
                        if (activeTourStepIndex === 10) {
                          dispatch(
                            updateActiveTourTooltipIndex(
                              activeTourStepIndex + 1
                            )
                          );
                          const checklistItemId = tourDataFromFirebase?.find(
                            (item) => item?.order === activeChecklistItemIndex
                          )?.id;
                          checklistItemId &&
                            updateTourProgress(checklistItemId);
                          dispatch(updateShowChecklistCompletionModal(3));
                        }
                      } else {
                        updateTourItemsThroughNormalFlow(
                          false,
                          tourDataFromFirebase,
                          9
                        );
                      }
                      onButtonClick();
                    }
                  },
                  styles: {
                    ...(currentStep === 'Preview'
                      ? { padding: '2px 16px' }
                      : { padding: '0px 16px' }),
                  },
                  showArrow: currentStep === 'Preview' ? false : true,
                  isSendButton: currentStep === 'Preview' ? true : false,
                  font: 'semibold',
                  borderRadius: '4px',
                  disabled: !primaryButtonStatus,
                  backgroundColor: !primaryButtonStatus ? '#7EC8F1' : '#32A7E8',
                }}
                secondary={undefined}
              />
            </div>
          ) : (
            actionType === CampaignActionType.CAMPAIGN_EDIT && (
              <div
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <DualButton
                  primary={{
                    text: 'Save ',
                    onClick: () => {
                      onChange('publishNow', false);
                      setPublishNow && setPublishNow(false);
                      onClickPublish(false);
                      onCloseDrawer && onCloseDrawer();
                      if (isTourActive) {
                        if (activeTourStepIndex === 8) {
                          const checklistItemId = tourDataFromFirebase?.find(
                            (tour) => tour.order === activeChecklistItemIndex
                          )?.id;
                          checklistItemId &&
                            updateTourProgress(checklistItemId);
                          dispatch(
                            updateActiveTourTooltipIndex(
                              activeTourStepIndex + 1
                            )
                          );
                        }
                      } else {
                        updateTourItemsThroughNormalFlow(
                          false,
                          tourDataFromFirebase,
                          8
                        );
                      }
                    },
                    showTick: true,
                    disabled: isSaveDisabled,
                    backgroundColor: isSaveDisabled ? '#999' : '#32A7E8',
                    borderRadius: '4px',
                    font: 'semibold',
                    width: '169px',
                  }}
                  customClassName="tour-campaign-save-button"
                />
                {isTourActive && activeTourStepIndex === 8 && (
                  <CustomBeacon
                    style={{ top: 'calc(50% - 8px)', left: '-8px' }}
                  />
                )}
              </div>
            )
          )}
        </>
      )}
      {openAddCustomerDrawer && (
        <CustomerAddDrawer
          isOpenDrawer={openAddCustomerDrawer}
          setIsOpenDrawer={setOpenCustomerDrawer}
          getCustomers={() => null}
          customerDetailsResponse={undefined}
          getCustomerDetailsIsLoading={false}
          getCustomerDetailsIsError={false}
        />
      )}
    </div>
  );
};
