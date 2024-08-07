import React, { useState } from 'react';
import { Tab, Tabs } from '@mui/material';
import { ThemeContext, ToastType, TostMsg } from '@zonofi/shared';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  useAppSelector,
  MessageType,
} from '@zonofi/seller-rtk-store';
import { DrawerWrapper } from '../../drawer-wrapper';
import { Toast } from '@zonofi/seller-design-system';
import './create-order.scss';
import CreateOrderUpload from './upload-section';
import ProductsCatelouge from './products-catalogue';

type TabType = 'UploadFile' | 'InputText';

interface ChatDrawerForCreateOrderProps {
  publishMessage: (
    type: MessageType,
    data: File | string,
    text?: string
  ) => void;
}

export const ChatDrawerForCreateOrder: React.FC<
  ChatDrawerForCreateOrderProps
> = ({ publishMessage }) => {
  const [uploadSection, setUploadSection] = useState(true);
  const [productCatelouge, setProductCatelouge] = useState(false);
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};
  const [currentTab, setCurrentTab] = useState<TabType>('UploadFile');
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const isOpen = actionDrawer?.open;

  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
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
              Upload File ds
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
              Input Text
            </span>
          }
        />
      </Tabs>
    );
  };

  return (
    <DrawerWrapper open={isOpen} onClose={onCloseDrawer} variant="default">
      {/* <div className="chat-drawer-main" style={{ background: 'white' }}>
        <div className="header">
          <div className="title">
            <span className="heading" style={theme.fontConfig.regular}>
              Create Order for
            </span>
            <span className="sub-heading">
              <Avatar size="mini" title={channelName} id={id} emoji={emojiId} />
              {` ${channelName}`}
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
          {currentTab === 'UploadFile' ? (
            <ChatDrawerCreateOrderUploadFileTab
              onCloseDrawer={onCloseDrawer}
              publishMessage={publishMessage}
              setToastMsg={setToastMsg}
            />
          ) : (
            <ChatDrawerForCreateOrderInputText
              onCloseDrawer={onCloseDrawer}
              publishMessage={publishMessage}
              setToastMsg={setToastMsg}
            />
          )}
        </div>
      </div> */}
      <div className="create-order">
        <CreateOrderUpload
          open={uploadSection}
          setOpen={() => {
            setUploadSection(true);
            setProductCatelouge(false);
          }}
          setToastMsg={setToastMsg}
        />
        <ProductsCatelouge
          open={productCatelouge}
          setOpen={() => {
            setUploadSection(false);
            setProductCatelouge(true);
          }}
          setToastMsg={setToastMsg}
        />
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
