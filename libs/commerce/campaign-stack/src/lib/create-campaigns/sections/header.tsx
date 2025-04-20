import React from 'react';
import {
  CustomSvg,
  globalStyles,
  ScreenStepper,
  SHARED_SVGS,
  TexWithTruncate,
} from '@zonofi/shared';
import { DualButton, GetStatus, GetString } from '@zonofi/zo-components';
import { CampaignActionType, PublishStatus } from '@zonofi/seller-rtk-store';

import _ from 'lodash';
import { CampaignDataProps } from '../CreateCampaigns';
import { useFooter } from '../hooks/useFooter';
import { ProductAddDrawer } from '@zonofi/commerce-products-stack';
import { CustomerAddDrawer } from '@zonofi/commerce-customers-stack';
import { fileData } from '../hooks/useCustomerUpload';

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
}) => {
  const {
    openAddProductDrawer,
    openAddCustomerDrawer,
    setOpenCustomerDrawer,
    setOpenAddProductDrawer,
    getPrimaryButtonStatus,
    isSaveDisabled,
  } = useFooter({ currentStep, campaignData, fileData, error, actionType });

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
    <div className="create-campaign-header-coin-close-btn">
      <SHARED_SVGS.CloseCross
        onClick={() => onClose()}
        style={{
          cursor: 'pointer',
        }}
      />
    </div>
  );
  return (
    <div className="create-campaign-header">
      {actionType === CampaignActionType.CREATE_CAMPAIGN ||
      actionType === CampaignActionType.TEMPLATE_VIEW ? (
        <>
          <div className="create-campaign-header-back-icon-header">
            {currentStep !== 'Template' ? (
              <SHARED_SVGS.CloseCross
                style={{
                  cursor: 'pointer',
                }}
                onClick={() => {
                  if (currentStep !== 'Details') {
                    onClick && onClick();
                  } else {
                    setActionType &&
                      setActionType(CampaignActionType.TEMPLATE_VIEW);
                  }
                }}
              />
            ) : (
              // <img
              //   alt="right"
              //   src={SHARED_SVGS.CloseCrossSvg}
              //   style={{
              //     cursor: 'pointer',
              //   }}
              //   width={'24px'}
              //   height={'24px'}

              renderColseIcon()
            )}

            <GetString
              text="Create Campaign"
              fontSize="16px"
              fontStyle="semibold"
            />
          </div>
          <ScreenStepper steps={steps ?? []} activeStep={currentStep ?? ''} />
        </>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {actionType === CampaignActionType.UPLOAD_CUSTOMER && (
            <div style={{ ...globalStyles.mR10 }}>{renderColseIcon()}</div>
          )}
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
            <CustomSvg
              svg={SHARED_SVGS?.DeleteIconComponent}
              colors={{
                fill: '#DD360C',
              }}
              height={20}
              width={20}
            />
          </div>
        </div>
      ) : (
        <>
          {actionType === CampaignActionType.TEMPLATE_VIEW && (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <DualButton
                primary={{
                  text: 'Next',
                  onClick: () => {
                    if (
                      currentStep === 'Details' ||
                      currentStep === 'Products'
                    ) {
                      onClickPublish(false);
                      onButtonClick();
                    } else if (currentStep === 'Preview') {
                      onClickPublish(
                        _.isEmpty(campaignData.startDate) ? true : false
                      );
                    } else {
                      onButtonClick();
                    }
                  },
                  styles: { padding: '0px 16px' },
                  font: 'semibold',
                  borderRadius: '4px',
                  disabled: true,
                  backgroundColor: '#7EC8F1',
                }}
                showArrow={true}
                
                secondary={undefined}
              />
            </div>
          )}

          {actionType === CampaignActionType.CREATE_CAMPAIGN ? (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <DualButton
                primary={{
                  text:
                    currentStep === 'Details'
                      ? 'Select Products'
                      : currentStep === 'Products'
                      ? 'Continue to select Customers'
                      : currentStep === 'Customers'
                      ? 'Go to Preview'
                      : currentStep === 'Preview'
                      ? _.isEmpty(campaignData.startDate)
                        ? 'Publish Now'
                        : 'Save & Schedule'
                      : 'Publish Now',
                  onClick: () => {
                    if (
                      currentStep === 'Details' ||
                      currentStep === 'Products'
                    ) {
                      onClickPublish(false);
                      onButtonClick();
                    } else if (currentStep === 'Preview') {
                      onClickPublish(
                        _.isEmpty(campaignData.startDate) ? true : false
                      );
                    } else {
                      onButtonClick();
                    }
                  },
                  styles: { padding: '0px 16px' },
                  font: 'semibold',
                  borderRadius: '4px',
                  disabled: !getPrimaryButtonStatus(),
                  backgroundColor: !getPrimaryButtonStatus()
                    ? '#7EC8F1'
                    : '#32A7E8',
                }}
                showArrow={currentStep === 'Preview' ? false : true}
                secondary={undefined}
              />
              {currentStep === 'Products' && (
                <DualButton
                  primary={{
                    text: 'Skip',
                    onClick: () => {
                      onButtonClick();
                    },
                    disabled: false,

                    backgroundColor: '#32A7E8',
                    borderRadius: '4px',
                    font: 'semibold',
                  }}
                  buttonStyles={{
                    ...globalStyles.mL16,
                  }}
                />
              )}
            </div>
          ) : (
            actionType === CampaignActionType.CUSTOMER_EDIT && (
              <DualButton
                primary={{
                  text: 'Done',
                  onClick: () => {
                    onCloseDrawer && onCloseDrawer();
                  },
                  disabled: isSaveDisabled,
                  backgroundColor: isSaveDisabled ? '#999' : '#32A7E8',
                  borderRadius: '4px',
                }}
              />
            )
          )}
        </>
      )}

      <CustomerAddDrawer
        isOpenDrawer={openAddCustomerDrawer}
        setIsOpenDrawer={setOpenCustomerDrawer}
        getCustomers={() => null}
        customerDetailsResponse={undefined}
        getCustomerDetailsIsLoading={false}
        getCustomerDetailsIsError={false}
      />
      <ProductAddDrawer
        isOpenDrawer={openAddProductDrawer}
        setIsOpenDrawer={setOpenAddProductDrawer}
        getProducts={() => null}
        productDetailsResponse={[]}
        productDetailsResponseIsLoading={false}
        productDetailsDivisionSummary={undefined}
      />
    </div>
  );
};
