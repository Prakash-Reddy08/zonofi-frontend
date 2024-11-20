import { useCallback, useRef, useEffect } from 'react';
import {
  ChannelDetails,
  getUserData,
  store,
  useGetLoggedInUserType,
  dispatch,
  upsertChannel,
} from '@zonofi/seller-rtk-store';
import { isArray } from 'lodash';
import { usePubNub } from 'pubnub-react';
import { formatChannelMetaData } from '../functions';
import { ChannelMetaData } from '../types';

export const useGetAllChannelsMetaData = (workspaceId?: string | string[]) => {
  const pubnub = usePubNub();

  // const [channelMetadata, setChannelMetadata] = useState<
  //   Record<string, Partial<ChannelDetails>>
  // >({});
  const user = getUserData(store.getState());
  const uuid = user.id;
  const nextPageTokenRef = useRef<string | undefined>(undefined);
  const loggedInUserType = useGetLoggedInUserType();
  const isDistributor = loggedInUserType === 'distributor';

  const fetchMetaData = useCallback(
    async (workspaceId?: string | string[]) => {
      let hasNextPage = true;
      const exceptInbound = `channel.id != "${uuid}_inbound_v1"`;
      const filterId = workspaceId
        ? !isArray(workspaceId)
          ? `custom.sid == "${workspaceId}"`
          : workspaceId.map((wId) => `custom.sid == "${wId}"`).join(' || ')
        : '';
      const filterType = `channel.custom.type LIKE "*thread" && channel.custom.title != "" && ${exceptInbound}`;

      const filter = `(${filterId}) && (${filterType}) || channel.custom.title == "zo.ai"`;

      while (hasNextPage) {
        try {
          const response = await pubnub.objects.getMemberships({
            uuid: uuid,
            include: {
              customFields: true,
              channelFields: true,
              customChannelFields: true,
            },
            limit: 100, // Adjust as needed
            page: { next: nextPageTokenRef.current },
            sort: { 'channel.updated': 'desc' },
            filter: filter,
          });
          if (response.status === 200 && response?.data?.length > 0) {
            const channelMetadata: Record<string, Partial<ChannelDetails>> = {};
            response.data.forEach((item) => {
              const channel = item.channel as any;
              if (channel?.id && channel?.['custom']) {
                const channelCustom = {
                  ...channel?.['custom'],
                  id: channel.id,
                  sellerWorkspaceId: (item?.custom?.['sid'] as string) || '',
                  latestMessageTimeToken:
                    channel?.['custom']?.latestMessageTimeToken ||
                    new Date(channel?.updated).getTime().toString() + '0000',
                } as ChannelMetaData;
                channelMetadata[channel?.id] = formatChannelMetaData(
                  channelCustom,
                  isDistributor
                );
              }
            });
            dispatch(upsertChannel(channelMetadata));

            // setChannelMetadata((currentMetadata) => {
            //   const newMetadata = { ...currentMetadata };
            //   response.data.forEach((item) => {
            //     const channel = item.channel as any;
            //     if (channel?.id && channel?.['custom']) {
            //       const channelCustom = {
            //         ...channel?.['custom'],
            //         id: channel.id,
            //         sellerWorkspaceId: (item?.custom?.['sid'] as string) || '',
            //         latestMessageTimeToken:
            //           channel?.['custom']?.latestMessageTimeToken ||
            //           new Date(channel?.updated).getTime().toString() + '0000',
            //       } as ChannelMetaData;
            //       newMetadata[channel?.id] = formatChannelMetaData(
            //         channelCustom,
            //         isDistributor
            //       );
            //     }
            //   });
            //   return newMetadata;
            // });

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
    },
    [uuid]
  );

  useEffect(() => {
    if (pubnub) {
      nextPageTokenRef.current = undefined;
      fetchMetaData(workspaceId);
    }
  }, [JSON.stringify(workspaceId)]);

  // return { channelMetadata };
};
