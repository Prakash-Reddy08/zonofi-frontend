import React, { useState } from 'react';
import { Tab, Tabs } from '@mui/material';
import {
  NewSwitchTabs,
  ThemeContext,
  ToastType,
  TostMsg,
} from '@zonofi/shared';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChatDrawerCreateOrderUploadFileTab } from './chat-drawer-create-order-upload-file';
import { ChatDrawerForCreateOrderInputText } from './chat-drawer-create-order-input-text';
import { ChatDrawerCreateOrderProductListTab } from './chat-drawer-create-order-product-list';
import { DrawerWrapper } from '../../drawer-wrapper';
import { Toast } from '@zonofi/seller-design-system';
import { DrawerHeader } from '../drawer-header';
import { MessageType } from '@zonofi/common';
import './chat-drawer-create-order.scss';

interface ChatDrawerForCreateOrderProps {
  getCartSummary?: () => void;
  cartCount: number;
  publishMessage: (
    type: MessageType,
    data: File | string,
    text?: string
  ) => void;
}

export const ChatDrawerForCreateOrder: React.FC<
  ChatDrawerForCreateOrderProps
> = ({ publishMessage, getCartSummary, cartCount }) => {
  const { theme } = React.useContext(ThemeContext);
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });
  const [tab, setTab] = React.useState(0);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const isOpen = actionDrawer?.open;

  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
  };

  const tabs = [
    { tabName: 'Products' },
    { tabName: 'Upload CSV' },
    { tabName: 'Input Text' },
  ];

  return (
    <DrawerWrapper open={isOpen} onClose={onCloseDrawer} width={'62%'}>
      <div
        className="chat-drawer-main create-order-product-list-section"
        style={{ background: 'white' }}
      >
        <DrawerHeader
          onCloseActionDrawer={onCloseDrawer}
          action={actionDrawer?.type || ''}
        />
        <div className="divider" />
        <NewSwitchTabs
          tabs={tabs}
          selectedTab={tab}
          setSelectedTab={setTab}
          tabButtonStyle={{
            minWidth: 130,
            marginRight: 15,
            height: 48,
          }}
        />
        <div className="divider" />
        {tab === 0 ? (
          <ChatDrawerCreateOrderProductListTab
            setSelectedIds={setSelectedIds}
            selectedIds={selectedIds}
            getCartSummary={getCartSummary}
            cartCount={cartCount}
          />
        ) : tab === 1 ? (
          <div className="contents">
            <ChatDrawerCreateOrderUploadFileTab
              onCloseDrawer={onCloseDrawer}
              publishMessage={publishMessage}
              setToastMsg={setToastMsg}
            />
          </div>
        ) : (
          <div className="contents">
            <ChatDrawerForCreateOrderInputText
              onCloseDrawer={onCloseDrawer}
              publishMessage={publishMessage}
              setToastMsg={setToastMsg}
            />
          </div>
        )}
      </div>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </DrawerWrapper>
  );
};
