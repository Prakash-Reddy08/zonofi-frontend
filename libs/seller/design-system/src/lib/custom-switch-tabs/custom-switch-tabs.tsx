import React, { useContext, useEffect } from 'react';

import { CustomSvg } from '@zonofi/shared';
import _ from 'lodash';
import './custom-switch-tabs.scss';
import { GetString } from '@zonofi/zo-components';

interface Tabs {
  tabIds: string[];
  tabName: string;
  tabIcon?: any;
}
export interface CustomSwitchTabsProps {
  setSelectedTabIds: (id: string[]) => void;
  selectedTabIds: string[];
  tabs: Tabs[];
  tabButtonContainerStyles?: any;
}

export const CustomSwitchTabs: React.FC<CustomSwitchTabsProps> = ({
  setSelectedTabIds,
  selectedTabIds,
  tabs,
  tabButtonContainerStyles,
}) => {
  return (
    <div
      className="custom-switch-tab-button-container"
      style={{
        ...tabButtonContainerStyles,
      }}
    >
      {tabs.map((tab) => (
        <div
          key={tab?.tabName}
          className={`custom-switch-tab-button ${
            tab?.tabIds?.some((x) => selectedTabIds?.includes(x))
              ? 'custom-switch-active-tab-button'
              : ''
          }`}
          onClick={() => {
            setSelectedTabIds(tab?.tabIds);
          }}
        >
          {tab?.tabIcon && !_.isEmpty(tab?.tabIcon) && (
            <CustomSvg
              svg={tab?.tabIcon}
              colors={{
                fill: tab?.tabIds?.some((x) => selectedTabIds?.includes(x))
                  ? '#2C9AD9'
                  : '#1F1F1F',
              }}
              width={24}
            />
          )}
          <GetString
            text={tab?.tabName}
            fontColor={
              tab?.tabIds?.some((x) => selectedTabIds?.includes(x))
                ? '#2C9AD9'
                : '#1F1F1F'
            }
            fontStyle="semibold"
            fontSize="14px"
          />
        </div>
      ))}
    </div>
  );
};

export default CustomSwitchTabs;
