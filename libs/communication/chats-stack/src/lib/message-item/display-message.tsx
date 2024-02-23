import React, { useMemo, useState } from 'react';
import { usePubNub } from 'pubnub-react';
import {
  MessageAction,
  MessagePayload,
  OrderMessage,
  PriceListMessageItem,
  getAllChannelsAndThreads,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  AppId,
  ChannelTypeEnum,
  ChatActionType,
  MessageType,
} from '@zonofi/shared';
import { OrderAppMsg } from './order-app-msg';
import { ProductAppMsg } from './product-app-msg';
import { OrderCard } from '../order-card';
import TextMessage from './text-message';
import MediaMessage from './media-message';
import { PriceListMessage } from '../list-message.tsx';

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
  openActionDrawer: (type: ChatActionType, suggestions: string[]) => void;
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
  openActionDrawer,
}) => {
  const pubnub = usePubNub();
  const currentChannel = useAppSelector(getAllChannelsAndThreads)?.[channel];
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

  switch (channelType) {
    case ChannelTypeEnum.APP:
      switch (appId) {
        case AppId.order:
        case AppId.claim:
          return (
            <OrderAppMsg
              messageData={(data as OrderMessage)?.addInfo}
              appId={appId}
            />
          );
        case AppId.product:
        case AppId.scheme:
          return <ProductAppMsg />;
        default:
          return null;
      }
    case ChannelTypeEnum.CUSTOMERTHREAD:
      switch (messageType) {
        case MessageType.PRICE_LIST:
          if (source === 'whatsapp')
            return (
              <TextMessage
                text={initialText}
                className={className}
                isEdit={false}
                action={MessageType.PRICE_LIST}
                onActionButton={() =>
                  openActionDrawer(ChatActionType.SEND_PRICES, data as string[])
                }
              />
            );
          return (
            <PriceListMessage
              data={data as PriceListMessageItem[]}
              text={msgText}
            />
          );
        case MessageType.ORDER:
          return <OrderCard data={data as OrderMessage} />;
        case MessageType.MEDIA:
          return (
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
          );
        case MessageType.TEXT:
        case MessageType.FORWARD:
          return (
            <TextMessage
              text={initialText}
              className={className}
              isEdit={isEdit}
              onConfirm={onEditMessage}
              onCancel={onCancelEdit}
            />
          );
        default:
          return null;
      }
    default:
      switch (messageType) {
        case MessageType.MEDIA:
          return (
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
          );
        case MessageType.TEXT:
        case MessageType.FORWARD:
          return (
            <TextMessage
              text={initialText}
              className={className}
              isEdit={isEdit}
              onConfirm={onEditMessage}
              onCancel={onCancelEdit}
            />
          );
        default:
          return null;
      }
  }
};
