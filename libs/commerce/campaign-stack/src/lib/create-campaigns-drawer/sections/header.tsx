import React from 'react';
import { ScreenStepper, SHARED_SVGS } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';

interface CampaignHeaderProps {
  steps: string[];
  currentStep: string;
  onClick: () => void;
  onClose: () => void;
}
export const CampaignHeader: React.FC<CampaignHeaderProps> = ({
  steps,
  currentStep,
  onClick,
  onClose,
}) => {
  return (
    <div className="create-campaign-drawer-header">
      <div className="create-campaign-drawer-header-back-icon-header">
        {currentStep !== 'Details' && (
          <img
            alt="right"
            src={SHARED_SVGS.BackArrowLT}
            style={{
              cursor: 'pointer',
            }}
            width={'14px'}
            height={'14px'}
            onClick={() => onClick()}
          />
        )}
        <GetString
          text="Create Campaign"
          fontSize="16px"
          fontStyle="semibold"
        />
      </div>
      <ScreenStepper steps={steps} activeStep={currentStep} />
      <div className="create-campaign-drawer-header-coin-close-btn">
        {/* <div className="create-campaign-drawer-header-coin">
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
