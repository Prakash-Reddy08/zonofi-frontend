import React, { useContext, useMemo, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import {
  useAppSelector,
  getCurrentChannel,
  dispatch,
  closeChatActionDrawer,
  getChatActionDrawer,
} from '@zonofi/seller-rtk-store';
import { ChatDetailsHeader } from './chat-details-header';
import { DrawerWrapper } from '../../drawer-wrapper';
import './create-campaigns.scss';

interface ChatDrawerForCreateCampaign {}

export const ChatDrawerForCreateCampaign: React.FC<
  ChatDrawerForCreateCampaign
> = () => {
  const { theme } = useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const [searchActive, setSearchActive] = useState<boolean>(false);
  const [searchKey, setSearchKey] = useState<string>('');
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
    setSearchActive(false);
    setSearchKey('');
  };
  const data = [];

  const renderEmptyView = () => {
    return (
      <main className="empty-container">
        <ChatDetailsHeader onClose={onCloseActionDrawer} />
        <div className="empty-campaigns-container">
          <div className="heading" style={theme.fontConfig.semiBold}>
            No campaign yet!
          </div>
          <div className="description" style={theme.fontConfig.regular}>
            No campaign has been created yet. Please create a campaign and send
            it to the customer.
          </div>
          <div
            className="create-button comms-font-size-regular"
            style={theme.fontConfig.semiBold}
          >
            Create Campaign
          </div>
        </div>
      </main>
    );
  };

  return (
    <DrawerWrapper open={actionDrawer.open} onClose={onCloseActionDrawer}>
      {data?.length > 0 ? (
        <main className="chat-drawer-main create-campaign-container">
          <ChatDetailsHeader onClose={onCloseActionDrawer} />
        </main>
      ) : (
        renderEmptyView()
      )}
    </DrawerWrapper>
  );
};
