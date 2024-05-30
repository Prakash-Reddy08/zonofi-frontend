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
import { ThreadHeader } from '../thread-details-header/thread-details-header';

import './styles.scss';
import { ThreadMediaLinkDoc } from '../thread-media-link-doc/thread-media-link-doc';

interface threadDetailsScreenProps {
  onClose: (value: React.SetStateAction<boolean>) => void;
}
export enum SelectedTabEnum {
  ORDERS = 'ORDERS',
  INVOICES = 'INVOICES',
  PAYMENTS = 'PAYMENTS',
  MEDIA_LINKS_DOCS = 'MEDIA LINKS DOCS',
  STARED_MESSAGES = 'STARED MESSAGES',
  DETAILS = 'detais',
}

export const ThreadDetailsScreen: React.FC<threadDetailsScreenProps> = ({
  onClose,
}) => {
  const [selectedTab, setSelectedTab] = useState<SelectedTabEnum>(
    SelectedTabEnum.DETAILS
  );
  const channel = useAppSelector(getCurrentChannel);

  const [selectedCustomer, setSelctedCustomer] = useState<
    ChannelCustomer | undefined
  >(channel?.customers?.find((item) => item?.inviteId === channel.customerId));
  const [selectedTeamMember, setSelectedTeamMember] =
    useState<ChannelTeamMember>();

  useEffect(() => {
    setSelctedCustomer(
      channel?.customers?.find((item) => item?.inviteId === channel.customerId)
    );
  }, [channel]);

  const returnDetailsItems = () => {
    switch (selectedTab) {
      case SelectedTabEnum.MEDIA_LINKS_DOCS:
        return (
          <ThreadMediaLinkDoc
            goBack={() => setSelectedTab(SelectedTabEnum.DETAILS)}
          />
        );
      default:
        return (
          <>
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
                setSelectedTab={setSelectedTab}
              />
            </div>
          </>
        );
    }
  };

  return <div className="threads-details-root">{returnDetailsItems()}</div>;
};
