import { useMemo } from 'react';
import {
  getCurrentChannel,
  getUserData,
  useAppSelector,
  ChannelTypeEnum,
  store,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  IssueStatus,
} from '@zonofi/seller-rtk-store';
import { titleTruncate } from '@zonofi/common';
import { isEmpty, isNull } from 'lodash';

const EMPTY_CUSTOMER_THREAD_MESSAGE =
  'This is very beginning conversation with your buyer. Only two of you are in the Conversation.';

const EMPTY_CHANNEL_MESSAGE = 'This is the very beginning of the channel.';

const EMPTY_THREAD_MESSAGE =
  'This is very beginning of the conversation in this group. Only X members are in this group.';

export const useGetCurrentChannelData = () => {
  const channel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const uuid = getUserData(store.getState()).id;
  const workspaceId = getWorkspaceId(store.getState());
  const {
    id: channelId = '',
    channelName,
    companyTeamMembers = [],
    customers = [],
    teamMembers = [],
    customerId,
    type,
    ownerId,
    isActive,
    emojiId,
    sellerWorkspaceId,
    isLockedCustomer,
    issueStatus,
    transactionType,
    optedOut,
    marketingMessageLimitExhausted,
  } = channel || {};
  const customerTeamMembers = customers
    .flatMap((x) => x.team)
    ?.filter((x) => x?.inviteType !== 'teamowner');
  const customer = customers.find((x) => x.inviteId === customerId);
  const customerNames = customers.map((x) => x.name);
  const customerTeamMemberNames = customerTeamMembers.map(
    (x) => x?.employeeName
  );
  const teamMemberNames = teamMembers.map((x) => x.employeeName);
  const companyTeamMemberNames = companyTeamMembers.map((x) => x.employeeName);
  const channelMembers = [
    ...customerNames,
    ...teamMemberNames,
    ...customerTeamMemberNames,
    ...companyTeamMemberNames,
  ];
  const channelMembersNames = channelMembers
    .filter((x) => !isNull(x))
    .join(', ');

  const channelMembersCount = `${
    customer
      ? `${titleTruncate(customer?.distributorCode as string, 15)} · `
      : ''
  }${channelMembers.length} Members`;

  const isChannel = !type?.includes('TH');
  const isCustomerThread = type === ChannelTypeEnum.CUSTOMERTHREAD;
  const isApp = type === ChannelTypeEnum.APP;
  const isMyIssue = type === ChannelTypeEnum.ISSUETHREAD && uuid === ownerId;
  const isClosedThread =
    type === ChannelTypeEnum.ISSUETHREAD && issueStatus === IssueStatus.CLOSED;

  const hideInput = useMemo(
    () =>
      isEmpty(channelId) ||
      isClosedThread ||
      ([ChannelTypeEnum.PRINCIPAL, ChannelTypeEnum.APP] as string[])?.includes(
        type
      ),
    [channelId, isClosedThread, type]
  );

  return {
    channelId,
    type,
    channelName,
    customerId,
    channelMembersNames,
    channelMembersCount,
    isApp,
    isMyIssue,
    isActive,
    isClosedThread,
    hideInput,
    isChannel,
    emojiId,
    sellerWorkspaceId:
      sellerWorkspaceId ||
      selectedPrincipal?.principalWorkspaceId ||
      workspaceId,
    locked: isLockedCustomer,
    isCustomerThread,
    emptyChannelMessage: isChannel
      ? EMPTY_CHANNEL_MESSAGE
      : isCustomerThread
      ? EMPTY_CUSTOMER_THREAD_MESSAGE
      : EMPTY_THREAD_MESSAGE.replace('X', channelMembersCount.toString()),
    issueStatus,
    transactionType,
    optedOut,
    marketingMessageLimitExhausted,
  };
};
