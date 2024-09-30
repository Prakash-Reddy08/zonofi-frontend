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

  // ----- Leave modal and archive thread functionality -----
  // const onLeavePress = () => {
  //   setModalNum(2);
  //   setleaveType('main');
  //   ref.current?.customerMemberModal();
  // };

  // const LeaveThreadItemObj = [
  //   {
  //     leftIcon: <SVGS.LeaveThread />,
  //     descText: Strings.LEAVE_THREAD,
  //     onPress: onLeavePress,
  //     loaderColor: colors['lightTheme'].red70Opacity,
  //     textColor: colors['lightTheme'].red70Opacity,
  //   },
  // ];

  if (type === ChannelTypeEnum.CUSTOMERTHREAD) {
    return <CustomerDetailsComponent />;
  }
  if (type === ChannelTypeEnum.ISSUETHREAD) {
    return <IssueDetailsComponent />;
  }
  return <GroupDetailsComponent />;

  // return (
  //   //     {/* {isSalesOrPricipal ? (
  //   //       <ThreadDetailSection items={LeaveThreadItemObj} />
  //   //     ) : (
  //   //       (type === ChannelTypeEnum.GROUPTHREAD ||
  //   //         type === ChannelTypeEnum.ISSUETHREAD) && (
  //   //         <ThreadDetailSection items={LeaveThreadItemObj} />
  //   //       )
  //   //     )} */}
  // );
};
