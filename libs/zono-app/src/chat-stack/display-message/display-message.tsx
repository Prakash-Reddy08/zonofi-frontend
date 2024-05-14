import {
  InvoiceMessage,
  MessageEnvelope,
  MessageType,
  OrderMessage,
  PaymentMesssage,
  getAllChannelsAndThreads,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { MessageItem } from '../message-item';
import { TextMessage } from '../text-message';
import { OrderCard } from '../order-card';
import { Text } from 'react-native';
import { isOwnMessage } from '@zonofi/pubnub-common';
import { MediaMessage } from '../media-message';
import { PaymentCard } from '../payment-card';
import { colors, globalStyles } from '../../styles';

interface Props {
  messageEnvelope: MessageEnvelope;
  index: number;
}

export const DisplayMessage: React.FC<Props> = ({ messageEnvelope, index }) => {
  const initialText = messageEnvelope.message?.text || '';

  const { message, channel, timetoken, actions } = messageEnvelope;
  const currentChannel = useAppSelector(getAllChannelsAndThreads)?.[channel];
  const messageTimetoken = String(timetoken);
  const fName = message?.user?.fName || '';
  const data = message.data;
  const messageType = message.type;
  const isOwn = isOwnMessage(message.sId, currentChannel);
  const isReply = false;
  const msgMedia = message?.media || [];

  const getMessageContents = () => {
    if (Object.keys(MessageTemplates).includes(messageType)) {
      return MessageTemplates[messageType];
    }
    return (
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          { color: colors['lightTheme'].black, fontStyle: 'italic' },
        ]}
      >
        {'** This message cannot be displayed **'}
      </Text>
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
        fname={fName}
        isEdit={false}
      />
    ),
    nonEditableText: (
      <TextMessage
        text={initialText}
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        fname={fName}
        isEdit={false}
      />
    ),
    actionText: (
      <TextMessage
        text={initialText}
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        fname={fName}
        isEdit={false}
      />
    ),
    [MessageType.CUSTOMER_NOT_FOUND]: (
      <TextMessage
        text={
          'Looks like a new customer is trying to place an order. Please create a customer to start accepting the orders.'
        }
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        fname={fName}
        isEdit={false}
      />
    ),
    // [MessageType.PRICE_LIST]: (
    //   <PriceListMessage
    //     data={data as PriceListMessageItem[]}
    //     text={msgText}
    //     isOwn={isOwn}
    //     onProductDetails={onProductDetails}
    //   />
    // ),
    // [MessageType.SCHEME_LIST]: (
    //   <SchemeListMessage
    //     data={data as SchemeListMessageItem[]}
    //     text={msgText}
    //     isOwn={isOwn}
    //     onProductDetails={onProductDetails}
    //   />
    // ),
    [MessageType.REQUIREMENT]: (
      <OrderCard
        data={initialText}
        isOwn={isOwn}
        type={MessageType.REQUIREMENT}
        isReply={isReply}
        latestTimeToken={messageTimetoken}
      />
    ),
    [MessageType.ORDER]: (
      <OrderCard
        data={data as OrderMessage}
        isOwn={isOwn}
        isReply={isReply}
        latestTimeToken={messageTimetoken}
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
      />
    ),
    [MessageType.INVOICE]: (
      <OrderCard
        data={data as InvoiceMessage}
        type={MessageType.INVOICE}
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
      />
    ),
    [MessageType.MEDIA]: (
      <MediaMessage
        text={initialText}
        media={msgMedia}
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        fname={fName}
      />
    ),
    nonEditableMedia: (
      <MediaMessage
        text={initialText}
        media={msgMedia}
        isOwn={isOwn}
        latestTimeToken={messageTimetoken}
        fname={fName}
      />
    ),

    // [MessageType.INVOICE_LIST]: (
    //   <InvoiceListMessage
    //     data={data as InvoiceListMessageItem[]}
    //     isOwn={isOwn}
    //   />
    // ),

    // [MessageType.WHATSAPP_TEMPLATE]: (
    //   <TemplateMessage
    //     messageData={template as TemplateFormat}
    //     templateData={whatsappTemplateData}
    //     className={className}
    //     text={initialText}
    //   />
    // ),
  };

  return (
    <MessageItem children={getMessageContents()} isOwn={isOwn} title={fName} />
  );
};
