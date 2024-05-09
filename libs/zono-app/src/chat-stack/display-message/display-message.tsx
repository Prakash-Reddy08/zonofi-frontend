import {
  AppId,
  ChannelTypeEnum,
  MessageEnvelope,
  MessageType,
  OrderMessage,
  getAllChannelsAndThreads,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { MessageItem } from '../message-item';
import { TextMessage } from '../text-message';
import { OrderCard } from '../order-card';
import { Text } from 'react-native';
import { isOwnMessage } from '@zonofi/pubnub-common';

interface Props {
  messageEnvelope: MessageEnvelope;
  index: number;
}

export const DisplayMessage: React.FC<Props> = ({ messageEnvelope, index }) => {
  const initialText = messageEnvelope.message?.text || '';

  const { message, channel, timetoken } = messageEnvelope;
  const currentChannel = useAppSelector(getAllChannelsAndThreads)?.[channel];
  const { type: channelType, appId } = currentChannel || {};
  const latestTimeToken = timetoken ? String(timetoken) : '0';
  const fName = message?.user?.fName || '';
  const data = message.data;
  const messageType = message.type;
  const isOwn = isOwnMessage(message.sId, currentChannel);
  const isReply = false;
  const onOrderActionButton = () => {};

  const getMessageContents = () => {
    if (messageType === 'order') return MessageTemplates[MessageType.ORDER];
    if (messageType === 'text') return MessageTemplates[MessageType.TEXT];
    if (messageType === MessageType.REQUIREMENT)
      return MessageTemplates[MessageType.REQUIREMENT];

    return <Text>In Progres</Text>;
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
        latestTimeToken={latestTimeToken}
        fname={fName}
        isEdit={false}
      />
    ),
    nonEditableText: (
      <TextMessage
        text={initialText}
        isOwn={isOwn}
        latestTimeToken={latestTimeToken}
        fname={fName}
        isEdit={false}
      />
    ),
    actionText: (
      <TextMessage
        text={initialText}
        isOwn={isOwn}
        latestTimeToken={latestTimeToken}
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
        latestTimeToken={latestTimeToken}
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
        data={{ ...data, text: initialText } as OrderMessage}
        onActionButton={() => {}}
        isOwn={isOwn}
        type={MessageType.REQUIREMENT}
        buttonIsLoading={{}}
        isReply={isReply}
      />
    ),
    [MessageType.ORDER]: (
      <OrderCard
        data={data as OrderMessage}
        onActionButton={onOrderActionButton}
        isOwn={isOwn}
        buttonIsLoading={{}}
        isReply={isReply}
      />
    ),
    // [MessageType.PAYMENT]: (
    //   <PaymentCard
    //     isOwn={isOwn}
    //     data={data as PaymentMesssage}
    //     media={fileUrl}
    //     messageId={message._id}
    //     messageTimetoken={timetoken}
    //     actions={actions}
    //   />
    // ),
    // [MessageType.INVOICE]: (
    //   <OrderCard
    //     data={data as InvoiceMessage}
    //     onActionButton={onOrderActionButton}
    //     type={MessageType.INVOICE}
    //     isOwn={isOwn}
    //     buttonIsLoading={buttonIsLoading}
    //   />
    // ),
    // [MessageType.MEDIA]: (
    //   <MediaMessage
    //     text={initialText}
    //     media={media}
    //     scrollToBottom={scrollToBottom}
    //     className={className}
    //     allowActions={allowActions}
    //     isEdit={isEdit}
    //     onRemoveMedia={(id) => setMediaIds([...mediaIds, id])}
    //     onConfirm={onEditMessage}
    //     onCancel={onCancelEdit}
    //   />
    // ),
    // nonEditableMedia: (
    //   <MediaMessage
    //     text={initialText}
    //     media={media}
    //     scrollToBottom={scrollToBottom}
    //     className={className}
    //     isEdit={false}
    //     allowActions={allowActions}
    //   />
    // ),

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
