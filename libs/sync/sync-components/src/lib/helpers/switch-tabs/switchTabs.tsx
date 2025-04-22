import React, { useContext, useEffect } from 'react';
import _ from 'lodash';
import './switch-tabs.scss';

interface Tabs {
  tabName: string;
  tabIcon?: any;
  selectedIcon?: any;
  unselectedIcon?: any;
  tabInfo?: any;
}
export interface NewSwitchTabsProps {
  setSelectedTab: (id: number) => void;
  selectedTab: number;
  tabs: Tabs[];
  tabButtonContainerStyles?: any;
  tabButtonStyle?: any;
  tabTextStyle?: any;
}

export const NewSwitchTabs: React.FC<NewSwitchTabsProps> = ({
  setSelectedTab,
  selectedTab,
  tabs,
  tabButtonContainerStyles,
  tabButtonStyle,
  tabTextStyle,
}) => {
  const [viewportWidth, setViewportWidth] = React.useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      className="switch-tab-button-container"
      style={{
        ...tabButtonContainerStyles,
        paddingRight: viewportWidth > 600 ? 15 : 0,
        paddingLeft: viewportWidth > 600 ? 15 : 0,
        display: 'flex',
        gap: '25px',
      }}
    >
      {tabs.map((tab, index) => (
        <div
          key={index}
          className={`swicth-tab-button ${
            selectedTab === index ? 'swicth-active-tab-button' : ''
          }`}
          style={{
            ...tabButtonStyle,
            marginRight: viewportWidth > 600 ? tabButtonStyle?.marginRight : 0,
            display: 'flex',
            justifyContent: 'center',
            alignContent: 'center',
          }}
          onClick={() => {
            setSelectedTab(index);
          }}
        >
          {tab?.tabIcon && !_.isEmpty(tab?.tabIcon) && (
            <div className="switch-tab-button-icon-container">
              {tab.tabInfo && (
                <span className="switch-tab-button-info">{tab.tabInfo}</span>
              )}
            </div>
          )}
          <img
            src={
              selectedTab === index ? tab?.selectedIcon : tab?.unselectedIcon
            }
            alt={tab?.tabName}
          />
          <div
            style={{
              alignSelf: 'center',
              color: selectedTab === index ? '#2C9AD9' : '#454545',
              marginLeft: 4,
              marginTop: -2,
              ...tabTextStyle,
            }}
            className="comms-font-size-medium"
          >
            {tab?.tabName}
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewSwitchTabs;
