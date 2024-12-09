import React from 'react';
import './tab-navigation.scss';
import { NewSwitchTabs } from '@zonofi/shared';
import { About } from './about/about';
import { Members } from './members/members';
export const TabNavigation = () => {
  const [tab, setTab] = React.useState(1);

  const tabs = [{ tabName: 'About' }, { tabName: 'Members' }];
  return (
    <>
      <div className="tab-navigation">
        <div className="tab-navigation-tabs">
          {tab === 0 ? <About /> : <Members />}
        </div>
      </div>
      <div className="tab-navigation-footer">footer</div>
    </>
  );
};
