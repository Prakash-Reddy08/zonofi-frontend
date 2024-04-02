import React, { useEffect, useMemo, useState } from 'react';
import { usePubNub } from 'pubnub-react';
import {
  InvoiceListMessageItem,
  InvoiceMessage,
  MessageAction,
  MessagePayload,
  OrderMessage,
  PaymentMesssage,
  PriceListMessageItem,
  SchemeListMessageItem,
  dispatch,
  getAllChannelsAndThreads,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
  usePublishToBotMutation,
} from '@zonofi/seller-rtk-store';
import {
  AppId,
  ChannelTypeEnum,
  ChatActionType,
  MessageType,
  OrderImportSourceEnum,
} from '@zonofi/shared';
import { OrderAppMsg } from './order-app-msg';
import { ProductAppMsg } from './product-app-msg';
import { OrderCard } from '../order-card';
import TextMessage from './text-message';
import MediaMessage from './media-message';
import {
  InvoiceListMessage,
  PriceListMessage,
  SchemeListMessage,
} from '../list-message.tsx';
import { WarningModal } from '@zonofi/comms-channels-stack';
import { PaymentCard } from '../payment-card';

interface DisplayMessageProps {
  messageType: MessageType;
  className: string;
  message: MessagePayload;
  actions: MessageAction;
  channel: string;
  timetoken: string;
  scrollToBottom?: () => void;
  allowActions?: boolean;
  isEdit: boolean;
  onCloseEdit?: () => void;
  isOwn?: boolean;
}

