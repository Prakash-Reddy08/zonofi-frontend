import React from 'react';
import { CampaignHeader } from './sections/header';
import { Campaign } from './sections/campaign';
import { CampaignFooter } from './sections/footer';
import './create-campaign-drawer.scss';
import { DrawerWrapperNew } from '@zonofi/ui-components';

interface CreateCampaignDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const CreateCampaignDrawer: React.FC<CreateCampaignDrawerProps> = ({open, onClose}) => {
  const [campaignData, setCampaignData] = React.useState();
  const onCloseActionDrawer = () => {
    onClose();
  };
  return (
    <DrawerWrapperNew
      width="800px"
      open={open}
      onClose={onCloseActionDrawer}
      variant="default"
    >
      <div className="create-campaign-drawer">
        <CampaignHeader />
        <Campaign />
        <CampaignFooter />
      </div>
    </DrawerWrapperNew>
  );
};
