import React from 'react';
import { ScreenStepper, SHARED_SVGS } from '@zonofi/shared';
import { GetStatus, GetString } from '@zonofi/zo-components';
import { CampaignActionType, PublishStatus } from '@zonofi/seller-rtk-store';

interface CampaignHeaderProps {
  steps: string[];
  currentStep: string;
  onClick: () => void;
  onClose: () => void;
  actionType: CampaignActionType;
  status?: PublishStatus;
  setActionType?: React.Dispatch<React.SetStateAction<CampaignActionType>>;
}
export const CampaignHeader: React.FC<CampaignHeaderProps> = ({
  steps,
  currentStep,
  onClick,
  onClose,
  actionType,
  status,
  setActionType,
}) => {
  const getColor = (status: PublishStatus) => {
    if (status === PublishStatus.NOT_PUBLISHED) {
      return {
        bgColor: '#fdf3ec',
        fontColor: '#F08943',
      };
    }

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  };
  return (
    <div className="create-campaign-drawer-header" style={{background: actionType === CampaignActionType.TEMPLATE_VIEW ? '#ECF0F4' : '#fff'}}>
      {actionType === CampaignActionType.CREATE_CAMPAIGN ? (
        <>
          <div className="create-campaign-drawer-header-back-icon-header">
            <img
              alt="right"
              src={SHARED_SVGS.BackArrowLT}
              style={{
                cursor: 'pointer',
              }}
              width={'16px'}
              height={'16px'}
              onClick={() => {
                if (currentStep !== 'Details') {
                  onClick();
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
          <ScreenStepper steps={steps} activeStep={currentStep} />
        </>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <GetString
            text={
              actionType === CampaignActionType.TEMPLATE_VIEW
                ? 'Create Campaign'
                : CampaignActionType.CAMPAIGN_EDIT
                ? 'Edit Campaign'
                : CampaignActionType.CUSTOMER_EDIT
                ? 'Edit Customer'
                : 'Edit Product'
            }
            fontSize="16px"
            fontStyle="semibold"
            style={{ marginRight: 4 }}
          />
          {status && !(actionType === CampaignActionType.TEMPLATE_VIEW) && (
            <GetStatus
              text={status}
              bgColor={getColor(status).bgColor}
              fontColor={getColor(status).fontColor}
              customStyles={{ marginTop: 4 }}
            />
          )}
        </div>
      )}

      <div className="create-campaign-drawer-header-coin-close-btn">
        {!(actionType === CampaignActionType.TEMPLATE_VIEW) && (
          <div className="create-campaign-drawer-header-coin">
            <img alt="zo-coin" src={SHARED_SVGS.ZoCoinIcon} />
            <GetString text="2000" fontStyle="semibold" />
          </div>
        )}

        <SHARED_SVGS.CloseCross
          onClick={() => onClose()}
          style={{ width: '16px', height: '16px', cursor: 'pointer' }}
        />
      </div>
    </div>
  );
};
