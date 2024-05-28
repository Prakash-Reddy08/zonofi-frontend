import React, { useState } from 'react';
import {
  ChannelCustomer,
  ChannelTeamMember,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useUpdateThreadStateMutation,
} from '@zonofi/seller-rtk-store';
import { ThreadListItem } from '../thread-list-item/thread-list-item';

import { ThemeContext, globalStyles, titleTruncate } from '@zonofi/shared';
import { Avatar } from '@zonofi/communication-chats-stack';
import _ from 'lodash';
import { ThreadHeader } from '../thread-details-header/thread-details-header';
import './styles.scss';

interface threadDetailsScreenProps {
  onClose: (value: React.SetStateAction<boolean>) => void;
}

export const ThreadDetailsScreen: React.FC<threadDetailsScreenProps> = ({
  onClose,
}) => {
  const channel = useAppSelector(getCurrentChannel);
  const { theme } = React.useContext(ThemeContext);
  const uuid = useAppSelector(getUserData).id;
  const {
    id,
    isActive,
    emojiId,
    channelName,
    type,
    customers,
    teamMembers,
    ownerId,
  } = channel;

  const [selectedCustomer, setSelctedCustomer] = useState<
    ChannelCustomer | undefined
  >(channel.customers?.find((item) => item?.inviteId === channel.customerId));
  const [selectedTeamMember, setSelectedTeamMember] =
    useState<ChannelTeamMember>();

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
