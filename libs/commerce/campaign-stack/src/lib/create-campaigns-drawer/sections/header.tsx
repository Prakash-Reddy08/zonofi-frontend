import React from 'react';
import {
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  globalStyles,
  ScreenStepper,
  SHARED_SVGS,
  TexWithTruncate,
} from '@zonofi/shared';
import { GetStatus, GetString } from '@zonofi/zo-components';
import { CampaignActionType, PublishStatus } from '@zonofi/seller-rtk-store';
import { fileData } from '../hooks/useCustomerUpload';
import _ from 'lodash';
import { useNavigate } from 'react-router-dom';
import { Z_PNGS, Z_SVGS } from '@zonofi/seller-design-system';

interface CampaignHeaderProps {
  steps?: string[];
  currentStep?: string;
  onClick?: () => void;
  onClose: () => void;
  actionType: CampaignActionType;
  status?: PublishStatus;
  setActionType?: React.Dispatch<React.SetStateAction<CampaignActionType>>;
  fileData?: fileData;
  fileSize?: {
    size: number;
    unit: string;
  };
  setWarningModal?: React.Dispatch<React.SetStateAction<boolean>>;
  isFileParsed?: boolean;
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
}) => {
  const navigate = useNavigate();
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
    <div className="create-campaign-drawer-header-coin-close-btn">
      <button
        type="button"
        disabled={true}
        className="create-campaign-drawer-header-coin-close-btn-container"
      >
        <span>Next</span>
        <img src={Z_SVGS?.arrowRight} alt="arrowRight" />
      </button>
    </div>
  );
  return (
    <div className="create-campaign-drawer-header">
      {actionType === CampaignActionType.CREATE_CAMPAIGN ||
      actionType === CampaignActionType.TEMPLATE_VIEW ? (
        <>
          <div className="create-campaign-drawer-header-back-icon-header">
            <img
              alt="right"
              src={Z_SVGS.closeCrossIcon}
              style={{
                cursor: 'pointer',
              }}
              width={'20px'}
              height={'20px'}
              onClick={() => {
                if (currentStep === 'Template') {
                  navigate(CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST);
                } else if (currentStep !== 'Details') {
                  onClick && onClick();
                } else {
                  setActionType &&
                    setActionType(CampaignActionType.TEMPLATE_VIEW);
                }
              }}
            />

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
                : // : actionType === CampaignActionType.TEMPLATE_VIEW
                // ? 'Create Campaign'
                actionType === CampaignActionType.CAMPAIGN_EDIT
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
        <div className="create-campaign-drawer-header-upload-preview">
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
        actionType !== CampaignActionType.UPLOAD_CUSTOMER && renderColseIcon()
      )}
    </div>
  );
};
