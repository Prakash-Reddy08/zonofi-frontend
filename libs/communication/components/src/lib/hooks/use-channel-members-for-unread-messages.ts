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
  const allChannelsRef = useRef(Object.keys(useAppSelector(getAllChannels)));

  const fetchAllMemberShips = useCallback(async () => {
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

  const fetchAllChannelMetadata = async () => {
    const allChannelIds = Object.keys(channelMetadata); // Assuming 'channelMetadata' is defined
    const limit = 100;

    try {
      for (let i = 0; i < allChannelIds.length; i += limit) {
        const subsetChannelIds = allChannelIds.slice(i, i + limit);
        // const filter = subsetChannelIds.map(channelId => `id == '${channelId}'`).join(' || ');
        const filter = `custom.message == '${"Gopal"}'`;


        let nextPageToken: string | undefined;
        let prevPageToken: string | undefined = null;

        do {
          const response = await pubnub.objects.getAllChannelMetadata({
            limit,
            page: nextPageToken ? { next: nextPageToken } : undefined,
            include: { customFields: true },
            filter: filter,
            sort: {
              custom: {
                latestMessageTimeToken: 'desc'
              }
            }
          });

          const channels = response.data;

          if ((nextPageToken === prevPageToken && nextPageToken !== undefined)) {
            break;
          }

          prevPageToken = nextPageToken;
          nextPageToken = response.next;

        } while (nextPageToken !== undefined);

      }
    } catch (error) {
      console.error('Error fetching channel metadata:', error);
    }
  };

  const fetchUnreadMessages = useCallback(async () => {
    const currentChannelMetadata = Object.fromEntries(
      Object.entries(channelMetadata)
        .filter(([key, _v]) => allChannelsRef.current.includes(key))
        .map((obj) => obj)
    );

    const response = await pubnub.messageCounts({
      channels: Object.keys(currentChannelMetadata),
      channelTimetokens: Object.values(currentChannelMetadata).map(
        (x) => x.custom.last_message_time_token
      ),
    });

    setUnreadMessages(response.channels);
  }, [channelMetadata, allChannelsRef]);

  useEffect(() => {
    fetchAllMemberShips();
    fetchUnreadMessages();
    fetchAllChannelMetadata();
  }, [fetchAllMemberShips, fetchUnreadMessages]);

  return { channelMetadata, unreadMessages };
};
