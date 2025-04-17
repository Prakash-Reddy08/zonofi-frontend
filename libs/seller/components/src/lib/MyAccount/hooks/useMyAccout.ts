import { useState } from 'react';
import { SVGS } from '../../Assets';

export const useMyAccount = () => {
  const tabs = [{ tabName: 'General', tabIcon: SVGS.GeneralIconComponent }];
  const [selectedTab, setSelectedTab] = useState(0);

  return {
    tabs,
    selectedTab,
    setSelectedTab,
  };
};
