import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import {
  ChannelDetailsTabs,
  ChatActionType,
  MultiToast,
  MultiToastType,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Conversation } from '../../conversation/conversation';
import { ThreadsListLeftContainer } from '../threads-list-left-container';
import { ChannelDetailsDrawer } from '@zonofi/comms-channels-stack';
import {
  getIsCreateNewThread,
  getViewOrderDrawerState,
  useAppSelector,
  updateViewOrderDrawerState,
  dispatch,
  getCurrentChannel,
  getActionToastData,
  updateActionToastDataVisibility,
  getChatActionDrawer,
  updateChatActionDrawer,
  closeChatActionDrawer,
  closeZoeyDrawer,
} from '@zonofi/seller-rtk-store';
import { CreateThreadPanel } from '../create-thread-panel/create-thread-panel';
import { OrderDrawer } from '../order-drawer/order-drawer';
import './threads-list-screen.scss';
import { ChatActionViewOrderDrawer } from 'libs/communication/chats-stack/src/lib/chat-action-drawer/drawers';

const getStyles = (): Record<string, React.CSSProperties> => ({
  root: {
    display: 'flex',
    flex: 1,
    border: '1px solid #DFE0E0',
    borderRadius: 4,
    margin: 8,
    background: colors.white.color,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    borderLeft: '1px solid #DFE0E0',
    display: 'flex',
  },
});

export const ThreadsListScreen: React.FC = () => {
  const styles = getStyles();
  const { theme } = React.useContext(ThemeContext);
  const [detailsDrawerSelectedTab, setDetailsDrawerSelectedTab] =
    useState<ChannelDetailsTabs>(ChannelDetailsTabs.ABOUT);
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const openChannelDetails = (selectedTab: ChannelDetailsTabs) => {
    setDetailsDrawerState(true);
    setDetailsDrawerSelectedTab(selectedTab);
  };

  const isCreateNewThread = useAppSelector(getIsCreateNewThread);
  const actionToastData = useAppSelector(getActionToastData);

  const showOrderDrawer = useMemo(() => {
    return (
      actionDrawer?.open && actionDrawer?.type === ChatActionType.VIEW_ORDER
    );
  }, [actionDrawer]);

  React.useEffect(() => {
    //  updating root css variables value  as per env
    document.documentElement.style.setProperty(
      '--chat--light__hover--1',
      theme.secondary
    );
  }, []);

  return (
    <div className="threads-root">
      <ThreadsListLeftContainer showOrderDrawer={false} />
      <div
        className={`threads-conversation-container  ${
          showOrderDrawer ? 'threads-root-collapse' : ''
        }`}
      >
        {isCreateNewThread ? (
          <CreateThreadPanel />
        ) : (
          <Conversation openDetailsDrawer={openChannelDetails} />
        )}
        {/* {currentChannel?.id && <ThreadListCustomerDetails />} */}
      </div>
      <div
        className={`threads-order-drawer ${
          showOrderDrawer ? 'threads-order-drawer-open' : ''
        }`}
      >
        <ChatActionViewOrderDrawer isWindowComponent={true} />
      </div>
      <ChannelDetailsDrawer
        isThread={true}
        open={detailsDrawerState}
        selectedTab={detailsDrawerSelectedTab}
        setSelectedTab={setDetailsDrawerSelectedTab}
        onClose={() => setDetailsDrawerState(false)}
        onOpenAddChannelMembers={(val: string) => {
          // setTabSelection(val);
          // setOpenModal(true);
        }}
      />
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: MultiToastType.SUCCESS,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
    </div>
  );
};
