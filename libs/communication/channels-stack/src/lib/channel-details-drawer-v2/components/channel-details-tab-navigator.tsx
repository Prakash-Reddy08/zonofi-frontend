import { NewSwitchTabs } from '@zonofi/shared';
import React from 'react';
import './channel-details-tab-navigator.scss';
interface TabNavigatorWithActionFooterProps {
  tabs: { tabName: string; tabIcon?: any }[];
  selectedTab: number;
  setSelectedTab: React.Dispatch<React.SetStateAction<number>>;
  onFooterPrimaryBtnClick: () => void;
  children: React.ReactNode;
}
export const ChannelDetailsTabNavigator: React.FC<
  TabNavigatorWithActionFooterProps
> = ({
  selectedTab,
  setSelectedTab,
  tabs,
  onFooterPrimaryBtnClick,
  children,
}) => {
  return (
    <div className="channel-details-tab-navigation">
      <div className="channel-details-tab-navigation-tabs">
        <NewSwitchTabs
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          tabs={tabs}
        />
        <div className="divider" />
        {children}
      </div>
    </div>
  );
};
