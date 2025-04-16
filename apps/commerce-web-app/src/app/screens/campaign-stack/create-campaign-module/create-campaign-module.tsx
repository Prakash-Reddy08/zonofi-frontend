import React, { useState } from 'react';
import { CreateCampaignDrawer } from '@zonofi/commerce-campaign-stack';
import { CampaignActionType } from '@zonofi/seller-rtk-store';

export const CreateCampaignModule: React.FC = () => {
  const [actionType, setActionType] = useState<CampaignActionType>(
    CampaignActionType.TEMPLATE_VIEW
  );
  return (
    <div>
      <CreateCampaignDrawer
        open={true}
        onClose={() => {
          setActionType(CampaignActionType.TEMPLATE_VIEW);
        }}
        actionType={actionType}
        setActionType={setActionType}
      />
    </div>
  );
};
