import React, { useEffect, useMemo, useState } from 'react';
import {
  ChatActionDrawer,
  ForwardMessage,
  OptInModal,
} from '@zonofi/communication-chats-stack';
import { isUndefined } from 'lodash';
import {
  useAppSelector,
  getSelectedMessage,
  actionToastContent,
  MultiToastType,
  updateActionToastData,
  dispatch,
  updateUnreadMessageCount,
  updateSelectedMessage,
  useGetLoggedInUserType,
  updateThreadTabNavigationValue,
  updateCurrentChannel,
  ChannelTypeEnum,
  useDownloadOrderInvoiceMutation,
  closeChatActionDrawer,
  PaymentActionMessage,
  updateChatActionDrawer,
  getChatActionDrawer,
  getChannelUnreadMesssageCount,
  useGetTrackPODetailsMutation,
  useGetOrderDetailsMutation,
  OrderImportSourceEnum,
  OrderStatusEnum,
  updateChatActionCustomerId,
  updateChatActionDrawerOpen,
  GroupTypeEnum,
  updateSelectedCustomerDetails,
  getShortCutsKeyBoards,
} from '@zonofi/seller-rtk-store';
import { Conversation } from '@zonofi/chats-web';
import {
  usePublishMessage,
  deleteMessage,
  useCreateIssueThread,
  useGetCurrentChannelData,
} from '@zonofi/chats-common';
import {
  ALL_ROUTES,
  getDocumentAsync,
  SelectedTabEnum,
  ToastType,
  TostMsg,
  WarningModal,
  ResizeImages,
  useHandleInvoiceDownload,
} from '@zonofi/shared';
import { usePubNub } from 'pubnub-react';
import { AddThreadMembers } from '@zonofi/comms-channels-stack';
import { useNavigate } from 'react-router-dom';
import {
  ChatActionType,
  FileUploadOutput,
  InvoiceMessage,
  MessageActionType,
  OrderMessage,
  PaymentMessage,
} from '@zonofi/common';
import { Toast } from '@zonofi/seller-design-system';
import './coonverstion-view.scss';
import { ConversationHeaderRightSection } from './conversation-header-right-section';
import { IdentifyCustomerBanner } from '@zonofi/comms-threads-stack/identify-customer';
import {
  AddMemberToGroupDrawer,
  ShortCutKeyBoardBanner,
  SubtypeClassificationStrip,
} from '@zonofi/comms-threads-stack';

interface ConversationProps {
  setDetailsDrawer: (val: boolean) => void;
  addCustomerModal?: () => void;
  isBackShow?: boolean;
  listRef?: React.MutableRefObject<HTMLDivElement | null>;
  listRefGroupMessages?: React.MutableRefObject<HTMLDivElement | null>;
  onIdentifyPress?: () => void;
}

