import React, { useEffect, useMemo } from 'react';
import {
  useAppSelector,
  dispatch,
  getChatActionDrawer,
  updateChatActionDrawer,
  getCurrentChannel,
  ChannelTypeEnum,
} from '@zonofi/seller-rtk-store';
import './threads-list-screen.scss';
import {
  ChatActionViewIssueThreadDrawer,
  ChatActionViewOrderDrawer,
  ChatActionViewPaymentDrawer,
  ViewWhatsappGroupMessagesDrawer,
} from '@zonofi/communication-chats-stack';
import { ChatActionViewInvoiceDrawer } from '@zonofi/commerce-common';
import { ThreadDetailsScreen } from '../thread-details-screen/thread-details-screen';
import { ChatActionType } from '@zonofi/common';
import {
  AddChannelMembers,
  ChannelDetailsDrawerV2,
} from '@zonofi/comms-channels-stack';
import _ from 'lodash';
import { OpenMemberDrawerProps } from '@zonofi/sales-team-stack';

interface ThreadsRightProps {
  viewportWidth: number;
  setDetailsDrawer: (val: boolean) => void;
  detailsDrawerState: boolean;
  listRef: React.MutableRefObject<HTMLDivElement | null>;
  listRefGroupMessages: React.MutableRefObject<HTMLDivElement | null>;
  onIdentifyPress: () => void;
  openSalesTeamMemberDrawer?: (
    displayName: string,
    phoneNumber: string
  ) => void;
  setOpenAddMembersDrawer?: (args: { open: boolean; type: string }) => void;
  onAddCustomer?: (
    id?: string,
    displayName?: string,
    phoneNumber?: string
  ) => void;
  onAddMembersClick?: () => void;
  setTagCustomerWarningData: ({
    open,
    content,
    isLoading,
    onConfirm,
  }: {
    open: boolean;
    content: string;
    isLoading?: boolean;
    onConfirm: () => void;
  }) => void;
  setGroupCreationToast: (val: { display: boolean; message: string }) => void;
  tagCustomerWarningData: {
    open: boolean;
    content: string;
    isLoading?: boolean;
    onConfirm: () => void;
  };
}

export const ThreadsRight: React.FC<ThreadsRightProps> = ({
  viewportWidth,
  setDetailsDrawer,
  detailsDrawerState,
  listRef,
  listRefGroupMessages,
  onIdentifyPress,
  openSalesTeamMemberDrawer,
  onAddCustomer,
  onAddMembersClick,
  setTagCustomerWarningData,
  setGroupCreationToast,
  setOpenAddMembersDrawer,
  tagCustomerWarningData,
}) => {
  const [openModal, setOpenModal] = React.useState(false);
  const [tabSelection, setTabSelection] = React.useState('');
  const currentChannel = useAppSelector(getCurrentChannel);
  const channelType = currentChannel?.type;
  const channelSubType = currentChannel?.channelSubType;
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
          className={`threads-order-drawer ${showOrderDrawer ? 'threads-order-drawer-open' : ''} ${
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
          } ${actionDrawer?.animations ? 'threads-order-drawer-animation' : ''}`}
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
          className={`threads-order-drawer ${showPaymentDrawer ? 'threads-order-drawer-open' : ''}`}
          style={{
            minWidth:
              showPaymentDrawer && viewportWidth > 766 ? 600 : undefined,
          }}
        >
          <ChatActionViewPaymentDrawer isWindowComponent={true} />
        </div>
      )}

      {detailsDrawerState && actionDrawer.type === ChatActionType.DETAILS && (
        <ThreadDetailsScreen
          onClose={setDetailsDrawer}
          isBackShow={viewportWidth <= 766}
          onIdentifyPress={onIdentifyPress}
          channelType={channelType as ChannelTypeEnum}
          channelSubType={channelSubType}
          openSalesTeamMemberDrawer={openSalesTeamMemberDrawer}
          onAddCustomer={onAddCustomer}
          onAddMembersClick={onAddMembersClick}
          setTagCustomerWarningData={setTagCustomerWarningData}
          setGroupCreationToast={setGroupCreationToast}
          setOpenAddMembersDrawer={setOpenAddMembersDrawer}
          tagCustomerWarningData={tagCustomerWarningData}
        />
      )}

      {/* {detailsDrawerState &&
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
              screen="thread-issues"
            />
          </>
        )} */}
    </React.Fragment>
  );
};
