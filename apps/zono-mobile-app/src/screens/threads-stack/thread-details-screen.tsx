import React from 'react';
import {
  CustomerDetailsComponent,
  GroupDetailsComponent,
  IssueDetailsComponent,
  useChannelDetails,
} from '@zonofi/zono-app';
import { ChannelTypeEnum } from '@zonofi/seller-rtk-store';
import { ThreadsStackNavProps } from '../../navigation';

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
