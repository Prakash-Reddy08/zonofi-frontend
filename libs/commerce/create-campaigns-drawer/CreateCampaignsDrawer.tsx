import React from 'react';
import { CampaignHeader } from './sections/header';
import { Campaign } from './sections/campaign';
import { CampaignFooter } from './sections/footer';
import './create-campaign-drawer.scss';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  useAppSelector,
} from '../../seller/rtk-store/src';
import { DrawerWrapperNew } from '../../ui-components/src';

export const CreateCampaignDrawer: React.FC = () => {
  const [campaignData, setCampaignData] = React.useState();
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };
  return (
    <DrawerWrapperNew
      width="800px"
      open={actionDrawer.open}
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
