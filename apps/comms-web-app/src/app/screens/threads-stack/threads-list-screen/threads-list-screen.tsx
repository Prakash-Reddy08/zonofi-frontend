import React, { useEffect, useMemo } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { ConversationView } from '../../conversation/conversation-view';
import { ThreadsListLeftContainer } from '@zonofi/comms-threads-stack';
import {
  useAppSelector,
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  getChatActionDrawer,
  updateCurrentChannel,
  updateChatActionDrawer,
  MultiToastType,
  getCurrentChannelId,
  getCurrentChannel,
  getThreadTabNavigationValue,
  ChannelTypeEnum,
} from '@zonofi/seller-rtk-store';
import './threads-list-screen.scss';
import {
  ChatActionViewInvoiceDrawer,
  ChatActionViewOrderDrawer,
  ChatActionViewPaymentDrawer,
} from '@zonofi/communication-chats-stack';
import { useSearchParams } from 'react-router-dom';
import { ThreadDetailsScreen } from '../thread-details-screen/thread-details-screen';
import { MultiToast } from '@zonofi/seller-design-system';
import { ChatActionType } from '@zonofi/common';
import { ChannelDetailsDrawer } from '@zonofi/comms-channels-stack';

export const ThreadsListScreen: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);
  const channel = useAppSelector(getCurrentChannelId);
  const currentChannel = useAppSelector(getCurrentChannel);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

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
        tab: 0,
        customerId: '',
        timetoken: '',
      })
    );
  };

  useEffect(() => {
    if (threadTabNavigationValue === ChannelTypeEnum.CUSTOMERTHREAD) {
      setDetailsDrawer(true);
    } else {
      setDetailsDrawer(false);
    }
  }, [channel, threadTabNavigationValue]);

  const actionToastData = useAppSelector(getActionToastData);

  const showOrderDrawer = useMemo(() => {
    return (
      actionDrawer?.open && actionDrawer?.type === ChatActionType.VIEW_ORDER
    );
  }, [actionDrawer]);

  const showInvoiceDrawer = useMemo(() => {
    return (
      actionDrawer?.open && actionDrawer?.type === ChatActionType.VIEW_INVOICE
    );
  }, [actionDrawer]);

  const showPaymentDrawer = useMemo(() => {
    return (
      actionDrawer?.open && actionDrawer?.type === ChatActionType.VIEW_PAYMENT
    );
  }, [actionDrawer]);

  useEffect(() => {
    //  updating root css variables value  as per env
    document.documentElement.style.setProperty(
      '--chat--light__hover--1',
      theme.secondary
    );
    setDetailsDrawer(true);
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
        <ConversationView setDetailsDrawer={setDetailsDrawer} />
      </div>
      <div
        className={`threads-order-drawer ${
          showOrderDrawer ? 'threads-order-drawer-open' : ''
        } ${actionDrawer?.animations ? 'threads-order-drawer-animation' : ''}`}
      >
        {actionDrawer?.type === ChatActionType.VIEW_ORDER && (
          <ChatActionViewOrderDrawer isWindowComponent={true} />
        )}
      </div>
      <div
        className={`threads-order-drawer ${
          showInvoiceDrawer ? 'threads-order-drawer-open' : ''
        } ${actionDrawer?.animations ? 'threads-order-drawer-animation' : ''}`}
      >
        {actionDrawer?.type === ChatActionType.VIEW_INVOICE && (
          <ChatActionViewInvoiceDrawer isWindowComponent={true} />
        )}
      </div>

      <div
        className={`threads-order-drawer ${
          showPaymentDrawer ? 'threads-order-drawer-open' : ''
        }`}
      >
        {actionDrawer?.type === ChatActionType.VIEW_PAYMENT && (
          <ChatActionViewPaymentDrawer isWindowComponent={true} />
        )}
      </div>

      {detailsDrawerState &&
        actionDrawer.type === ChatActionType.DETAILS &&
        channel &&  currentChannel?.channelType === 'C' && (
          <ThreadDetailsScreen
            onClose={(val) => {
              dispatch(
                updateChatActionDrawer({
                  open: false,
                  type: ChatActionType.NONE,
                  suggestions: [],
                  entityId: null,
                  tab: 0,
                  customerId: '',
                  timetoken: '',
                })
              );
              setDetailsDrawerState(val);
            }}
          />
        )}

      {detailsDrawerState &&
        actionDrawer.type === ChatActionType.DETAILS &&
        channel &&
        threadTabNavigationValue !== ChannelTypeEnum.CUSTOMERTHREAD && (
          <ChannelDetailsDrawer
            open={detailsDrawerState}
            onClose={() => setDetailsDrawerState(false)}
            onOpenAddChannelMembers={(val: string) => {
              // setTabSelection(val);
              // setOpenModal(true);
            }}
          />
        )}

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
