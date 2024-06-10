import {
  InvoiceListMessageItem,
  InvoiceMessage,
  MessageEnvelope,
  MessagePayload,
  MessageType,
  OrderMessage,
  PaymentMesssage,
  PriceListMessageItem,
  SchemeListMessageItem,
  getAllChannelsAndThreads,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { MessageItem } from '../message-item';
import { TextMessage } from '../text-message';
import { OrderCard } from '../order-card';
import { Text } from 'react-native';
import { MessageActionKeys, isOwnMessage } from '@zonofi/pubnub-common';
import { MediaMessage } from '../media-message';
import { PaymentCard } from '../payment-card';
import { colors, globalStyles } from '../../styles';
import { View } from 'react-native';
import { ACTUAL_WIDTH } from '../../constants';
import {
  InvoiceListMessage,
  PriceListMessage,
  SchemeListMessage,
} from '../list-message';
import React from 'react';

interface Props {
  messageEnvelope: MessageEnvelope;
  isReply?: boolean;
  onScrollToReplyMessage: (index: number) => void;
  allMessages: (string | MessageEnvelope)[];
  onMessageActionPress: Partial<Record<MessageActionKeys, () => void>>;
}

export const DisplayMessage: React.FC<Props> = ({
  messageEnvelope,
  isReply,
  onScrollToReplyMessage,
  allMessages,
  onMessageActionPress,
}) => {
  const { message, channel, timetoken, actions } = messageEnvelope;
  // const messages = useAppSelector(getCurrentChannelMessages(channel));
  const currentChannel = useAppSelector(getAllChannelsAndThreads)?.[channel];
  const messageTimetoken = String(timetoken);

  const initialType = message.type;

  const getModifiedMessage = React.useCallback((): MessagePayload => {
    let modifiedMessage = message;
    if (initialType === 'forward') {
      while (modifiedMessage?.data?.message) {
        modifiedMessage = modifiedMessage.data?.message;
      }
      return modifiedMessage;
    }
    return modifiedMessage;
  }, [message]);

  const {
    user,
    data,
    type,
    sId,
    media,
    rFor,
    sType,
    text: msgText = '',
  } = getModifiedMessage() || {};
  const fname = user?.fName || '';
  const isOwn = isOwnMessage(sId, currentChannel);
  const msgMedia = media || [];
  const messageType = type === MessageType.ISSUE ? sType : type;
  const messageUpdated = actions?.['updated'] || {};
  // const editTimeToken = Object.values(messageUpdated)?.[0]?.[0]
  //   .actionTimetoken as string;
  const editedText = (
    Object.entries(messageUpdated).pop() || []
  ).shift() as string;
  const initialText = editedText || msgText || '';

  // To Do
  const onProductDetails = (id: string) => {
    //  open modal to show product details related to id
  };

  const replyForMessageIndex = React.useMemo(() => {
    if (rFor) {
      return allMessages?.findIndex(
        (x) => typeof x !== 'string' && x?.message?._id === rFor
      );
    }
    return -1;
  }, [allMessages, rFor]);

  const replyForMessage: MessageEnvelope | undefined =
    replyForMessageIndex !== -1
      ? (allMessages[replyForMessageIndex] as MessageEnvelope)
      : undefined;

  const onPressReplyMessage = () => {
    if (replyForMessageIndex !== -1) {
      onScrollToReplyMessage(replyForMessageIndex);
    }
  };

  const onZoomImage = (url: string) => {
    onMessageActionPress?.['zoom'] && onMessageActionPress['zoom'](url);
  };
  const getMessageContents = () => {
    if (Object.keys(MessageTemplates).includes(messageType)) {
      return MessageTemplates[messageType];
    }
    return (
      <View
        style={[
          globalStyles.gap4,
          globalStyles.chatBox,
          isOwn ? globalStyles.chatBoxRight : globalStyles.chatBoxLeft,
          {
            maxWidth: ACTUAL_WIDTH * 0.8,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            { color: colors['lightTheme'].black, fontStyle: 'italic' },
          ]}
        >
          {'** This message cannot be displayed **'}
        </Text>
      </View>
    );
  };

  const MessageTemplates: { [key: string]: JSX.Element } = {
    // orderApp: (
    //     <OrderAppMsg messageData={data as OrderMessage} appId={appId as AppId} />
    //   ),
    //   productApp: <ProductAppMsg />,
    [MessageType.TEXT]: (
      <TextMessage
        text={initialText}
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        fname={fname}
        replyMessageEnvelope={replyForMessage}
        isEdit={false}
        isForwarded={initialType === 'forward'}
      />
    ),
    nonEditableText: (
      <TextMessage
        text={initialText}
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        fname={fname}
        replyMessageEnvelope={replyForMessage}
        isEdit={false}
        isForwarded={initialType === 'forward'}
      />
    ),
    actionText: (
      <TextMessage
        text={initialText}
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        fname={fname}
        isEdit={false}
        replyMessageEnvelope={replyForMessage}
        isForwarded={initialType === 'forward'}
      />
    ),
    [MessageType.CUSTOMER_NOT_FOUND]: (
      <TextMessage
        text={
          'Looks like a new customer is trying to place an order. Please create a customer to start accepting the orders.'
        }
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        fname={fname}
        isEdit={false}
        replyMessageEnvelope={replyForMessage}
      />
    ),
    [MessageType.PRICE_LIST]: (
      <PriceListMessage
        data={data as PriceListMessageItem[]}
        text={initialText}
        isOwn={isOwn}
        fname={fname}
        onProductDetails={onProductDetails}
        latestTimeToken={messageTimetoken}
        isForwarded={initialType === 'forward'}
      />
    ),
    [MessageType.SCHEME_LIST]: (
      <SchemeListMessage
        data={data as SchemeListMessageItem[]}
        text={initialText}
        isOwn={isOwn}
        fname={fname}
        onProductDetails={onProductDetails}
        latestTimeToken={messageTimetoken}
        isForwarded={initialType === 'forward'}
      />
    ),
    [MessageType.REQUIREMENT]: (
      <OrderCard
        data={initialText}
        isOwn={isOwn}
        type={MessageType.REQUIREMENT}
        isReply={isReply}
        latestTimeToken={messageTimetoken}
        isForwarded={initialType === 'forward'}
      />
    ),
    [MessageType.ORDER]: (
      <OrderCard
        data={data as OrderMessage}
        isOwn={isOwn}
        isReply={isReply}
        latestTimeToken={messageTimetoken}
        isForwarded={initialType === 'forward'}
      />
    ),
    [MessageType.PAYMENT]: (
      <PaymentCard
        isOwn={isOwn}
        data={data as PaymentMesssage}
        media={message?.fileUrl}
        messageId={message._id}
        messageTimetoken={messageTimetoken}
        actions={actions}
        isForwarded={initialType === 'forward'}
        onZoomImage={onZoomImage}
      />
    ),
    [MessageType.INVOICE]: (
      <OrderCard
        data={data as InvoiceMessage}
        type={MessageType.INVOICE}
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        isForwarded={initialType === 'forward'}
      />
    ),
    [MessageType.MEDIA]: (
      <MediaMessage
        text={initialText}
        media={msgMedia}
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        fname={fname}
        isForwarded={initialType === 'forward'}
        onZoomImage={onZoomImage}
      />
    ),
    nonEditableMedia: (
      <MediaMessage
        text={initialText}
        media={msgMedia}
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        fname={fname}
        isForwarded={initialType === 'forward'}
        onZoomImage={onZoomImage}
      />
    ),

    [MessageType.INVOICE_LIST]: (
      <InvoiceListMessage
        data={data as InvoiceListMessageItem[]}
        isOwn={isOwn}
        fname={fname}
        latestTimeToken={messageTimetoken}
        isForwarded={initialType === 'forward'}
      />
    ),
    [MessageType.WHATSAPP_TEMPLATE]: (
      <TextMessage
        text={initialText}
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        fname={fname}
        replyMessageEnvelope={replyForMessage}
        isEdit={false}
        isForwarded={initialType === 'forward'}
      />
      // <TemplateMessage
      //   messageData={template as TemplateFormat}
      //   templateData={whatsappTemplateData}
      //   className={className}
      //   text={initialText}
      // />
    ),
  };

  const deleted = !!Object.keys(actions?.['deleted'] || {}).length;
  if (deleted) return null;

  return (
    <MessageItem
      children={getMessageContents()}
      envelope={messageEnvelope}
      replyMessageEnvelope={replyForMessage}
      onPressReplyMessage={onPressReplyMessage}
      onMessageActionPress={onMessageActionPress}
    />
  );
};
