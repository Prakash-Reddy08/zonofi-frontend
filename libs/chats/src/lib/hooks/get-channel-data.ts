import { isWeb } from '@zonofi/common';
import {
  getCurrentChannel,
  getUserData,
  useAppSelector,
  ChannelTypeEnum,
  store,
} from '@zonofi/seller-rtk-store';
import { isEmpty, isNull } from 'lodash';
import { useMemo } from 'react';

export const useGetCurrentChannelData = () => {
  const channel = useAppSelector(getCurrentChannel);
  const uuid = getUserData(store.getState()).id;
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
  } = channel || {};
  const customerTeamMembers = customers
    .flatMap((x) => x.team)
    ?.filter((x) => x?.inviteType !== 'teamowner');
  const customer = customers.find((x) => x.inviteId === customerId);
  const descNative = `${customer ? `${customer.distributorCode} · ` : ''}${
    companyTeamMembers.length + customers.length + teamMembers.length
  } Members`;
  const customerNames = customers.map((x) => x.name);
  const customerTeamMemberNames = customerTeamMembers.map(
    (x) => x?.employeeName
  );
  const teamMemberNames = teamMembers.map((x) => x.employeeName);
  const companyTeamMemberNames = companyTeamMembers.map((x) => x.employeeName);
  const descWeb = [
    ...customerNames,
    ...teamMemberNames,
    ...customerTeamMemberNames,
    ...companyTeamMemberNames,
  ]
    .filter((x) => !isNull(x))
    .join(', ');
  const description = isWeb() ? descWeb : descNative;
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
    channelName,
    description,
    isApp,
    isMyIssue,
    isActive,
    isClosedThread,
    hideInput,
  };
};
