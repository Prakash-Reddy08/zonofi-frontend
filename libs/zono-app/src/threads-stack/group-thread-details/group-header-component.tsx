import {
  ChannelCustomer,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChannelMemberInfo } from '../../common';
import { useEffect, useState } from 'react';
import { isEmpty } from 'lodash';

export const GroupHeaderComponent: React.FC = () => {
  const channel = useAppSelector(getCurrentChannel);

  const {
    channelName,
    customerId,
    profilePic,
    customers = [],
    teamMembers = [],
    companyTeamMembers = [],
  } = channel || {};

  const [selectedCustomer, setSelectedCustomer] = useState<
    ChannelCustomer | undefined
  >(customers?.find((item) => item?.inviteId === customerId));

  useEffect(() => {
    if (!isEmpty(customers)) {
      const foundCustomer = customers?.find(
        (item) => item?.inviteId === customerId
      );
      if (foundCustomer) {
        setSelectedCustomer(foundCustomer);
      }
    }
  }, [channel]);

  const allTeamMembers = customers?.flatMap((customer) => customer?.team);

  const subHeaderText =
    customers?.length +
    allTeamMembers?.length +
    teamMembers?.length +
    companyTeamMembers?.length;

  return (
    <ChannelMemberInfo
      channelName={channelName}
      profilePic={profilePic || ''}
      membersCount={subHeaderText}
      distributorCode={selectedCustomer?.distributorCode}
    />
  );
};
