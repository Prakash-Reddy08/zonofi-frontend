import { useEffect, useState, useCallback, useRef } from 'react';
import Pubnub from 'pubnub';
import { getAllChannels, useAppSelector } from '@zonofi/seller-rtk-store';

interface ChannelMetadata {
  id: string;
  custom: {
    last_message_time_token: number;
  };
}

export const useChannelMembersAndUnreadMessages = (pubnub: Pubnub) => {
  const [channelMetadata, setChannelMetadata] = useState<
    Record<string, ChannelMetadata>
  >({});
  const [unreadMessages, setUnreadMessages] = useState<Record<string, number>>(
    {}
  );
  const uuidRef = useRef(pubnub.getUUID());
  const nextPageTokenRef = useRef<string | undefined>(undefined);
  const allChannels = useRef(Object.keys(useAppSelector(getAllChannels)));

  const fetchAllChannelsMetadata = useCallback(async () => {
    let hasNextPage = true;
    while (hasNextPage) {
      try {
        const response = await pubnub.objects.getMemberships({
          uuid: uuidRef.current,
          include: {
            customFields: true,
            channelFields: true,
            customChannelFields: true,
          },
          limit: 100, // Adjust as needed
          page: { next: nextPageTokenRef.current },
        });
        if (response.status === 200 && response?.data?.length > 0) {
          setChannelMetadata((currentMetadata) => {
            const newMetadata = { ...currentMetadata };
            response.data.forEach((item) => {
              if (item?.channel?.id && item['custom']) {
                newMetadata[item.channel.id] = {
                  id: item.channel.id,
                  custom: {
                    last_message_time_token: Number(
                      item['custom']['last_message_time_token'] || 0
                    ),
                  },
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
    const currentChannelMetadata = Object.fromEntries(
      Object.entries(channelMetadata)
        .filter(([key, _v]) => allChannels.current.includes(key))
        .map((obj) => obj)
    );
    // const currentChannelMetadata = { ...channelMetadata };

    const response = await pubnub.messageCounts({
      channels: Object.keys(currentChannelMetadata),
      channelTimetokens: Object.values(currentChannelMetadata).map(
        (x) => x.custom.last_message_time_token
      ),
    });

    setUnreadMessages(response.channels);
  }, [channelMetadata, allChannels]);

  useEffect(() => {
    fetchAllChannelsMetadata();
    fetchUnreadMessages();
  }, [fetchAllChannelsMetadata, fetchUnreadMessages]);

  return { channelMetadata, unreadMessages };
};
