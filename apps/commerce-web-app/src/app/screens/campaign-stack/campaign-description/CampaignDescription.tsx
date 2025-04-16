import { WhatsappTemplateData } from '@zonofi/seller-rtk-store';
import './campaign-description.scss'

import React from 'react';

export const CampaignDescription: React.FC<{
  templateDetails: WhatsappTemplateData;
}> = ({ templateDetails }) => {
  const campaign = templateDetails as WhatsappTemplateData;
  const campaignBody = campaign?.components?.find((x) => x?.type === 'BODY');
  const campaginDescription = campaignBody?.text ?? '';

  return (
    <div className="campaignDescription-container">
      {campaginDescription?.length > 60
        ? campaginDescription?.slice(0, 60) + '...'
        : campaginDescription}


    </div>
  );
};
