import React, { useContext, useEffect } from 'react';

import { CustomSvg } from '@zonofi/shared';
import _ from 'lodash';
import './custom-switch-tabs.scss';
import { GetString } from '@zonofi/zo-components';

interface Tabs {
  tabName: string;
  tabIcon?: any;
}
export interface CustomSwitchTabsProps {
  setSelectedTab: (id: number) => void;
  selectedTab: number;
  tabs: Tabs[];
  tabButtonContainerStyles?: any;
  tabButtonStyle?: any;
}

export const CustomSwitchTabs: React.FC<CustomSwitchTabsProps> = ({
  setSelectedTab,
  selectedTab,
  tabs,
  tabButtonContainerStyles,
  tabButtonStyle,
}) => {
  return (
    <div
      className="custom-switch-tab-button-container"
      style={{
        ...tabButtonContainerStyles,
      }}
    >
      {tabs.map((tab, index) => (
        <div
          key={index}
          className={`custom-switch-tab-button ${
            selectedTab === index ? 'custom-switch-active-tab-button' : ''
          }`}
          style={{
            ...tabButtonStyle,
          }}
          onClick={() => {
            setSelectedTab(index);
          }}
        >
          {tab?.tabIcon && !_.isEmpty(tab?.tabIcon) && (
            <CustomSvg
              svg={tab?.tabIcon}
              colors={{
                fill: selectedTab === index ? '#2C9AD9' : '#1F1F1F',
              }}
              width={24}
            />
          )}
          <GetString
            text={tab?.tabName}
            fontColor={selectedTab === index ? '#2C9AD9' : '#1F1F1F'}
            fontStyle="semibold"
            fontSize="14px"
          />
        </div>
      ))}
    </div>
  );
};

export default CustomSwitchTabs;
