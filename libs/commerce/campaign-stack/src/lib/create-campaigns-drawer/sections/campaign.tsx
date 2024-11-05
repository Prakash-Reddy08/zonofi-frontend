import React from 'react';
import { CampaignForm } from '../views/campaign-form';
import { GetString } from '@zonofi/ui-components';

export const Campaign: React.FC = () => {
  return (
    <div className="create-campaign-drawer-campaign-page">
      <CampaignForm />
    </div>
  );
};
