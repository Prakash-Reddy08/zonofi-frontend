import {
    closeChatActionDrawer,
    dispatch,
    getChatActionDrawer,
    useAppSelector,
  } from '@zonofi/seller-rtk-store';
import React, { useContext, useEffect, useState } from 'react';
import { DrawerWrapper } from '../../drawer-wrapper';

  
  export const ChatActionViewCampaignDrawer: React.FC<{
    isWindowComponent?: boolean;

    onCloseCampaignDetailsWindow?: () => void;
  }> = ({
    isWindowComponent,
    onCloseCampaignDetailsWindow,
  }) => {
    const actionDrawer = useAppSelector(getChatActionDrawer);
    const { open, entityId: campaignId, customerId } = actionDrawer;
  
    const onCloseActionDrawer = () => {
      dispatch(closeChatActionDrawer());
      onCloseCampaignDetailsWindow && onCloseCampaignDetailsWindow();
    };
  
  
    const drawerComponent = (mainComponent: any) => {
      return (
        <DrawerWrapper open={open} onClose={onCloseActionDrawer}>
          {mainComponent}
        </DrawerWrapper>
      );
    };
  
    const windowComponent = (mainComponent: any) => {
      return mainComponent;
    };
  
  
    const mainComponent = (
      <main className="campaign-container">

      </main>
    );
  
    if (isWindowComponent) {
      return windowComponent(mainComponent);
    }
    return drawerComponent(mainComponent);
  };
  