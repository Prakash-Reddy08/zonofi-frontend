import { useCallback, useRef, useState, useEffect } from 'react';
import {
  ChannelMetadata,
  ChannelTypeEnum,
  getUserData,
  store,
} from '@zonofi/seller-rtk-store';
import { isArray, isUndefined } from 'lodash';
import { usePubNub } from 'pubnub-react';

export const useGetAllChannelsMetaData = (workspaceId?: string | string[]) => {
  const pubnub = usePubNub();

  const [channelMetadata, setChannelMetadata] = useState<
    Record<string, ChannelMetadata>
  >({});
  const user = getUserData(store.getState());
  const uuid = user.id;
  const userName = user?.firstName;
  const nextPageTokenRef = useRef<string | undefined>(undefined);

  const fetchMetaData = useCallback(
    async (workspaceId?: string | string[]) => {
      let hasNextPage = true;
      const filterId = workspaceId
        ? !isArray(workspaceId)
          ? `custom.sid == "${workspaceId}"`
          : workspaceId.map((wId) => `custom.sid == "${wId}"`).join(' || ')
        : '';
      const filterType = `channel.custom.type == "groupthread" || channel.custom.type == "issuethread" || (channel.custom.type == "customerthread" && channel.custom.title != "")`;

      const filter =
        filterId && filterType
          ? `(${filterId}) && (${filterType}) || channel.custom.title == "zo.ai"`
          : filterId || filterType;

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
            setChannelMetadata((currentMetadata) => {
              const newMetadata = { ...currentMetadata };
              response.data.forEach((item) => {
                if (item?.channel?.id && (item.channel as any)?.['custom']) {
                  const channel = item.channel as any;
                  const channelCustom = channel?.['custom'];
                  if (!channelCustom['latestMessageTimeToken']) {
                    channelCustom['latestMessageTimeToken'] =
                      new Date(channel?.updated).getTime().toString() + '0000';
                  }
                  if (isUndefined(channelCustom['isActive'])) {
                    channelCustom['isActive'] = true;
                  }
                  const type =
                    channelCustom['title'] === 'zo.ai'
                      ? ChannelTypeEnum.ZOAI
                      : channelCustom['type'] === 'groupthread'
                      ? ChannelTypeEnum.GROUPTHREAD
                      : channelCustom['type'] === 'issuethread'
                      ? ChannelTypeEnum.ISSUETHREAD
                      : channelCustom['type'] === 'customerthread'
                      ? ChannelTypeEnum.CUSTOMERTHREAD
                      : ChannelTypeEnum.THREAD;
                  const channelNameData = (channelCustom['title'] ||
                    channelCustom['description']) as string;
                  const channelName =
                    channelCustom['type'] === 'groupthread'
                      ? channelNameData
                          ?.split(',')
                          .filter((x) => x !== userName)
                          .join(',')
                      : channelNameData;
                  newMetadata[item.channel.id] = {
                    id: item.channel.id,
                    channelName: channelName,
                    description: channelCustom['description'] as string,
                    type,
                    latestMessage: channelCustom['latestMessage'] as string,
                    action: channelCustom['action'] as string,
                    hasLatestOrder: channelCustom['hasLatestOrder'] as boolean,
                    hasLatestPayment: channelCustom[
                      'hasLatestPayment'
                    ] as boolean,
                    hasPriceListEnquiry: channelCustom[
                      'hasPriceListEnquiry'
                    ] as boolean,
                    latestMessageTimeToken: channelCustom[
                      'latestMessageTimeToken'
                    ] as string,
                    isActive: channelCustom['isActive'] as boolean,
                    latestWaMessageTimeToken: channelCustom[
                      'latestWaMessageTimeToken'
                    ] as string,
                    sellerWorkspaceId: (item?.custom?.['sid'] as string) || '',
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
    },
    [uuid]
  );

  useEffect(() => {
    if (pubnub) {
      nextPageTokenRef.current = undefined;
      fetchMetaData(workspaceId);
    }
  }, [fetchMetaData, pubnub, JSON.stringify(workspaceId)]);

  return { channelMetadata };
};
