import { useMemo } from 'react';
import {
  getCurrentChannel,
  getUserData,
  useAppSelector,
  ChannelTypeEnum,
  store,
  getWorkspaceId,
  getSelectedPrincipalAccount,
  getSelectedThreadCustomer,
} from '@zonofi/seller-rtk-store';
import { titleTruncate } from '@zonofi/common';
import { isEmpty, isNull } from 'lodash';

export const useGetCurrentChannelData = () => {
  const channel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const selectedCustomer = useAppSelector(getSelectedThreadCustomer);

  const locked = !(selectedCustomer?.data
    ? selectedCustomer?.data?.isActive === 1
      ? true
      : false
    : true);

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
      ? `${titleTruncate(customer?.distributorCode as string, 30)} · `
      : ''
  }${channelMembers.length} Members`;

  const isChannel = !type?.includes('TH');
  const isApp = type === ChannelTypeEnum.APP;
  const isMyIssue = type === ChannelTypeEnum.ISSUETHREAD && uuid === ownerId;
  const isClosedThread = type === ChannelTypeEnum.ISSUETHREAD && !isActive;

  const hideInput = useMemo(
    () =>
      isEmpty(channelId) ||
      isClosedThread ||
      ([ChannelTypeEnum.PRINCIPAL, ChannelTypeEnum.APP] as string[])?.includes(
        type
      ),
    [type]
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
    locked,
  };
};
