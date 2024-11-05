import React from 'react';
import { ScreenStepper, SHARED_SVGS } from '@zonofi/shared';
import { GetString } from '@zonofi/ui-components';

export const CampaignHeader: React.FC = () => {
  return (
    <div className="create-campaign-drawer-header">
      <GetString text="Create Campaign" fontSize="16px" fontStyle="semibold" />
      <ScreenStepper steps={['1', '2', '3']} activeStep={'1'} />
      <SHARED_SVGS.CloseCross
        onClick={() => {}}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
      />
    </div>
  );
};