export const ConversationView: React.FC<ConversationProps> = ({
  setDetailsDrawer,
  isBackShow,
  listRef,
  listRefGroupMessages,
  onIdentifyPress = () => {},
}) => {
  const pubnub = usePubNub();
  const { publishBotMessage } = usePublishMessage();
  const navigate = useNavigate();
  const {
    channelId,
    sellerWorkspaceId,
    customerId,
    customerName,
    channelName,
    customerDetails,
    channelType,
    channelSubType,
  } = useGetCurrentChannelData();
  const [fetchOrderAPI, fetchOrderAPIResponse] = useGetOrderDetailsMutation();
  const [fetchPOFileAPI, fetchPOFileAPIResponse] =
    useGetTrackPODetailsMutation();

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const getShortcutsKeyBoard = useAppSelector(getShortCutsKeyBoards);
  const [showOptInModal, setShowOptInModal] = useState(false);

  const { action, envelope } = useAppSelector(getSelectedMessage) || {};
  const { channel, timetoken, message } = envelope || {};
  const { _id: messageId, data } = message || {};
  const { handleInvoiceDownload, invoiceDetailsRes } = useHandleInvoiceDownload(
    {
      invoiceId: (data as InvoiceMessage)?.invoiceId ?? '',
    }
  );

  const [openDrawer, setOpenDrawer] = useState<{ open: boolean; type: string }>(
    {
      open: false,
      type: 'new',
    }
  );
  const unReadMessagesCount = useAppSelector(
    getChannelUnreadMesssageCount(channel)
  );
  const loggedInUser = useGetLoggedInUserType();
  const showIdentify = useMemo(() => {
    const { customerLifeCycleGroups = [] } = customerDetails || {};
    return customerLifeCycleGroups.some(({ name }) => name === 'New Lead');
  }, [customerDetails]);
  const [showClassificationStrip, setShowClassificationStrip] =
    useState<boolean>(false);

  const onCloseModal = () => {
    dispatch(
      updateSelectedMessage({
        action: null,
        envelope: undefined,
        isLoading: false,
      })
    );
    dispatch(closeChatActionDrawer());
  };
  const { issueByDistributor } = useCreateIssueThread(envelope, () => {
    navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
    onCloseModal();
  });

  const onDeleteMessage = () => {
    const onSuccess = () => {
      if (unReadMessagesCount !== 0) {
        dispatch(
          updateUnreadMessageCount({
            [channel]: {
              count: unReadMessagesCount - 1,
            },
          })
        );
      }
      const actionsContent = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'message',
        status: MultiToastType.SUCCESS,
      });
      dispatch(updateActionToastData({ ...actionsContent, visibility: true }));
      onCloseModal();
    };
    const onError = () => {
      const actionsContent = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'message',
        status: MultiToastType.ERROR,
      });
      dispatch(updateActionToastData({ ...actionsContent, visibility: true }));
      onCloseModal();
    };
    deleteMessage(pubnub, envelope, onSuccess, onError);
  };

  useEffect(() => {
    if (!isUndefined(envelope)) {
      if (loggedInUser === 'distributor' && action === 'issue') {
        issueByDistributor();
      } else if (action === 'download_invoice') {
        handleInvoiceDownload();
      } else if (action === 'view_order') {
        if (
          (envelope?.message?.data as OrderMessage)?.orderType !==
          OrderImportSourceEnum.MANUAL
        ) {
          fetchPOFileAPI({
            workspaceId: sellerWorkspaceId,
            body: {
              includeInvoice: true,
              includeTax: true,
              pofileId:
                (envelope?.message?.data as OrderMessage)?.poFileId ||
                (envelope?.message?.data as OrderMessage)?.poNumber,
              sortBy: 'sequence',
              sortDirection: 'ASC',
            },
          });
        } else {
          fetchOrderAPI({
            workspaceId: sellerWorkspaceId,
            orderId: (envelope?.message?.data as OrderMessage)?.orderId,
            dispatchFilters: false,
            body: {
              includeInvoice: true,
              includeTax: true,
              includeCustomer: true,
              includePromotions: true,
              customerId,
            },
          });
        }
      }
    }
  }, [action, loggedInUser, envelope, sellerWorkspaceId]);

  useEffect(() => {
    if (invoiceDetailsRes?.isSuccess && invoiceDetailsRes?.data) {
      onCloseModal();
    }
  }, [invoiceDetailsRes]);

  const navigateToIssueThread = (threadId: string) => {
    dispatch(updateThreadTabNavigationValue(ChannelTypeEnum.ISSUETHREAD));
    dispatch(updateCurrentChannel(threadId));
    navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
  };

  const handleUploadMedia = async (
    onSuccess: (files: FileUploadOutput[]) => void
  ) => {
    const result = await getDocumentAsync({
      type: '*',
      multiple: true,
    });
    if (result) {
      const success = result.type === 'success';
      if (success && result?.output) {
        const files = await Promise.all(
          result?.output.map(async (f) => {
            const { file } = f;
            if (file.type.startsWith('image')) {
              const resizedPics = await ResizeImages([f]);
              f.uri = resizedPics[0].path;
            }
            return f;
          })
        );
        onSuccess(files);
      }
    }
  };

  useEffect(() => {
    if (actionDrawer.openCustomerSelectionDrawer) {
      setOpenDrawer({
        open: true,
        type: 'new',
      });
    } else {
      setOpenDrawer({
        open: false,
        type: 'new',
      });
    }
  }, [actionDrawer]);

  const onPaymentAction = async (type: 'confirm' | 'reject', text: string) => {
    const botMsgData: PaymentActionMessage = {
      type,
      intent: 'payment',
      conversation: { id: customerId || '' },
      channelId: channelId,
      inviteId: customerId || '',
      workspaceId: sellerWorkspaceId,
      text,
      paymentId: (data as PaymentMessage).paymentTransactionId,
    };
    const onSuccess = () => {
      pubnub.addMessageAction(
        {
          channel: channelId,
          messageTimetoken: timetoken as string,
          action: {
            type: `${type}Payment`,
            value: messageId,
          },
        },
        function (status, response) {
          console.log(status, response);
        }
      );
    };
    await publishBotMessage(sellerWorkspaceId, botMsgData, onSuccess);
    onCloseModal();
  };

  const MODAL_CONTENT: Partial<
    Record<
      MessageActionType,
      {
        heading: string;
        content: string;
        buttonText: string;
        onPress: () => void;
      }
    >
  > = {
    delete: {
      heading: 'Warning',
      content: 'Do you want to delete this message?',
      buttonText: 'Yes',
      onPress: onDeleteMessage,
    },
    accept_payment: {
      heading: 'Accept Payment',
      content:
        'Are you sure, you want to confirm payment? This action cannot be undone.',
      buttonText: 'Accept Payment',
      onPress: () => onPaymentAction('confirm', 'Confirm Payment'),
    },
    reject_payment: {
      heading: 'Reject Payment',
      content:
        'Are you sure, you want to reject payment? This action cannot be undone.',
      buttonText: 'Reject Payment',
      onPress: () => onPaymentAction('reject', 'Reject Payment'),
    },
  };

  const onOpenDetails = () => {
    setDetailsDrawer(true);
  };

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const onCustomerLocked = () => {
    setToastMsg({
      toast: true,
      toastType: ToastType.ERROR,
      msg: `${channelName || 'Customer'} is Locked`,
      title: `Error`,
    });
  };

  const isActiveActivities = useMemo(
    () => actionDrawer.subType === SelectedTabEnum.ACTIVITIES,
    [actionDrawer.subType]
  );

  const selectCustomerForActionDrawer = (customerIds: any[]) => {
    dispatch(updateChatActionCustomerId(customerIds[0]?.id || ''));
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === 'l' && customerId) {
        event.preventDefault();
        dispatch(
          updateChatActionDrawer({
            open: true,
            type: ChatActionType.CREATE_ORDER,
            customerId,
          })
        );
        dispatch(
          updateSelectedCustomerDetails({
            id: customerId || '',
            name: customerName || '',
          })
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [customerId, customerName]);

  useEffect(() => {
    if (fetchPOFileAPIResponse?.isSuccess) {
      if (
        [
          OrderStatusEnum.ADDING_ITEMS,
          OrderStatusEnum.SUBMITTED,
          OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
        ]?.includes(fetchPOFileAPIResponse?.data?.orderState)
      ) {
        dispatch(
          updateChatActionDrawer({
            open: true,
            type: ChatActionType.CREATE_ORDER,
            customerId: customerId || actionDrawer.customerId,
            entityId:
              (envelope?.message?.data as OrderMessage)?.poFileId ||
              (envelope?.message?.data as OrderMessage)?.poNumber,
            orderStatus: fetchPOFileAPIResponse?.data?.orderState,
          })
        );
      } else {
        dispatch(
          updateChatActionDrawer({
            open: true,
            type: ChatActionType.VIEW_ORDER,
            customerId: customerId || actionDrawer.customerId,
            entityId:
              (envelope?.message?.data as OrderMessage)?.poFileId ||
              (envelope?.message?.data as OrderMessage)?.poNumber,
            orderStatus: fetchPOFileAPIResponse?.data?.orderState,
          })
        );
      }
    }
  }, [fetchPOFileAPIResponse]);

  useEffect(() => {
    if (fetchOrderAPIResponse?.isSuccess) {
      dispatch(
        updateChatActionDrawer({
          open: true,
          type: ChatActionType.VIEW_ORDER,
          customerId: customerId || actionDrawer.customerId,
          entityId: (
            envelope?.message?.data as OrderMessage
          )?.orderId?.toString(),
        })
      );
    }
  }, [fetchOrderAPIResponse]);

  useEffect(() => {
    if (channelType === GroupTypeEnum.WAHA && !channelSubType) {
      setShowClassificationStrip(true);
    } else {
      setShowClassificationStrip(false);
    }
    console.log('channelType', channelType);
    console.log('channelSubType', channelSubType);
  }, [channelType, channelSubType]);

  return (
    <>
      <Conversation
        onOpenDetails={onOpenDetails}
        navigateToIssueThread={navigateToIssueThread}
        isBackShow={isBackShow}
        listRef={listRef}
        listRefGroupMessages={listRefGroupMessages}
        headerRightSection={
          <ConversationHeaderRightSection
            isActiveActivities={isActiveActivities}
            setShowOptInModal={setShowOptInModal}
            onCustomerLocked={onCustomerLocked}
          />
        }
        handleUploadMedia={handleUploadMedia}
        onCustomerLocked={onCustomerLocked}
        belowHeaderBanner={
          getShortcutsKeyBoard ? (
            <ShortCutKeyBoardBanner />
          ) : showIdentify ? (
            <IdentifyCustomerBanner onIdentify={onIdentifyPress} />
          ) : showClassificationStrip ? (
            <SubtypeClassificationStrip
              onClick={onOpenDetails}
              onClose={() => {
                setShowClassificationStrip(false);
              }}
            />
          ) : undefined
        }
      />
      <ChatActionDrawer />
      <ForwardMessage
        openModal={action === 'forward'}
        onClose={onCloseModal}
        envelope={envelope}
      />
      <AddThreadMembers
        open={loggedInUser !== 'distributor' && action === 'issue'}
        onClose={onCloseModal}
        envelope={envelope}
      />
      <WarningModal
        open={action in MODAL_CONTENT}
        heading={MODAL_CONTENT[action]?.heading}
        content={MODAL_CONTENT[action]?.content}
        cancelButton={{
          text: 'Cancel',
          onPress: onCloseModal,
        }}
        primaryButton={{
          text: MODAL_CONTENT[action]?.buttonText,
          onPress: MODAL_CONTENT[action]?.onPress,
        }}
        onClose={onCloseModal}
      />
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
      <OptInModal
        open={showOptInModal}
        onClickClose={() => setShowOptInModal(false)}
      />
      <AddMemberToGroupDrawer
        addCustomersToRedux={true}
        buttonText="Next"
        drawerVariant="customers"
        headerText="Select customer"
        hideFooter={true}
        multiSelect={false}
        onAddCustomers={selectCustomerForActionDrawer}
        onClose={() => {
          setOpenDrawer({
            open: false,
            type: 'new',
          });
          dispatch(closeChatActionDrawer());
        }}
        openAddMemberDrawer={openDrawer}
        resetOnClose={true}
      />
    </>
  );
};
