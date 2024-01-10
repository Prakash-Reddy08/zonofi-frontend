import { useEffect, useState, useCallback, useRef } from 'react';
import Pubnub from 'pubnub';

interface ChannelMetadata {
  id: string;
  custom: {
    last_message_time_token: number;
  }
}

export const useChannelMembersAndUnreadMessages = (pubnub: Pubnub) => {
  const [channelMetadata, setChannelMetadata] = useState<Record<string, ChannelMetadata>>({});
  const [unreadMessages, setUnreadMessages] = useState<Record<string, number>>({});
  const uuidRef = useRef(pubnub.getUUID());
  const nextPageTokenRef = useRef<string | undefined>(undefined);

  const fetchAllChannelsMetadata = useCallback(async () => {
    let hasNextPage = true;
    while (hasNextPage) {
      try {
        const response = await pubnub.objects.getMemberships({
          uuid: uuidRef.current,
          include: {
            customFields: true,
            channelFields: true,
            customChannelFields: true
          },
          limit: 100, // Adjust as needed
          page: { next: nextPageTokenRef.current },
        });

        setChannelMetadata(currentMetadata => {
          const newMetadata = { ...currentMetadata };
          response.data.forEach(item => {
            if (item?.channel?.id && item.channel["custom"]) {
              newMetadata[item.channel.id] = {
                id: item.channel.id,
                custom: item.channel["custom"]
              };
            }
          });
          return newMetadata;
        });

        if (response.next !== nextPageTokenRef.current) {
          nextPageTokenRef.current = response.next;
        } else {
          hasNextPage = false;
        }
      } catch (error) {
        console.error('Error fetching channel metadata:', error);
        hasNextPage = false;
      }
    }
  }, [uuidRef]);

  const fetchUnreadMessages = useCallback(async () => {
    const currentChannelMetadata = { ...channelMetadata };

    for (const channelId in currentChannelMetadata) {
      const lastMessageTimeToken = currentChannelMetadata[channelId]?.custom.last_message_time_token || 0;

      const response = await pubnub.messageCounts({
        channels: [channelId],
        channelTimetokens: [lastMessageTimeToken + 1],
      });

      setUnreadMessages(currentUnreadMessages => ({
        ...currentUnreadMessages,
        [channelId]: response.channels[channelId] || 0
      }));
    }
  }, [channelMetadata]);

  useEffect(() => {
    fetchAllChannelsMetadata();
    fetchUnreadMessages();
  }, [fetchAllChannelsMetadata, fetchUnreadMessages]);

  return { channelMetadata, unreadMessages };
};
