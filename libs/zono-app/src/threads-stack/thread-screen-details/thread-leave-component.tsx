import React from 'react';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { ThreadDetailSection } from '../thread-detail-section';
import { colors } from '../../styles';
import { ThreadDetailsModalRef } from '../../types';
import {
  dispatch,
  updateLeaveType,
  updateModalNumber,
} from '@zonofi/seller-rtk-store';

export const ThreadLeaveComponent: React.FC = () => {
  const ref = React.useRef<ThreadDetailsModalRef>(null);
  const onLeavePress = () => {
    dispatch(updateModalNumber(2));
    dispatch(updateLeaveType('main'));
    ref.current?.customerMemberModal();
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
