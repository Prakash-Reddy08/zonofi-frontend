import { NewSwitchTabs, ThemeContext } from '@zonofi/shared';
import React from 'react';

interface UploadedMediaDrawerHeaderProps {
  tabs: any[];
  tab: number;
  setTab: (val: number) => any;
}

export const UploadedMediaDrawerHeader: React.FC<
  UploadedMediaDrawerHeaderProps
> = ({ tabs, tab, setTab }) => {
  const currentTheme = React.useContext(ThemeContext);
  const theme = currentTheme.theme;
  return (
    <div className="uploaded-media-drawer-header">
      <div className="title">
        <span className="head" style={theme.fontConfig.semiBold}>
          Reference
        </span>
      </div>
      {/* <div className="switch-tab-button-container">
        <NewSwitchTabs
          tabs={tabs}
          selectedTab={tab}
          setSelectedTab={setTab}
          tabButtonStyle={{
            minWidth: 130,
            marginRight: 15,
            height: 40,
          }}
        />
      </div> */}
    </div>
  );
};
