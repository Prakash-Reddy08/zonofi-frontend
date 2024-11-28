import React, { useState } from 'react';
import { DrawerWrapper } from '@zonofi/commerce-common';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../assets';
import { colors } from '@zonofi/shared';
import './chat-drawer-create-campaign.scss';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { useChatDrawerCreateCampaign } from './hooks/useChatDrawerCreateCampaign';
import { ChatDrawerCreateCampaignFromTemplate } from './chat-drawer-create-campaign-from-template';

export const ChatDrawerCreateCampaign: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };
  const { createCampaignFrom, setCreateCampaignFrom } =
    useChatDrawerCreateCampaign();
  return (
    <DrawerWrapper
      open={actionDrawer.open}
      onClose={onCloseActionDrawer}
      width={'62%'}
    >
      <div className="create-campaign">
        <div className="create-campaign-header">
          <span style={{ ...theme.fontConfig.semiBold }}>Create Campaign</span>
          <COMMS_SVGS.CloseCross
            height={16}
            width={16}
            color={colors.black.color}
            onClick={onCloseActionDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <div className="create-campaign-body">
          <ChatDrawerCreateCampaignFromTemplate
            setCreateCampaignFrom={setCreateCampaignFrom}
          />
        </div>
      </div>
    </DrawerWrapper>
  );
};
