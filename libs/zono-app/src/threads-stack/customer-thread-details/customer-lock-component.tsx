import React, { useState } from 'react';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { ThreadDetailSection } from '../thread-detail-section';

export const CustomerLockCompoenent: React.FC = () => {
  const [isEnabled, setIsEnabled] = useState(false);

  const LockCustomerAction = [
    {
      leftIcon: <SVGS.CustomerLock />,
      descText: Strings.LOCK_USER,
      onPress: () => {},
      showRightIcon: false,
      showRightSwiper: true,
      isEnabled: isEnabled,
      onSwitchChange: () => {
        setIsEnabled(!isEnabled);
      },
    },
  ];

  return <ThreadDetailSection items={LockCustomerAction} />;
};
