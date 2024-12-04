import React from 'react';
import './tab-navigation.scss';
import { NewSwitchTabs } from '@zonofi/shared';
import { About } from './about/about';
export const TabNavigation = () => {
  const [tab, setTab] = React.useState(0);

  const tabs = [{ tabName: 'About' }, { tabName: 'Members' }];
  return (
    <div className="tab-navigation">
      <div className="tab-navigation-tabs">
        <NewSwitchTabs
          tabs={tabs}
          selectedTab={tab}
          setSelectedTab={setTab}
          tabButtonStyle={{
            minWidth: 130,
            height: 48,
          }}
        />
        <div className="divider" />
        <div className="tab-navigation-tabs-tab">
          {tab === 0 ? <About /> : <>Hello</>}
        </div>
      </div>
      <div className="tab-navigation-footer">footer</div>
    </div>
  );
};
