import React from 'react';
import {
  CustomerDetailsComponent,
  GroupDetailsComponent,
  IssueDetailsComponent,
  ScreenWrapper,
  colors,
  useChannelDetails,
} from '@zonofi/zono-app';
import {
  ChannelTypeEnum,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { ThreadsStackNavProps } from '@zonofi/zono-app';

export const ThreadDetails: React.FC<
  ThreadsStackNavProps<'ThreadDetails'>
> = () => {
  const { channel } = useChannelDetails();
  const loggedInUser = useGetLoggedInUserType();
  const { type } = channel || {};

  if (
    type === ChannelTypeEnum.CUSTOMERTHREAD &&
    loggedInUser !== 'distributor'
  ) {
    return (
      <ScreenWrapper statusColor={colors['lightTheme'].grayishblue}>
        <CustomerDetailsComponent />
      </ScreenWrapper>
    );
  }
  if (type === ChannelTypeEnum.ISSUETHREAD) {
    return (
      <ScreenWrapper>
        <IssueDetailsComponent />
      </ScreenWrapper>
    );
  }
  return (
    <ScreenWrapper>
      <GroupDetailsComponent />
    </ScreenWrapper>
  );
};
