import React from 'react';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { ThreadDetailSection } from '../thread-detail-section';
import { colors } from '../../styles';

export const ThreadLeaveComponent: React.FC = () => {
  const onLeavePress = () => {
    // setModalNum(2);
    // setleaveType('main');
    // ref.current?.customerMemberModal();
  };

  const LeaveThreadAction = [
    {
      leftIcon: <SVGS.LeaveThread />,
      descText: Strings.LEAVE_THREAD,
      onPress: onLeavePress,
      loaderColor: colors['lightTheme'].red70Opacity,
      textColor: colors['lightTheme'].red70Opacity,
    },
  ];

  return <ThreadDetailSection items={LeaveThreadAction} />;
};
