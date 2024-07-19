import React, { useEffect, useMemo } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { Conversation } from '../../conversation/conversation';
import { ThreadsListLeftContainer } from '@zonofi/comms-threads-stack';
import {
  getIsCreateNewThread,
  useAppSelector,
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  getChatActionDrawer,
  updateCurrentChannel,
  ChatActionType,
  updateChatActionDrawer,
  MultiToastType,
} from '@zonofi/seller-rtk-store';
import './threads-list-screen.scss';
import { ChatActionViewOrderDrawer } from '@zonofi/communication-chats-stack';
import { useLocation, useSearchParams } from 'react-router-dom';
import { ThreadDetailsScreen } from '../thread-details-screen/thread-details-screen';
import { MultiToast } from '@zonofi/seller-design-system';

export const ThreadsListScreen: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const location = useLocation();


  const [searchParams] = useSearchParams();
  const paramChannelId = searchParams.get('channelId');

  const setDetailsDrawer = (val: boolean) => {
    setDetailsDrawerState(val);
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.DETAILS,
        suggestions: [],
        entityId: null,
        customerId: '',
        timetoken: '',
      })
    );
  };

  useEffect(() => {
    setDetailsDrawer(true);
  }, [channel]);

  const isCreateNewThread = useAppSelector(getIsCreateNewThread);
  const actionToastData = useAppSelector(getActionToastData);

  const showOrderDrawer = useMemo(() => {
    return (
      actionDrawer?.open && actionDrawer?.type === ChatActionType.VIEW_ORDER
    );
  }, [actionDrawer]);

  useEffect(() => {
    //  updating root css variables value  as per env
    document.documentElement.style.setProperty(
      '--chat--light__hover--1',
      theme.secondary
    );
  }, []);

  useEffect(() => {
    if (paramChannelId) {
      dispatch(updateCurrentChannel(paramChannelId));
    }
  }, [paramChannelId]);

  return (
    <div className="threads-root">
      <ThreadsListLeftContainer showOrderDrawer={showOrderDrawer} />
      <div
        className={`threads-conversation-container  ${
          showOrderDrawer ? 'threads-conversation-collapse' : ''
        }`}
      >
        <Conversation setDetailsDrawer={setDetailsDrawer} />
        {/* {currentChannel?.id && <ThreadListCustomerDetails />} */}
      </div>

      <div
        className={`threads-order-drawer ${
          showOrderDrawer ? 'threads-order-drawer-open' : ''
        }`}
      >
        <ChatActionViewOrderDrawer isWindowComponent={true} />
      </div>
      {detailsDrawerState && actionDrawer.type === ChatActionType.DETAILS && (
        <ThreadDetailsScreen onClose={setDetailsDrawerState} />
      )}

      {/* <ChannelDetailsDrawer
        isThread={true}
        open={detailsDrawerState}
        onClose={() => setDetailsDrawerState(false)}
        onOpenAddChannelMembers={(val: string) => {
          // setTabSelection(val);
          // setOpenModal(true);
        }}
      /> */}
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
