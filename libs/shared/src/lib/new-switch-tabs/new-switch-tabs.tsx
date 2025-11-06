import React, { useContext, useEffect } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { CustomSvg } from '../custom-svg/custom-svg';
import _ from 'lodash';
import './styles.scss';

interface Tabs {
  tabName: string;
  tabIcon?: any;
  tabInfo?: any;
  disabled?: boolean;
  tabWidth?: number;
}
export interface NewSwitchTabsProps {
  setSelectedTab: (id: number) => void;
  selectedTab: number;
  tabs: Tabs[];
  tabButtonContainerStyles?: any;
  tabButtonStyle?: any;
  tabTextStyle?: any;
  changeHoverState?: boolean | null;
  activeTabClassName?: string;
  tabClassName?: string;
}

export const NewSwitchTabs: React.FC<NewSwitchTabsProps> = ({
  setSelectedTab,
  selectedTab,
  tabs,
  tabButtonContainerStyles,
  tabButtonStyle,
  tabTextStyle,
  changeHoverState = null,
  activeTabClassName,
  tabClassName,
}) => {
  const theme = useContext(ThemeContext).theme;
  const [viewportWidth, setViewportWidth] = React.useState(window.innerWidth);

  const [selectedTabHovered, setSelectedTabHovered] = React.useState<
    number | null
  >(null);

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
        paddingRight: viewportWidth > 600 ? 15 : 0,
        paddingLeft: viewportWidth > 600 ? 16 : 0,
        ...tabButtonContainerStyles,
      }}
    >
      {tabs.map((tab, index) => (
        <div
          key={index}
          // className={`swicth-tab-button ${selectedTab === index ? 'swicth-active-tab-button' : ''
          //   }`}
          className={`swicth-tab-button ${tabClassName || ''} ${
            selectedTab === index
              ? `swicth-active-tab-button ${activeTabClassName || ''}`
              : ''
          }`}
          onMouseEnter={() => {
            !tab?.disabled && changeHoverState && setSelectedTabHovered(index);
          }}
          onMouseLeave={() => {
            !tab?.disabled && changeHoverState && setSelectedTabHovered(null);
          }}
          style={{
            ...tabButtonStyle,
            marginRight: viewportWidth > 600 ? tabButtonStyle?.marginRight : 0,
            display: 'flex',
            justifyContent: 'center',
            alignContent: 'center',
            ...(tab.tabWidth ? { minWidth: tab.tabWidth } : {}),
            backgroundColor: selectedTabHovered === index ? '#EBF6FD' : '',
          }}
          onClick={() => {
            !tab?.disabled && setSelectedTab(index);
          }}
        >
          {tab?.tabIcon && !_.isEmpty(tab?.tabIcon) && (
            <div className="switch-tab-button-icon-container">
              {typeof tab?.tabIcon === 'string' ? (
                <img src={tab?.tabIcon} alt="" style={{ width: 24 }} />
              ) : (
                <CustomSvg
                  svg={tab?.tabIcon}
                  colors={{
                    fill:
                      selectedTab === index ? '#2C9AD9' : theme.text.primary,
                  }}
                  width={24}
                />
              )}

              {tab.tabInfo && (
                <span className="switch-tab-button-info">{tab.tabInfo}</span>
              )}
            </div>
          )}
          <div
            style={{
              alignSelf: 'center',
              color: selectedTab === index ? '#2C9AD9' : theme.text.primary,
              fontFamily:
                selectedTab === index
                  ? theme.fontConfig.semiBold.fontFamily
                  : theme.fontConfig.regular.fontFamily,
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
