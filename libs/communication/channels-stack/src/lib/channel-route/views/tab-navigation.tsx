import React, { useMemo } from 'react';
import './tab-navigation.scss';
import { NewSwitchTabs } from '@zonofi/shared';
import { About } from './about/about';
import { Members } from './members/members';
import { Footer } from './footer';
export const TabNavigation = () => {
  const [tab, setTab] = React.useState(0);
  const { label, showIcon } = useMemo(() => {
    return tab === 0
      ? { showIcon: true, label: 'Create & Assign Members' }
      : { showIcon: false, label: 'Assign To Channel' };
  }, [tab]);
  return (
    <>
      <div className="tab-navigation">
        <div className="tab-navigation-tabs">
          {tab === 0 ? <About /> : <Members />}
        </div>
      </div>
      <div className="tab-navigation-footer">
        <Footer label={label} onClick={() => {}} showIcon={showIcon} />
      </div>
    </>
  );
};
