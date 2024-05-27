import { useEffect, useState, useCallback, useRef } from 'react';
import Pubnub from 'pubnub';
import { ChannelTypeEnum } from '@zonofi/seller-rtk-store';

interface ChannelMetaData {
  type: string;
  lastMessageTimeToken: string;
}

interface UnreadMessageCount {
  type: string;
  count: number;
}

export const useGetUnreadMessageCount = (
  pubnub: Pubnub,
  workspaceId: string
) => {
  const [channelMetaData, setChannelMetaData] = useState<
    Record<string, ChannelMetaData>
  >({});
  const [unreadMessages, setUnreadMessages] = useState<
    Record<string, UnreadMessageCount>
  >({});
  const uuidRef = useRef(pubnub?.getUUID());
  const nextPageTokenRef = useRef<string | undefined>(undefined);

  const fetchAllMemberShips = useCallback(
    async (workspaceId: string) => {
      try {
        let hasNextPage = true;
        const exceptInbound = `channel.id != "${uuidRef?.current}_inbound_v1"`;
        const filter = `${
          workspaceId ? `custom.sid == "${workspaceId}" && ` : ''
        }${exceptInbound} && channel.custom.title != ''`;
        while (hasNextPage) {
          const response = await pubnub.objects.getMemberships({
            uuid: uuidRef.current,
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
    [pubnub]
  );

  const fetchUnreadMessages = useCallback(async () => {
    const channels = Object.keys(channelMetaData);
    if (channels.length > 0) {
      const channelTimetokens = channels.map(
        (channelId) => channelMetaData[channelId].lastMessageTimeToken
      );

      try {
        const response = await pubnub.messageCounts({
          channels,
          channelTimetokens,
        });

        const newUnreadMessages: Record<string, UnreadMessageCount> = {};
        Object.entries(response.channels).forEach(([ch, cnt]) => {
          newUnreadMessages[ch] = {
            type: channelMetaData[ch]?.type || '',
            count: cnt,
          };
        });

        setUnreadMessages((prevUnreadMessages) => ({
          ...prevUnreadMessages,
          ...newUnreadMessages,
        }));
      } catch (error) {
        console.error('Error fetching unread message count:', error);
      }
    }
  }, [channelMetaData, pubnub]);

  useEffect(() => {
    if (pubnub) {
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
