import React from 'react';
import { NewSwitchTabs } from '@zonofi/shared';

import './groups-header.scss';

interface GroupsHeaderProps {
  setSelectedTab: React.Dispatch<React.SetStateAction<number>>;
  selectedTab: number;
  tabs: {
    tabName: string;
    tabIcon:
      | React.FunctionComponent<
          React.SVGProps<SVGSVGElement> & {
            title?: string;
          }
        >
      | string;
  }[];
}

export const GroupsHeader: React.FC<GroupsHeaderProps> = ({
  setSelectedTab,
  selectedTab,
  tabs,
}) => {
  return (
    <div className="groups-module-header">
      <NewSwitchTabs
        tabs={tabs}
        selectedTab={selectedTab}
        setSelectedTab={(e) => {
          setSelectedTab(e);
        }}
        tabButtonContainerStyles={{
          paddingLeft: 0,
          marginLeft: 0,
          paddingBottom: 0,
        }}
        tabTextStyle={{
          fontSize: '16px',
          lineHeight: '22px',
        }}
        tabButtonStyle={
          {
            // minWidth: '195px',
            // height: '58px',
          }
        }
        changeHoverState={true}
      />
    </div>
  );
};
