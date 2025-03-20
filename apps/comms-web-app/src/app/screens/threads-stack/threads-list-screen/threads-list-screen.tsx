import React, { useEffect, useMemo, useRef } from 'react';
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
  getCurrentChannel,
  ChannelTypeEnum,
  getCurrentChannelId,
  getNotFoundChannelId,
  getCustomerThreads,
  getGreaterThanChannelsFetchedForNotFoundChannel,
  getLessThanChannelsFetchedForNotFoundChannel,
  useLazyGetConnectedUsersDataApiQuery,
  getWorkspaceId,
  getAllConnectedWabaAccounts,
} from '@zonofi/seller-rtk-store';
import './threads-list-screen.scss';
import {
  ChatActionViewInvoiceDrawer,
  ChatActionViewIssueThreadDrawer,
  ChatActionViewOrderDrawer,
  ChatActionViewPaymentDrawer,
  ViewWhatsappGroupMessagesDrawer,
} from '@zonofi/communication-chats-stack';
import { useSearchParams } from 'react-router-dom';
import { ThreadDetailsScreen } from '../thread-details-screen/thread-details-screen';
import { MultiToast } from '@zonofi/seller-design-system';
import { ChatActionType, displayDateTime } from '@zonofi/common';
import {
  AddChannelMembers,
  ChannelDetailsDrawerV2,
} from '@zonofi/comms-channels-stack';
import _ from 'lodash';
import {
  useGetPaginatedThreadsList,
  ChannelCustomType,
} from '@zonofi/chats-common';

