import React from 'react';
import { globalStyles, ScreenStepper, SHARED_SVGS } from '@zonofi/shared';
import { GetStatus, GetString } from '@zonofi/zo-components';
import {
  CampaignActionType,
  CampaignDetails,
  PublishStatus,
} from '@zonofi/seller-rtk-store';
import { CampaignDataProps } from '../CreateCampaignsDrawer';

interface CampaignHeaderProps {
  steps: string[];
  currentStep: string;
  onClick: () => void;
  onClose: () => void;
  actionType: CampaignActionType;
  campaginDetails?: CampaignDetails;
}
export const CampaignHeader: React.FC<CampaignHeaderProps> = ({
  steps,
  currentStep,
  onClick,
  onClose,
  actionType,
  campaginDetails,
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
    <div className="view-create-campaign-drawer-header">
      {actionType === CampaignActionType.CREATE_CAMPAIGN ? (
        <>
          <div className="view-create-campaign-drawer-header-back-icon-header">
            <GetString
              text="Create Campaign"
              fontSize="16px"
              fontStyle="semibold"
            />
          </div>
          <ScreenStepper steps={steps} activeStep={currentStep} />
        </>
      ) : (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          <div
            style={{ ...globalStyles.mR10, cursor: 'pointer' }}
            onClick={() => {
              onClose();
            }}
          >
            <img src={SHARED_SVGS.ArrowLeft} alt="" />
          </div>
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
            }}
          >
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <GetString
                text={campaginDetails?.campaignName ?? '<not-available>'}
                fontSize="14px"
                fontStyle="semibold"
                fontColor="#595959"
                style={globalStyles.mR4}
              />
              {campaginDetails?.status && (
                <GetStatus
                  text={campaginDetails?.status}
                  bgColor={getColor(campaginDetails?.status).bgColor}
                  fontColor={getColor(campaginDetails?.status).fontColor}
                />
              )}
            </div>

            <GetString
              text={
                actionType === CampaignActionType.CAMPAIGN_EDIT
                  ? 'Edit Campaign'
                  : actionType === CampaignActionType.CUSTOMER_EDIT
                  ? 'Edit Customer'
                  : 'Edit Product'
              }
              fontSize="14px"
              fontColor="#595959"
              fontStyle="regular"
            />
          </div>
        </div>
      )}

      <div className="view-create-campaign-drawer-header-coin-close-btn">
        {/* <div className="view-create-campaign-drawer-header-coin">
          <img alt="zo-coin" src={SHARED_SVGS.ZoCoinIcon} />
          <GetString text="2000" fontStyle='semibold'/>
        </div> */}
        <SHARED_SVGS.CloseCross
          onClick={() => onClose()}
          style={{ width: '16px', height: '16px', cursor: 'pointer' }}
        />
      </div>
    </div>
  );
};
