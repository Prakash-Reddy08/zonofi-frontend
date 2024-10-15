import {
  ChannelDetails,
  ChannelTypeEnum,
  getChannelUnreadMesssageCount,
  getLinkedWorkspaces,
  getUserData,
  IssueStatus,
  store,
  ThreadTagListItem,
} from '@zonofi/seller-rtk-store';
import { ChannelMetaData } from '../types';
import { camelCase, startCase } from 'lodash';
import { ChatSVGS } from '../assets';

export const formatChannelMetaData = (
  channelMetaData: ChannelMetaData,
  isDistributor: boolean
): Partial<ChannelDetails> => {
  const {
    title,
    type,
    description,
    sellerWorkspaceId = '',
    id,
    customer_id,
    customer_code,
    customer_name,
    customer_companyName,
    tags,
    issueStatus,
    ...restMetaData
  } = channelMetaData || {};
  const unreadCount = getChannelUnreadMesssageCount(id)(store.getState());
  const channelType = getTypeFromCustomMetadata(
    title === 'zo.ai' ? 'zo.ai' : type
  );
  const channelNameData = title || description;
  const { channelName, profilePic } = getNameFromCustomMetadata(
    channelNameData,
    type,
    sellerWorkspaceId,
    isDistributor
  );

  const customerId = customer_id;
  const customerName = customer_name;
  const companyName = getCompanyName(
    customer_companyName,
    isDistributor,
    sellerWorkspaceId
  );
  const threadTags =
    type === 'customerthread'
      ? tags
        ? getCustomerTagList(tags)
        : []
      : type === 'issuethread'
      ? getIssueTagList(issueStatus)
      : [];

  return {
    ...restMetaData,
    type: channelType,
    channelName,
    profilePic,
    unreadCount,
    customerId,
    customerName,
    companyName,
    sellerWorkspaceId,
    id,
    issueStatus,
    threadTags,
  };
};

const getTypeFromCustomMetadata = (type: string): string => {
  switch (type) {
    case 'zo.ai':
      return ChannelTypeEnum.ZOAI;
    case 'groupthread':
      return ChannelTypeEnum.GROUPTHREAD;
    case 'issuethread':
      return ChannelTypeEnum.ISSUETHREAD;
    case 'customerthread':
      return ChannelTypeEnum.CUSTOMERTHREAD;
    default:
      return ChannelTypeEnum.THREAD;
  }
};

const getNameFromCustomMetadata = (
  channelName: string,
  type: string,
  sellerWorkspaceId: string,
  isDistributor: boolean
): {
  channelName: string;
  profilePic?: string;
} => {
  const linkedWorkspaces = getLinkedWorkspaces(store.getState());
  const user = getUserData(store.getState());
  const userName = user?.firstName;
  if (isDistributor && type === 'customerthread') {
    const seller = linkedWorkspaces.find(
      (x) => x.principalWorkspaceId === sellerWorkspaceId
    );
    if (seller)
      return {
        channelName: seller.spaceName,
        profilePic: seller.profilePic,
      };
  }
  if (type === 'groupthread') {
    return {
      channelName: channelName
        ?.split(',')
        .filter((x) => x !== userName)
        .join(','),
    };
  }
  return { channelName };
};

const getCompanyName = (
  companyName: string,
  isDistributor: boolean,
  sellerWorkspaceId: string
): string => {
  const linkedWorkspaces = getLinkedWorkspaces(store.getState());

  if (isDistributor) {
    return (
      linkedWorkspaces.find((x) => x.principalWorkspaceId === sellerWorkspaceId)
        ?.spaceName || '-'
    );
  }
  return companyName;
};

type tagTypes =
  | 'campaign'
  | 'order'
  | 'invoice'
  | 'payment'
  | 'priceList'
  | 'dispatch';

const tagsColorMap: Record<
  tagTypes,
  {
    color: string;
    backgroundColor: string;
  }
> = {
  order: {
    color: '#8c5e00',
    backgroundColor: '#fff3dc',
  },
  invoice: {
    color: '#00398c',
    backgroundColor: '#dbe9ff',
  },
  priceList: {
    color: '#0099cc',
    backgroundColor: '#d9e9ff',
  },
  campaign: {
    color: '#006600',
    backgroundColor: '#d6f4d6',
  },
  payment: {
    color: '#186846',
    backgroundColor: '#def8ed',
  },
  dispatch: {
    color: '#370085',
    backgroundColor: '#e8d8ff',
  },
};

const getCustomerTagList = (tags: string): ThreadTagListItem[] => {
  const customerTags: { type: tagTypes; value: string }[] = JSON.parse(tags);
  return customerTags.map(({ type, value }) => ({
    text: `${startCase(camelCase(type))} - ${startCase(camelCase(value))}`,
    ...tagsColorMap[type],
  }));
};

const issueStatusMap: Partial<Record<IssueStatus, ThreadTagListItem>> = {
  [IssueStatus.CLOSED]: {
    text: 'Closed',
    color: '#1D8459',
    backgroundColor: '#DEF8ED',
    icon: ChatSVGS.CheckMark,
  },
  [IssueStatus.ASSIGNED]: {
    text: 'Assigned',
    color: '#002966',
    backgroundColor: '#DBE9FF',
    icon: ChatSVGS.VerifiedAccount,
  },
};

const getIssueTagList = (issueStatus?: IssueStatus): ThreadTagListItem[] => {
  return issueStatus && issueStatusMap[issueStatus]
    ? [issueStatusMap[issueStatus]]
    : [];
};
