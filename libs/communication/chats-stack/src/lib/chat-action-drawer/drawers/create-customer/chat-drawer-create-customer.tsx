import React, { useState } from 'react';
import { Drawer, Tab, Tabs } from '@mui/material';
import {
  ChatActionType,
  MessageType,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Avatar } from '../../../avatar';
import {
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
// import { ChatDrawerCreateOrderUploadFileTab } from './chat-drawer-create-order-upload-file';
// import { ChatDrawerForCreateOrderInputText } from './chat-drawer-create-order-input-text';
import { COMMS_SVGS } from '@zonofi/communication-components';

type TabType = 'UploadFile' | 'InputText';

interface ChatDrawerForCreateCustomerProps {
  publishMessage: (
    type: MessageType,
    data: File | string,
    text?: string
  ) => void;
}

export const ChatDrawerForCreateCustomer: React.FC<
  ChatDrawerForCreateCustomerProps
> = ({ publishMessage }) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};
  const [currentTab, setCurrentTab] = useState<TabType>('UploadFile');

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const isOpen = actionDrawer?.open;

  const onCloseDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_ORDERS,
        suggestions: [],
        entityId: null,
        customerId: '',
        timetoken: '',
      })
    );
  };

  const renderTabs = () => {
    return (
      <Tabs
        value={currentTab}
        onChange={(e, newVal: TabType) => {
          setCurrentTab(newVal);
        }}
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-around',
        }}
      >
        <Tab
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            color: currentTab !== 'UploadFile' ? '#808285' : '#285376',
            textTransform: 'none',
            flex: 1,
            width: '40%',
          }}
          value={'UploadFile'}
          label={
            <span
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                color: currentTab !== 'UploadFile' ? '#808285' : '#285376',
              }}
            >
              Customer Info
            </span>
          }
        />
        <Tab
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 12,
            color: currentTab !== 'InputText' ? '#808285' : '#285376',
            textTransform: 'none',
            flex: 1,
            width: '40%',
          }}
          value={'InputText'}
          label={
            <span
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                color: currentTab !== 'InputText' ? '#808285' : '#285376',
              }}
            >
              Other Details
            </span>
          }
        />
      </Tabs>
    );
  };

  return (
    <Drawer
      open={isOpen}
      onClose={onCloseDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '30%', overflowX: 'hidden', zIndex: 999999 },
      }}
      id="chat-drawer-root"
    >
      <div className="chat-drawer-main" style={{ background: 'white' }}>
        <div className="header">
          <div className="title">
            <span className="heading" style={theme.fontConfig.regular}>
              Create Customer
            </span>
            <span className="sub-heading">
              <Avatar
                size="mini"
                imgUrl={SHARED_SVGS.SidebarSalesIcon}
                title={channelName}
                id={id}
              />
              New Customer
            </span>
          </div>
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <div className="divider" />
        <div className="contents">
          {renderTabs()}
          {/* {currentTab === 'UploadFile' ? (
            <ChatDrawerCreateOrderUploadFileTab
              onCloseDrawer={onCloseDrawer}
              publishMessage={publishMessage}
            />
          ) : (
            <ChatDrawerForCreateOrderInputText
              onCloseDrawer={onCloseDrawer}
              publishMessage={publishMessage}
            />
          )} */}
        </div>
      </div>
    </Drawer>
  );
};
