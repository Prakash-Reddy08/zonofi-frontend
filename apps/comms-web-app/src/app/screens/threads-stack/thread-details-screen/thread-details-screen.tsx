import React, { useEffect, useState } from 'react';
import {
  ChannelCustomer,
  ChannelTeamMember,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThreadListItem, ThreadHeader } from '@zonofi/comms-threads-stack';
import { globalStyles } from '@zonofi/shared';
import _ from 'lodash';
import './styles.scss';

interface threadDetailsScreenProps {
  onClose: (value: React.SetStateAction<boolean>) => void;
}

export const ThreadDetailsScreen: React.FC<threadDetailsScreenProps> = ({
  onClose,
}) => {
  const channel = useAppSelector(getCurrentChannel);

  const [selectedCustomer, setSelctedCustomer] = useState<
    ChannelCustomer | undefined
  >(channel.customers?.find((item) => item?.inviteId === channel.customerId));
  const [selectedTeamMember, setSelectedTeamMember] =
    useState<ChannelTeamMember>();

  useEffect(() => {
    setSelctedCustomer(
      channel.customers?.find((item) => item?.inviteId === channel.customerId)
    );
  }, [channel]);

  return (
    <div className="threads-details-root">
      <ThreadHeader
        onClose={onClose}
        goBack={() => {
          setSelctedCustomer(
            channel.customers?.find(
              (item) => item?.inviteId === channel.customerId
            )
          );
        }}
        isBackShow={_.isUndefined(selectedCustomer)}
      />
      <div
        style={{
          ...globalStyles.flexColumn,
          overflowY: 'scroll',
          overflowX: 'hidden',
        }}
      >
        <ThreadListItem
          userType={
            !_.isUndefined(selectedCustomer) ? 'customer' : 'teamMember'
          }
          teamMember={selectedTeamMember}
          setSelectedTeamMember={setSelectedTeamMember}
          setSelectedCustomer={setSelctedCustomer}
          customer={selectedCustomer}
        />
      </div>
    </div>
  );
};
