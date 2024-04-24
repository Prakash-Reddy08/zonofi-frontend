import React, { useContext, useEffect, useMemo, useState } from 'react';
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
  TemplateFormat,
  dispatch,
  getAllChannelsAndThreads,
  getCurrentChannelMessages,
  getSelectedPrincipalAccount,
  getWhatsappTemplateData,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
} from '@zonofi/seller-rtk-store';
import {
  AppId,
  ChannelTypeEnum,
  ChatActionType,
  MessageType,
  OrderImportSourceEnum,
  ThemeContext,
  colors,
  titleTruncate,
} from '@zonofi/shared';
import { OrderAppMsg } from './order-app-msg';
import { ProductAppMsg } from './product-app-msg';
import { OrderCard } from '../order-card';
import TextMessage from './text-message';
import MediaMessage from './media-message';
import TemplateMessage from './template-message';
import {
  InvoiceListMessage,
  PriceListMessage,
  SchemeListMessage,
} from '../list-message.tsx';
import { PaymentCard } from '../payment-card';
import _ from 'lodash';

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
  isReply?: boolean;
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
  isReply = false,
}) => {
  const pubnub = usePubNub();
  const { theme } = useContext(ThemeContext);

  const currentChannel = useAppSelector(getAllChannelsAndThreads)?.[channel];
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [downloadInvoiceAPI, downloadInvoiceAPIResponse] =
    useDownloadOrderInvoiceMutation();
  const { type: channelType, appId } = currentChannel || {};
  const {
    text: msgText,
    media: msgMedia,
    fileUrl,
    data,
    source,
    template,
    rFor,
    _id,
  } = message || {};
  const whatsappTemplateData = useAppSelector(getWhatsappTemplateData);
  const messages = useAppSelector(getCurrentChannelMessages(channel));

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

  const replyForMessage = useMemo(() => {
    if (!isReply && rFor) {
      return messages?.find((x) => x.message._id === rFor);
    }
    return undefined;
  }, []);

  const deleteMedia = async (mediaId: string) => {
    await pubnub.addMessageAction({
      channel: channel || '',
      messageTimetoken: String(timetoken),
      action: { type: 'deletedMedia', value: mediaId },
    });
  };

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
    [MessageType.PRICE_LIST]: (
      <PriceListMessage
        data={data as PriceListMessageItem[]}
        text={msgText}
        isOwn={isOwn}
        onProductDetails={onProductDetails}
      />
    ),
    [MessageType.SCHEME_LIST]: (
      <SchemeListMessage
        data={data as SchemeListMessageItem[]}
        text={msgText}
        isOwn={isOwn}
        onProductDetails={onProductDetails}
      />
    ),
    [MessageType.REQUIREMENT]: (
      <OrderCard
        data={{ ...data, text: msgText } as OrderMessage}
        onActionButton={onOrderActionButton}
        isOwn={isOwn}
        type={MessageType.REQUIREMENT}
        buttonIsLoading={buttonIsLoading}
        isReply={isReply}
      />
    ),
    [MessageType.ORDER]: (
      <OrderCard
        data={data as OrderMessage}
        onActionButton={onOrderActionButton}
        isOwn={isOwn}
        buttonIsLoading={buttonIsLoading}
        isReply={isReply}
      />
    ),
    [MessageType.PAYMENT]: (
      <PaymentCard
        isOwn={isOwn}
        data={data as PaymentMesssage}
        media={fileUrl}
        messageId={message._id}
        messageTimetoken={timetoken}
        actions={actions}
      />
    ),
    [MessageType.INVOICE]: (
      <OrderCard
        data={data as InvoiceMessage}
        onActionButton={onOrderActionButton}
        type={MessageType.INVOICE}
        isOwn={isOwn}
        buttonIsLoading={buttonIsLoading}
      />
    ),
    [MessageType.MEDIA]: (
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
    [MessageType.TEXT]: (
      <TextMessage
        text={initialText}
        className={className}
        isEdit={isEdit}
        onConfirm={onEditMessage}
        onCancel={onCancelEdit}
        isReply={isReply}
      />
    ),
    [MessageType.INVOICE_LIST]: (
      <InvoiceListMessage
        data={data as InvoiceListMessageItem[]}
        isOwn={isOwn}
      />
    ),
    [MessageType.CUSTOMER_NOT_FOUND]: (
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
    [MessageType.WHATSAPP_TEMPLATE]: (
      <TemplateMessage
        messageData={template as TemplateFormat}
        templateData={whatsappTemplateData}
        className={className}
        text={initialText}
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

  const getMessageContents = () => {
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

  return replyForMessage ? (
    <div
      className={`reply-bubble ${isOwn ? 'reply-bubble__isOwn' : ''}`}
      style={{
        borderLeftColor: colors.zonoDigitalBlue.color,
      }}
    >
      <span
        className="reply-msg comms-font-size-regular"
        style={{
          ...theme.fontConfig.regular,
          borderLeftColor: theme.secondary,
        }}
      >
        <DisplayMessage
          messageType={replyForMessage?.message?.type}
          className={className}
          message={replyForMessage?.message}
          actions={{}}
          channel={channel}
          timetoken={replyForMessage?.timetoken as string}
          isEdit={false}
          isReply={true}
        />
      </span>
      {getMessageContents()}
    </div>
  ) : (
    getMessageContents()
  );
};
