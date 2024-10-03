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
import { isUndefined } from 'lodash';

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
  const threadTags = getTagList(channelMetaData);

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

const getTagList = (channelMetadata: ChannelMetaData): ThreadTagListItem[] => {
  const {
    type,
    campaignAction,
    dispatchAction,
    hasLatestCampaign,
    hasLatestDispatch,
    hasLatestInvoice,
    hasLatestOrder,
    hasLatestPayment,
    hasPriceListEnquiry,
    invoiceAction,
    orderAction,
    paymentAction,
    priceListAction,
    issueStatus,
  } = channelMetadata || {};
  const taglist: ThreadTagListItem[] = [];

  if (type === 'customerthread') {
    if (hasLatestOrder) {
      const item: ThreadTagListItem = {
        text: orderAction ? `Order - ${orderAction}` : 'Order',
        color: '#8c5e00',
        backgroundColor: '#fff3dc',
      };
      taglist.push(item);
    }
    if (hasLatestInvoice) {
      const item: ThreadTagListItem = {
        text: invoiceAction ? `Invoice - ${invoiceAction}` : 'Invoice',
        color: '#00398c',
        backgroundColor: '#dbe9ff',
      };
      taglist.push(item);
    }
    if (hasLatestPayment) {
      const item: ThreadTagListItem = {
        text: paymentAction ? `Payment - ${paymentAction}` : 'Payment',
        color: '#186846',
        backgroundColor: '#def8ed',
      };
      taglist.push(item);
    }
    if (hasLatestDispatch) {
      const item: ThreadTagListItem = {
        text: dispatchAction ? `Dispatch - ${dispatchAction}` : 'Dispatch',
        color: '#370085',
        backgroundColor: '#e8d8ff',
      };
      taglist.push(item);
    }
    if (hasLatestCampaign) {
      const item: ThreadTagListItem = {
        text: campaignAction ? `Campaign - ${campaignAction}` : 'Campaign',
        color: '#006600',
        backgroundColor: '#d6f4d6',
      };
      taglist.push(item);
    }
    if (hasPriceListEnquiry) {
      const item: ThreadTagListItem = {
        text: priceListAction
          ? `Price List - ${priceListAction}`
          : 'Price List',
        color: '#0099cc',
        backgroundColor: '#d9e9ff',
      };
      taglist.push(item);
    }
  } else if (type === 'issuethread' && !isUndefined(issueStatus)) {
    let text = '';
    let color = '';
    let backgroundColor = '';
    switch (issueStatus as string) {
      case IssueStatus.CLOSED:
        text = 'Closed';
        color = '#1D8459';
        backgroundColor = '#DEF8ED';
        break;
      case IssueStatus.ASSIGNED:
        text = 'Assigned';
        color = '#002966';
        backgroundColor = '#DBE9FF';
        break;
      default:
        break;
    }
    const item: ThreadTagListItem = {
      text,
      color,
      backgroundColor,
    };
    taglist.push(item);
  }

  return taglist;
};
