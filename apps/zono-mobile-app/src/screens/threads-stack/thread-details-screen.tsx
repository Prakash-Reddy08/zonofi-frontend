import React from 'react';
import { useChannelDetails } from '@zonofi/zono-app';
import { ChannelTypeEnum } from '@zonofi/seller-rtk-store';
import { ThreadsStackNavProps } from '../../navigation';
import { CustomerDetailsComponent } from './customer-thread-details';
import { IssueDetailsComponent } from './issue-thread-details';
import { GroupDetailsComponent } from './group-thread-details';

export const ThreadDetails: React.FC<
  ThreadsStackNavProps<'ThreadDetails'>
> = () => {
  const { channel } = useChannelDetails();
  const { type } = channel || {};

  if (type === ChannelTypeEnum.CUSTOMERTHREAD) {
    return <CustomerDetailsComponent />;
  }
  if (type === ChannelTypeEnum.ISSUETHREAD) {
    return <IssueDetailsComponent />;
  }
  return <GroupDetailsComponent />;
};
