import { useEffect, useState, useCallback, useRef } from 'react';
import { ChannelTypeEnum, getUserData, store } from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';

interface ChannelMetaData {
  type: string;
  lastMessageTimeToken: string;
}

interface UnreadMessageCount {
  type: string;
  count: number;
}

export const useGetUnreadMessageCount = (workspaceId: string) => {
  const pubnub = usePubNub();
  const [channelMetaData, setChannelMetaData] = useState<
    Record<string, ChannelMetaData>
  >({});
  const [unreadMessages, setUnreadMessages] = useState<
    Record<string, UnreadMessageCount>
  >({});
  const uuid = getUserData(store.getState()).id;
  const nextPageTokenRef = useRef<string | undefined>(undefined);

  const fetchAllMemberShips = useCallback(
    async (workspaceId: string) => {
      try {
        let hasNextPage = true;
        const exceptInbound = `channel.id != "${uuid}_inbound_v1"`;
        const filter = `${
          workspaceId ? `custom.sid == "${workspaceId}" && ` : ''
        }${exceptInbound} && channel.custom.title != ''`;
        while (hasNextPage) {
          const response = await pubnub.objects.getMemberships({
            uuid: uuid,
            include: { customFields: true, customChannelFields: true },
            limit: 100,
            page: { next: nextPageTokenRef.current },
            filter: filter,
          });

          if (response.status === 200 && response?.data?.length > 0) {
            const newChannelMetaData: Record<string, ChannelMetaData> = {};
            response.data.forEach((item) => {
              if (item?.channel?.id && item['custom']) {
                const channelId = item.channel.id;
                const lastMessageTimeToken = String(
                  item['custom']['last_message_time_token'] || '0'
                );
                const channelCustom = (item?.channel as any)?.['custom'] || {};
                const channelType =
                  channelCustom['title'] === 'zo.ai'
                    ? ChannelTypeEnum.ZOAI
                    : channelCustom['type'] === 'issuethread'
                    ? ChannelTypeEnum.ISSUETHREAD
                    : channelCustom['type'] === 'customerthread'
                    ? ChannelTypeEnum.CUSTOMERTHREAD
                    : channelCustom['type'] === 'groupthread'
                    ? ChannelTypeEnum.GROUPTHREAD
                    : '';

                newChannelMetaData[channelId] = {
                  type: channelType,
                  lastMessageTimeToken: lastMessageTimeToken,
                };
              }
            });

            setChannelMetaData((prevUnreadMessages) => ({
              ...prevUnreadMessages,
              ...newChannelMetaData,
            }));

            if (response.next !== nextPageTokenRef.current) {
              nextPageTokenRef.current = response.next;
            } else {
              hasNextPage = false;
            }
          } else {
            hasNextPage = false;
          }
        }
      } catch (error) {
        console.error('Error fetching channel metadata:', error);
      }
    },
    [uuid]
  );

  const fetchUnreadMessages = useCallback(async () => {
    const channels = Object.keys(channelMetaData);
    const chunkSize = 100;
    let unreadMessagesAccumulator: Record<string, UnreadMessageCount> = {};

    const fetchChunk = async (chunk: string[], chunkTimetokens: string[]) => {
      try {
        const response = await pubnub.messageCounts({
          channels: chunk,
          channelTimetokens: chunkTimetokens,
        });

        const newUnreadMessages: Record<string, UnreadMessageCount> = {};
        Object.entries(response.channels).forEach(([ch, cnt]) => {
          newUnreadMessages[ch] = {
            type: channelMetaData[ch]?.type || '',
            count: cnt,
          };
        });

        unreadMessagesAccumulator = {
          ...unreadMessagesAccumulator,
          ...newUnreadMessages,
        };
      } catch (error) {
        console.error('Error fetching unread message count:', error);
      }
    };

    const fetchAllChunks = async () => {
      for (let i = 0; i < channels.length; i += chunkSize) {
        const chunk = channels.slice(i, i + chunkSize);
        const chunkTimetokens = chunk.map(
          (channelId) => channelMetaData[channelId].lastMessageTimeToken
        );
        if (chunk.length > 0) {
          await fetchChunk(chunk, chunkTimetokens);
        }
      }
      setUnreadMessages(unreadMessagesAccumulator);
    };

    if (channels.length > 0) {
      fetchAllChunks();
    }
  }, [channelMetaData, pubnub]);

  useEffect(() => {
    if (pubnub) {
      nextPageTokenRef.current = undefined;
      fetchAllMemberShips(workspaceId);
    }
  }, [fetchAllMemberShips, pubnub, workspaceId]);

  useEffect(() => {
    if (pubnub) {
      fetchUnreadMessages();
    }
  }, [fetchUnreadMessages, pubnub]);

  return { unreadMessages };
};
