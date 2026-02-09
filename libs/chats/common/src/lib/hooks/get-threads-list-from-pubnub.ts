import {
  ChannelDetails,
  getUserId,
  getWorkspaceId,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';
import { useCallback } from 'react';
import { ChannelCustomType, ChannelMetaData } from '../types';
import { AppContext } from 'pubnub';
import { formatChannelMetaData } from '../functions';

const BATCH_SIZE = 100;

interface FetchChannelDataFromPubnubPayload {
  nextPageToken: string | undefined;
  type: ChannelCustomType;
  channelIds?: string[];
}

export const useGetThreadsListFromPubnub = () => {
  const pubnub = usePubNub();
  const uuid = getUserId(store.getState());
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const getFilter = useCallback(
    (type: ChannelCustomType, channelIds?: string[]) => {
      const constantFilter = `channel.custom.title != ""`;
      const filterType =
        type === ChannelCustomType.All
          ? `channel.custom.type LIKE "*thread"`
          : type === ChannelCustomType.Zoai
            ? `channel.custom.title == "zo.ai"`
            : type === ChannelCustomType.GroupThread
              ? `channel.custom.type == "${type}" && channel.custom.cSubType != "CUST" && channel.custom.cSubType != "NONB"`
              : `channel.custom.type == "${type}"`;
      const channelIdFilter =
        channelIds && channelIds?.length > 0
          ? channelIds.map((x) => `channel.id == "${x}"`).join(' || ')
          : undefined;
      const workspaceIdFilter = sellerWorkspaceId
        ? `channel.custom.sellerWorkspaceId == "${sellerWorkspaceId}"`
        : undefined;
      const filter = `${filterType} && ${constantFilter} && ${workspaceIdFilter}`;
      return channelIdFilter ? `(${filter}) && (${channelIdFilter})` : filter;
    },
    [sellerWorkspaceId]
  );

  const fetchChannelDataFromPubnub = useCallback(
    async ({
      nextPageToken,
      type,
      channelIds = [],
    }: FetchChannelDataFromPubnubPayload): Promise<{
      data: AppContext.MembershipsObject<
        AppContext.CustomData,
        AppContext.CustomData
      >[];
      nextPage: string | undefined;
    } | null> => {
      if (!pubnub) return null;

      const filter = getFilter(type, channelIds);

      const response: AppContext.GetMembershipsResponse<
        AppContext.CustomData,
        AppContext.CustomData
      > = await pubnub.objects.getMemberships({
        uuid,
        include: {
          customFields: true,
          channelFields: true,
          customChannelFields: true,
          totalCount: true,
        },
        limit: BATCH_SIZE,
        page: { next: nextPageToken },
        sort: { 'channel.updated': 'desc' },
        filter,
      });

      if (response.status !== 200 || !response?.data?.length) {
        return null;
      }

      return { data: response.data, nextPage: response.next };
    },
    [getFilter, pubnub, uuid]
  );

  const processChannelMetaData = useCallback(
    (
      item: AppContext.MembershipsObject<
        AppContext.CustomData,
        AppContext.CustomData
      >
    ): Partial<ChannelDetails> | undefined => {
      const channel =
        item.channel as AppContext.ChannelMetadataObject<AppContext.CustomData>;

      const sellerId = item?.custom?.['sid'] as string;
      const lastTimeToken =
        (item?.custom?.['last_message_time_token'] as string) || '0';
      if (!channel?.id || !channel?.['custom']) return undefined;
      const channelCustom = {
        ...channel?.['custom'],
        id: channel.id,
        sellerWorkspaceId: sellerId,
        updatedAt: channel?.updated,
        latestMessageTimeToken:
          channel?.['custom']?.latestMessageTimeToken ||
          new Date(channel?.updated).getTime().toString() + '0000',
        lastVisitedTimeToken: lastTimeToken,
      } as ChannelMetaData;

      return formatChannelMetaData(channelCustom);
    },
    []
  );

  return { fetchChannelDataFromPubnub, processChannelMetaData };
};