export const DisplayMessage: React.FC<DisplayMessageProps> = ({
  messageType,
  className,
  message,
  actions,
  channel,
  timetoken,
  scrollToBottom,
  allowActions,
  isEdit,
  onCloseEdit,
  isOwn = false,
}) => {
  const pubnub = usePubNub();
  const currentChannel = useAppSelector(getAllChannelsAndThreads)?.[channel];
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [downloadInvoiceAPI, downloadInvoiceAPIResponse] =
    useDownloadOrderInvoiceMutation();
  const { type: channelType, appId } = currentChannel || {};
  const { text: msgText, media: msgMedia, data, source } = message || {};

  const initialMediaIds = Object.keys(actions?.['deletedMedia'] || {}) || [];
  const messageUpdated = actions?.['updated'] || {};
  const editTimeToken = Object.values(messageUpdated)?.[0]?.[0]
    .actionTimetoken as string;
  const editedText = (
    Object.entries(messageUpdated).pop() || []
  ).shift() as string;
  const initialText = editedText || msgText || '';
  const [mediaIds, setMediaIds] = useState<string[]>(initialMediaIds);

  const media = useMemo(
    () => msgMedia?.filter((media) => !mediaIds.includes(media._id)),
    [mediaIds, msgMedia]
  );

  const deleteMedia = async (mediaId: string) => {
    await pubnub.addMessageAction({
      channel: channel || '',
      messageTimetoken: String(timetoken),
      action: { type: 'deletedMedia', value: mediaId },
    });
  };

  const [postBotMessage, postBotMessageAPIResponse] = usePublishToBotMutation();

  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const [warningModalOpen, setWarningModalOpen] = React.useState(false);
  const [rejectWarningModalOpen, setRejectWarningModal] = React.useState(false);

  const onEditMessage = async (text: string) => {
    try {
      if (text !== initialText) {
        if (editedText) {
          await pubnub.removeMessageAction({
            channel: channel || '',
            messageTimetoken: String(timetoken),
            actionTimetoken: String(editTimeToken),
          });
        }
        await pubnub.addMessageAction({
          channel: channel || '',
          messageTimetoken: String(timetoken),
          action: { type: 'updated', value: text },
        });
      }
      if (mediaIds.length !== initialMediaIds.length) {
        await Promise.all(
          mediaIds
            .filter((id) => !initialMediaIds.includes(id))
            .map(deleteMedia)
        );
      }
      onCloseEdit && onCloseEdit();
    } catch (error) {
      console.error(error);
    }
  };

  const onCancelEdit = () => {
    setMediaIds(initialMediaIds);
    onCloseEdit && onCloseEdit();
  };

  const openActionDrawer = (
    type: ChatActionType,
    suggestions?: string[],
    timetoken?: string,
    entityId?: string,
    customerId?: string
  ) => {
    dispatch(
      updateChatActionDrawer({
        open: true,
        type,
        suggestions,
        timetoken,
        entityId,
        customerId,
      })
    );
  };

  const onOrderActionButton = (type: ChatActionType) => {
    if (type === ChatActionType.DOWNLOAD_INVOICE) {
      downloadInvoiceAPI({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        body: {
          invoiceIds: [data?.invoiceId],
          downloadFormat: 'text/csv',
          includePayment: true,
          includeHeaders: true,
          startDate: '',
          endDate: '',
          downloadType: 'AIOCD',
        },
      });
      return;
    }
    if (type === ChatActionType.PAYMENT_RECEIVED) {
      setWarningModalOpen(true);
      return;
    }
    if (type === ChatActionType.PAYMENT_REJECTED) {
      setRejectWarningModal(true);
      return;
    }
    const { poFileId, poNumber, inviteId, orderId, orderType, invoiceId } =
      data || {};
    if (type === ChatActionType.VIEW_INVOICE) {
      openActionDrawer(type, [], '', invoiceId, inviteId);
      return;
    }
    const reqId =
      type === ChatActionType?.VIEW_ORDER &&
      orderType !== OrderImportSourceEnum.MANUAL
        ? poFileId || poNumber
        : String(orderId);
    openActionDrawer(type, [], '', reqId, inviteId);
  };

  const onProductDetails = (id: string) => {
    openActionDrawer(
      ChatActionType.PRODUCT_DETAILS,
      [],
      '',
      id,
      currentChannel?.customerId
    );
  };

  const buttonIsLoading = useMemo(() => {
    return {
      downloadInvoice: downloadInvoiceAPIResponse?.isLoading,
    };
  }, [downloadInvoiceAPIResponse]);

  const warningModal = (
    <WarningModal
      open={warningModalOpen}
      onClose={() => {
        setWarningModalOpen(false);
      }}
      heading="Confirm Payment"
      content={
        'Are you sure, you want to confirm payment? This action cannot be undone.'
      }
      cancelButton={{
        text: 'Cancel',
        onPress: () => {
          setWarningModalOpen(false);
        },
      }}
      primaryButton={{
        text: 'Confirm Payment',
        onPress: () => {
          const formData = new FormData();

          formData.append(
            'activity',
            JSON.stringify({
              type: 'confirmPaymentReceived',
              conversation: { id: currentChannel?.customerId },
              channelId: currentChannel?.id,
              inviteId: currentChannel?.customerId,
              workspaceId: sellerWorkspaceId,
              text: 'Confirm Payment',
              paymentId: data?.paymentTransactionId,
            })
          );
          postBotMessage({
            body: { formData, sellerWorkspaceId },
          })
            .unwrap()
            .then(() =>
              pubnub.addMessageAction(
                {
                  channel: channel,
                  messageTimetoken: timetoken,
                  action: {
                    type: 'confirmPaymentReceived',
                    value: message._id,
                  },
                },
                function (status, response) {
                  console.log(status, response);
                }
              )
            )
            .catch((e) => console.error(JSON.stringify(e)));
          setWarningModalOpen(false);
        },
      }}
      primaryButtonColors={['#C93532', '#C93532']}
    />
  );

  const rejectWarningModal = (
    <WarningModal
      open={rejectWarningModalOpen}
      onClose={() => {
        setRejectWarningModal(false);
      }}
      heading="Reject Payment"
      content={
        'Are you sure, you want to reject payment? This action cannot be undone.'
      }
      cancelButton={{
        text: 'Cancel',
        onPress: () => {
          setRejectWarningModal(false);
        },
      }}
      primaryButton={{
        text: 'Reject Payment',
        onPress: () => {
          const formData = new FormData();
          formData.append(
            'activity',
            JSON.stringify({
              type: '',
              conversation: { id: currentChannel?.customerId },
              channelId: currentChannel?.id,
              inviteId: currentChannel?.customerId,
              workspaceId: sellerWorkspaceId,
              text: 'Reject Payment',
              paymentId: data?.paymentTransactionId,
            })
          );
          postBotMessage({
            body: { formData, sellerWorkspaceId },
          })
            .unwrap()
            .then(() =>
              pubnub.addMessageAction(
                {
                  channel: channel,
                  messageTimetoken: timetoken,
                  action: { type: 'paymentNotReceived', value: message._id },
                },
                function (status, response) {
                  console.log(status, response);
                }
              )
            )
            .catch((e) => console.error(JSON.stringify(e)));
          setRejectWarningModal(false);
        },
      }}
      primaryButtonColors={['#C93532', '#C93532']}
    />
  );

  const MessageTemplates: { [key: string]: JSX.Element } = {
    orderApp: (
      <OrderAppMsg messageData={data as OrderMessage} appId={appId as AppId} />
    ),
    productApp: <ProductAppMsg />,
    nonEditableText: (
      <TextMessage text={initialText} className={className} isEdit={false} />
    ),
    actionText: (
      <TextMessage
        text={initialText}
        className={className}
        isEdit={false}
        action={messageType}
        onActionButton={(type: ChatActionType) =>
          openActionDrawer(type, data as string[], timetoken)
        }
      />
    ),
    priceList: (
      <PriceListMessage
        data={data as PriceListMessageItem[]}
        text={msgText}
        isOwn={isOwn}
        onProductDetails={onProductDetails}
      />
    ),
    schemeList: (
      <SchemeListMessage
        data={data as SchemeListMessageItem[]}
        text={msgText}
        isOwn={isOwn}
        onProductDetails={onProductDetails}
      />
    ),
    requirement: (
      <OrderCard
        data={{ ...data, text: msgText } as OrderMessage}
        onActionButton={onOrderActionButton}
        isOwn={isOwn}
        type={MessageType.REQUIREMENT}
        buttonIsLoading={buttonIsLoading}
      />
    ),
    order: (
      <OrderCard
        data={data as OrderMessage}
        onActionButton={onOrderActionButton}
        isOwn={isOwn}
        buttonIsLoading={buttonIsLoading}
      />
    ),
    payment: (
      <>
        <OrderCard
          data={data as PaymentMesssage}
          onActionButton={onOrderActionButton}
          type={MessageType.PAYMENT}
          isOwn={isOwn}
          buttonIsLoading={buttonIsLoading}
          actions={actions}
        />
        {warningModal}
        {rejectWarningModal}
      </>
    ),
    Payment: (
      <PaymentCard
        isOwn={isOwn}
        data={data as PaymentMesssage}
        media={media?.[0]}
      />
    ),
    confirmPaymentReceived: (
      <OrderCard
        data={data as PaymentMesssage}
        onActionButton={onOrderActionButton}
        type={MessageType.CONFIRM_PAYMENT_RECEIVED}
        isOwn={isOwn}
        buttonIsLoading={buttonIsLoading}
      />
    ),
    invoice: (
      <OrderCard
        data={data as InvoiceMessage}
        onActionButton={onOrderActionButton}
        type={MessageType.INVOICE}
        isOwn={isOwn}
        buttonIsLoading={buttonIsLoading}
      />
    ),
    media: (
      <MediaMessage
        text={initialText}
        media={media}
        scrollToBottom={scrollToBottom}
        className={className}
        allowActions={allowActions}
        isEdit={isEdit}
        onRemoveMedia={(id) => setMediaIds([...mediaIds, id])}
        onConfirm={onEditMessage}
        onCancel={onCancelEdit}
      />
    ),
    nonEditableMedia: (
      <MediaMessage
        text={initialText}
        media={media}
        scrollToBottom={scrollToBottom}
        className={className}
        isEdit={false}
        allowActions={allowActions}
      />
    ),
    text: (
      <TextMessage
        text={initialText}
        className={className}
        isEdit={isEdit}
        onConfirm={onEditMessage}
        onCancel={onCancelEdit}
      />
    ),
    invoiceList: (
      <InvoiceListMessage
        data={data as InvoiceListMessageItem[]}
        isOwn={isOwn}
      />
    ),
    CustomerNotFound: (
      <TextMessage
        customStyle={{ width: 350 }}
        text={
          'Looks like a new customer is trying to place an order. Please create a customer to start accepting the orders.'
        }
        className={className}
        isEdit={false}
        action={MessageType.CUSTOMER_NOT_FOUND}
        onActionButton={(type: ChatActionType) => {
          openActionDrawer(type, data as string[], timetoken);
        }}
        message={message}
        channel={channel}
        timetoken={timetoken as string}
        actions={actions}
      />
    ),
  };

  useEffect(() => {
    if (
      downloadInvoiceAPIResponse?.isSuccess &&
      downloadInvoiceAPIResponse?.data
    ) {
      const blob = new Blob([downloadInvoiceAPIResponse?.data], {
        type: `text/csv`,
      });
      const filename = `${data?.invoiceNumber}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadInvoiceAPIResponse]);
  console.log(messageType, source, 'messageType source');

  switch (channelType) {
    case ChannelTypeEnum.APP:
      switch (appId) {
        case AppId.order:
        case AppId.claim:
          return MessageTemplates['orderApp'];
        case AppId.product:
        case AppId.scheme:
          return MessageTemplates['productApp'];
        default:
          return null;
      }
    case ChannelTypeEnum.CUSTOMERTHREAD:
      if (source === 'whatsapp')
        if (messageType === MessageType.MEDIA)
          return MessageTemplates['nonEditableMedia'];
        else if (!isOwn) return MessageTemplates['actionText'];
        else return MessageTemplates['nonEditableText'];
      switch (messageType) {
        case MessageType.FORWARD:
          return MessageTemplates['text'];
        default:
          return MessageTemplates[messageType];
      }
    default:
      switch (messageType) {
        case MessageType.FORWARD:
          return MessageTemplates['text'];
        default:
          return MessageTemplates[messageType];
      }
  }
};
