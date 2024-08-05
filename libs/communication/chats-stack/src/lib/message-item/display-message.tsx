import React, { useContext, useMemo, useState } from 'react';
import { usePubNub } from 'pubnub-react';
import {
  BatmanPriceEnquiry,
  InvoiceListMessageItem,
  InvoiceMessage,
  MessageAction,
  MessagePayload,
  OrderMessage,
  PaymentMessage,
  PriceListMessageItem,
  SchemeListMessageItem,
  TemplateFormat,
  dispatch,
  getAllChannelsAndThreads,
  getCurrentChannelMessages,
  getWhatsappTemplateData,
  updateChatActionDrawer,
  useAppSelector,
  ChannelTypeEnum,
  ChatActionType,
  MessageType,
  AppId,
  getChatActionDrawer,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';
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
import { UnknownMessage } from './unknown-message';
import {
  getMessageTemplate,
  messageTemplateSchema,
} from '@zonofi/pubnub-common';
import { MessageTemplate } from './message-template';
import _, { isArray } from 'lodash';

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
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const currentChannel = useAppSelector(getAllChannelsAndThreads)?.[channel];
  const { type: channelType, appId } = currentChannel || {};
  const {
    text: msgText = '',
    media: msgMedia = [],
    fileUrl,
    data,
    source,
    template,
    rFor,
  } = message || {};
  const whatsappTemplateData = useAppSelector(getWhatsappTemplateData);
  const messages = useAppSelector(getCurrentChannelMessages(channel));

  const deletedMediaIds = Object.keys(actions?.['deletedMedia'] || {}) || [];
  const messageUpdated = actions?.['updated'] || {};
  const editTimeToken = Object.values(messageUpdated)?.[0]?.[0]
    .actionTimetoken as string;
  const editedText = (
    Object.entries(messageUpdated).pop() || []
  ).shift() as string;
  const initialText = editedText || msgText || '';
  const [mediaIds, setMediaIds] = useState<string[]>(deletedMediaIds);

  const media = useMemo(
    () => msgMedia?.filter((media) => !mediaIds.includes(media?._id || '')),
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
      if (mediaIds.length !== deletedMediaIds.length) {
        await Promise.all(
          mediaIds
            .filter((id) => !deletedMediaIds.includes(id))
            .map(deleteMedia)
        );
      }
      onCloseEdit && onCloseEdit();
    } catch (error) {
      console.error(error);
    }
  };

  const onCancelEdit = () => {
    setMediaIds(deletedMediaIds);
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

  const onProductDetails = (id: string) => {
    openActionDrawer(
      ChatActionType.PRODUCT_DETAILS,
      [],
      '',
      id,
      currentChannel?.customerId || ''
    );
  };

  const msgTemplate = getMessageTemplate(message);

  const MessageTemplates: { [key: string]: JSX.Element } = {
    msgTemplate: <MessageTemplate template={msgTemplate} />,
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
        data={
          isArray(data)
            ? (data as PriceListMessageItem[])
            : (data as BatmanPriceEnquiry)?.productListForSelectedDivision || []
        }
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
        data={msgText}
        isOwn={isOwn}
        type={MessageType.REQUIREMENT}
        isReply={isReply}
      />
    ),
    [MessageType.ORDER]: (
      <OrderCard data={data as OrderMessage} isOwn={isOwn} isReply={isReply} />
    ),
    [MessageType.PAYMENT]: (
      <PaymentCard
        isOwn={isOwn}
        data={data as PaymentMessage}
        media={fileUrl}
        messageId={message._id}
        messageTimetoken={timetoken}
        actions={actions}
      />
    ),
    [MessageType.INVOICE]: (data as InvoiceMessage)?.orderId ? (
      <OrderCard
        data={data as InvoiceMessage}
        type={MessageType.INVOICE}
        isOwn={isOwn}
      />
    ) : (
      <InvoiceListMessage
        data={[
          {
            id: (data as InvoiceMessage)?.invoiceId,
            docNumber: (data as InvoiceMessage)?.invoiceNumber,
            dueDate: (data as InvoiceMessage)?.dueDate,
            invoiceAmount: (data as InvoiceMessage)?.invoiceAmount,
          },
        ]}
        isOwn={isOwn}
        onItemClick={(id) => {
          dispatch(
            updateChatActionDrawer({
              open: true,
              type: ChatActionType.VIEW_INVOICE,
              animations: true,
              entityId: id,
              customerId: currentChannel?.customerId || '',
            })
          );
        }}
      />
    ),
    [MessageType.MEDIA]: (
      <MediaMessage
        text={initialText}
        mediaUrl={fileUrl}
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
        mediaUrl={fileUrl}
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
        onItemClick={(id) => {
          dispatch(
            updateChatActionDrawer({
              open: true,
              type: ChatActionType.VIEW_INVOICE,
              animations:
                actionDrawer.type === ChatActionType.NONE ? true : false,
              entityId: id,
              customerId: currentChannel?.customerId || '',
            })
          );
        }}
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
    [MessageType.LEDGER]: <MessageTemplate template={msgTemplate} />,
  };

  const getMessageContents = () => {
    if (!Object.values(MessageType).includes(messageType)) {
      if (!_.isEmpty(msgTemplate)) return MessageTemplates['msgTemplate'];
      return <UnknownMessage />;
    }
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
            return <UnknownMessage />;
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
