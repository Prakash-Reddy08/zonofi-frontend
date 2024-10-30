import React from 'react';

import { GetString } from '../../../ui-components/src';
import { ScreenStepper, SHARED_SVGS } from '../../../shared/src';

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
