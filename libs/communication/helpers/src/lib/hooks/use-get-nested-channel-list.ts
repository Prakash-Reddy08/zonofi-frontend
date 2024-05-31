import {
  ChannelDetails,
  ChannelMemberRole,
  StoredFolder,
  getAllChannels,
  getAllFolders,
  getAllWaChannels,
  getChannelListSearchQuery,
  getIsUnreadSwitchEnabled,
  getUnreadMesssageCount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

export interface ChannelListItem {
  isFolder: boolean;
  id: string;
  name: string;
  iconId?: string;
  child?: ChannelListItem[];
  isRoot: boolean;
  parentId?: string;
  unReadMessagesCount?: number;
  role?: ChannelMemberRole;
  colorCode?: string;
  shadeVariation?: string;
  icon?: JSX.Element;
}

interface GetNestedChannelListProps {
  includeWhatsappChannels?: boolean;
}

export const useGetNestedChannelList = (
  props?: GetNestedChannelListProps
): ChannelListItem[] => {
  const { includeWhatsappChannels = false } = props || {};
  const whatsappChannels = useAppSelector(getAllWaChannels);
  const channelData = useAppSelector(getAllChannels);
  const folderData = useAppSelector(getAllFolders);
  const unreadMessageCount = useAppSelector(getUnreadMesssageCount);
  const channelListSearchQuery = useAppSelector(getChannelListSearchQuery);
  const isUnreadSwitchEnabled = useAppSelector(getIsUnreadSwitchEnabled);

  const convertChannelToListItem = (chnl: ChannelDetails): ChannelListItem => {
    return {
      iconId: chnl?.emojiId,
      id: chnl?.id,
      name: chnl?.channelName,
      isFolder: false,
      isRoot: _.isEmpty(chnl?.folderId),
      parentId: chnl?.folderId,
      unReadMessagesCount: unreadMessageCount?.[chnl?.id]?.count || 0,
      role: chnl?.role,
    };
  };

  const convertFileToListItem = (
    folder: StoredFolder,
    parentId: string | null
  ): ChannelListItem => {
    const channels = folder?.channels?.map((chnlId) => channelData?.[chnlId]);

    return {
      id: folder?.id,
      name: folder?.name,
      isFolder: true,
      isRoot: _.isNull(folder?.parentId),
      parentId: parentId || folder?.parentId || '',
      colorCode: folder?.colorCode,
      shadeVariation: folder?.shadeVariation,
      child: [
        ...(folder?.subFolders?.map((item) =>
          convertFileToListItem(item, folder?.id)
        ) || []),
        ...(channels?.map(convertChannelToListItem) || []),
      ],
    };
  };

  const rootChannels: ChannelListItem[] = Object.values(channelData)
    .filter(
      (chnl) =>
        (!chnl?.folderId || chnl?.type === 'principal') &&
        chnl?.type !== 'app' &&
        chnl.channelName
          ?.toLowerCase()
          ?.includes(channelListSearchQuery.toLowerCase())
    )
    .filter((thisChannel) => {
      if (
        isUnreadSwitchEnabled &&
        unreadMessageCount?.[thisChannel.id]?.count > 0
      ) {
        return true;
      } else if (!isUnreadSwitchEnabled) {
        return true;
      }
      return false;
    })
    .map(convertChannelToListItem);

  const nestedChannels: ChannelListItem[] = Object.values(folderData)
    ?.filter((folder) => !folder?.parentId)
    ?.map((item) => convertFileToListItem(item, item?.parentId));

  const waChannels: ChannelListItem = {
    isFolder: true,
    id: 'whatsapp',
    name: 'WhatsApp',
    isRoot: true,
    child: Object.values(whatsappChannels).map(convertChannelToListItem),
  };

  return [
    ...(includeWhatsappChannels ? [waChannels] : []),
    ...nestedChannels,
    ...rootChannels,
  ];
};
