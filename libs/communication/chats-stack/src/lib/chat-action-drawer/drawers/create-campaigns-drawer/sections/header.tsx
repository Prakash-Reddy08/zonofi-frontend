import { GetString } from '@zonofi/ui-components';
import React from 'react';
import { COMMS_SVGS } from '../../../../assets';
import { ScreenStepper } from '@zonofi/shared';

export const CampaignHeader: React.FC = () => {
  return (
    <div className="create-campaign-drawer-header">
      <GetString text="Create Campaign" fontSize="16px" fontStyle="semibold" />
      <ScreenStepper steps={['1', '2', '3']} activeStep={'1'} />
      <COMMS_SVGS.CloseCross
        onClick={() => {}}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
      />
    </div>
  );
};