export const ThreadsListScreen: React.FC = () => {
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);
  const channel = useAppSelector(getCurrentChannelId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const listRef = useRef<HTMLDivElement | null>(null);
  const listRefGroupMessages = useRef<HTMLDivElement | null>(null);

  const [viewportWidth, setViewportWidth] = React.useState(window.innerWidth);
  const [getConnectedWabaWahaAccounts] = useLazyGetConnectedUsersDataApiQuery();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [searchParams] = useSearchParams();
  const paramChannelId = searchParams.get('channelId');
  const connectedWabaAccounts = useAppSelector(getAllConnectedWabaAccounts);

  const setDetailsDrawer = (val: boolean) => {
    setDetailsDrawerState(val);

    dispatch(
      updateChatActionDrawer({
        open: false,
        type: val ? ChatActionType.DETAILS : ChatActionType.NONE,
        suggestions: [],
        entityId: null,
        tab: 0,
        customerId: '',
        timetoken: '',
      })
    );
  };

  const actionToastData = useAppSelector(getActionToastData);

   React.useEffect(() => {
    if(connectedWabaAccounts.length === 0) {
      getConnectedWabaWahaAccounts({ sellerWorkspaceId });
    }
  }, []);

  useEffect(() => {
    if (paramChannelId) {
      dispatch(updateCurrentChannel(paramChannelId));
    }
  }, [paramChannelId]);

  const {
    fetchChannelMetadataByIds,
    fetchChannelMetadataByUpdatedTimeGreaterThan,
    fetchChannelMetadataByUpdatedTimeLessThan,
  } = useGetPaginatedThreadsList(ChannelCustomType.CustomerThread);

  const notFoundChannelId = useAppSelector(getNotFoundChannelId);
  const customerThreads = useAppSelector(getCustomerThreads);
  const isChannelFound = customerThreads?.find(
    (thread) => thread.id === notFoundChannelId
  );
  useEffect(() => {
    console.log('notFoundChannelId ==========================>', notFoundChannelId, isChannelFound);

    if (!isChannelFound && notFoundChannelId) {
      console.log('notFoundChannelId ==========================>', notFoundChannelId, isChannelFound);
      fetchChannelMetadataByIds([notFoundChannelId]);
    }
  }, [notFoundChannelId, isChannelFound]);

  const greaterThanChannelsFetchedForNotFoundChannel = useAppSelector(getGreaterThanChannelsFetchedForNotFoundChannel);
  const lessThanChannelsFetchedForNotFoundChannel = useAppSelector(getLessThanChannelsFetchedForNotFoundChannel);

  useEffect(() => {
    const timetoken = isChannelFound?.last_message_time_token;
   
    if (isChannelFound && notFoundChannelId && !greaterThanChannelsFetchedForNotFoundChannel && !lessThanChannelsFetchedForNotFoundChannel) {
      console.log('timetoken', customerThreads, isChannelFound.latestMessageTimeToken, isChannelFound.last_message_time_token, isChannelFound);
      const updatedAt =  timetoken ? displayDateTime(timetoken, 'ISO') : '';
      fetchChannelMetadataByUpdatedTimeGreaterThan(updatedAt);
      fetchChannelMetadataByUpdatedTimeLessThan(updatedAt);
    }
  }, [customerThreads, greaterThanChannelsFetchedForNotFoundChannel, lessThanChannelsFetchedForNotFoundChannel]);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="threads-root">
      {((viewportWidth <= 766 && _.isUndefined(channel)) ||
        viewportWidth > 766) && <ThreadsListLeftContainer />}
      {(viewportWidth > 766 ||
        (!_.isEmpty(channel) &&
          actionDrawer?.type === ChatActionType.NONE)) && (
        <div className={`threads-conversation-container`}>
          <ConversationView
            setDetailsDrawer={setDetailsDrawer}
            isBackShow={viewportWidth <= 766}
            listRef={listRef}
            listRefGroupMessages={listRefGroupMessages}
          />
        </div>
      )}

      <ThreadsRight
        viewportWidth={viewportWidth}
        detailsDrawerState={detailsDrawerState}
        setDetailsDrawer={setDetailsDrawer}
        listRef={listRef}
        listRefGroupMessages={listRefGroupMessages}
      />

      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type || MultiToastType.SUCCESS,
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

const ThreadsRight: React.FC<{
  viewportWidth: number;
  setDetailsDrawer: (val: boolean) => void;
  detailsDrawerState: boolean;
  listRef: React.MutableRefObject<HTMLDivElement | null>;
  listRefGroupMessages: React.MutableRefObject<HTMLDivElement | null>;
}> = ({
  viewportWidth,
  setDetailsDrawer,
  detailsDrawerState,
  listRef,
  listRefGroupMessages,
}) => {
  const [openModal, setOpenModal] = React.useState(false);
  const [tabSelection, setTabSelection] = React.useState('');
  const currentChannel = useAppSelector(getCurrentChannel);
  const channelType = currentChannel?.type;
  const actionDrawer = useAppSelector(getChatActionDrawer);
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

  const showIssueThread = useMemo(() => {
    return (
      actionDrawer?.open &&
      actionDrawer?.type === ChatActionType.VIEW_ISSUE_THREAD
    );
  }, [actionDrawer]);

  const showWaGroupMessagesDrawer = useMemo(() => {
    return (
      actionDrawer?.open &&
      actionDrawer?.type === ChatActionType.VIEW_WHATSAPP_GROUP_MESSAGES
    );
  }, [actionDrawer]);

  useEffect(() => {
    if (channelType === ChannelTypeEnum.CUSTOMERTHREAD) {
      if (viewportWidth > 766) {
        setDetailsDrawer(true);
      }
    } else {
      setDetailsDrawer(false);
    }
  }, [channelType]);

  useEffect(() => {
    dispatch(
      updateChatActionDrawer({
        open: true,
        type: ChatActionType.DETAILS,
        entityId: currentChannel?.customerId,
        tab: 0,
      })
    );
  }, [currentChannel?.customerId]);

  return (
    <React.Fragment>
      {actionDrawer?.type === ChatActionType.VIEW_ORDER && (
        <div
          className={`threads-order-drawer ${
            showOrderDrawer ? 'threads-order-drawer-open' : ''
          } ${
            actionDrawer?.animations ? 'threads-order-drawer-animation' : ''
          }`}
          style={{
            minWidth: showOrderDrawer && viewportWidth > 766 ? 600 : undefined,
          }}
        >
          <ChatActionViewOrderDrawer isWindowComponent={true} />
        </div>
      )}
      {showIssueThread ? <ChatActionViewIssueThreadDrawer /> : null}
      {showWaGroupMessagesDrawer ? (
        <ViewWhatsappGroupMessagesDrawer
          listRef={listRef}
          listRefGroupMessages={listRefGroupMessages}
        />
      ) : null}

      {actionDrawer?.type === ChatActionType.VIEW_INVOICE && (
        <div
          className={`threads-order-drawer ${
            showInvoiceDrawer ? 'threads-order-drawer-open' : ''
          } ${
            actionDrawer?.animations ? 'threads-order-drawer-animation' : ''
          }`}
          style={{
            minWidth:
              showInvoiceDrawer && viewportWidth > 766 ? 600 : undefined,
          }}
        >
          <ChatActionViewInvoiceDrawer isWindowComponent={true} />
        </div>
      )}

      {actionDrawer?.type === ChatActionType.VIEW_PAYMENT && (
        <div
          className={`threads-order-drawer ${
            showPaymentDrawer ? 'threads-order-drawer-open' : ''
          }`}
          style={{
            minWidth:
              showPaymentDrawer && viewportWidth > 766 ? 600 : undefined,
          }}
        >
          <ChatActionViewPaymentDrawer isWindowComponent={true} />
        </div>
      )}

      {detailsDrawerState &&
        actionDrawer.type === ChatActionType.DETAILS &&
        channelType === ChannelTypeEnum.CUSTOMERTHREAD && (
          <ThreadDetailsScreen
            onClose={setDetailsDrawer}
            isBackShow={viewportWidth <= 766}
          />
        )}

      {detailsDrawerState &&
        actionDrawer.type === ChatActionType.DETAILS &&
        channelType !== ChannelTypeEnum.CUSTOMERTHREAD && (
          <>
            <AddChannelMembers
              open={openModal}
              onClose={() => {
                setOpenModal(false);
                setTabSelection('');
              }}
              isNewChannel={false}
              tabSelection={tabSelection}
              variant="thread"
            />
            <ChannelDetailsDrawerV2
              openChannelDetails={detailsDrawerState && !openModal}
              setOpenChannelDetails={() => setDetailsDrawer(false)}
              //   onOpenAddChannelMembers={(val: string) => {
              //     setTabSelection(val);
              //     setOpenModal(true);
              //   }}
              screen="thread-issues"
            />
          </>
        )}
    </React.Fragment>
  );
};
