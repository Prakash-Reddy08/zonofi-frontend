import { MessageAction, MessageEnvelope } from '@zonofi/common';
import { getCurrentChannelId, useAppSelector } from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';
import { useCallback } from 'react';

export const useSetMessageStatus = () => {
  const pubnub = usePubNub();
  const pnuuid = pubnub.getUUID();
  const currentChannel = useAppSelector(getCurrentChannelId);

  const getIsSender = useCallback(
    (userId: string) => {
      return pnuuid === userId;
    },
    [pnuuid]
  );

  const getIsDelivered = useCallback(
    (actions: MessageAction) => {
      return (
        actions?.['status']?.['delivered']
          ?.map(({ uuid }) => uuid)
          ?.includes(pnuuid) || false
      );
    },
    [pnuuid]
  );

  const getIsSeen = useCallback(
    (actions: MessageAction) => {
      return (
        actions?.['status']?.['seen']
          ?.map(({ uuid }) => uuid)
          ?.includes(pnuuid) || false
      );
    },
    [pnuuid]
  );

  const addMessageAction = useCallback(
    (channel: string, timetoken: string, value: 'delivered' | 'seen') => {
      pubnub.addMessageAction(
        {
          channel: channel,
          messageTimetoken: timetoken as string,
          action: { type: 'status', value: value },
        },
        (status) => {
          if (status.error) {
            console.error(status.errorData);
          }
        }
      );
    },
    [pubnub]
  );

  const setMessageDelivered = (envelope: MessageEnvelope) => {
    const { publisher, uuid, actions, channel, timetoken } = envelope || {};
    const isSender = getIsSender(publisher || uuid || '');
    const isDelivered = getIsDelivered(actions);
    if (!isSender && !isDelivered) {
      addMessageAction(channel, timetoken as string, 'delivered');
    }
  };

  const setMessageSeen = (envelope: MessageEnvelope) => {
    const { publisher, uuid, actions, channel, timetoken } = envelope || {};
    const isSender = getIsSender(publisher || uuid || '');
    const isDelivered = getIsDelivered(actions);
    const isSeen = getIsSeen(actions);
    const isCurrentChannel = channel === currentChannel;
    if (isCurrentChannel && !isSender && isDelivered && !isSeen) {
      addMessageAction(channel, timetoken as string, 'delivered');
    }
  };

  return { setMessageDelivered, setMessageSeen };
};
