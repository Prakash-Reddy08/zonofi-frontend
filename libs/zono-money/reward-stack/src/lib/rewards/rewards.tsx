import React, { useEffect, useState } from 'react';
import { HeadingTabs } from '@zonofi/zono-money-design-system';
import Cashback from '../cashback/cashback';
import Gifts from '../gifts/gifts';

/* eslint-disable-next-line */
export interface RewardsProps {}

interface HeadingTabsProps {
  tabName: string;
  selected: boolean;
  badge: boolean;
}

// eslint-disable-next-line no-empty-pattern
export const Rewards: React.FC<RewardsProps> = ({}) => {
  const [viewHeadingTabs, setViewHeadingTabs] = useState(false);
  const [headings, setHeadings] = useState<HeadingTabsProps[]>([
    {
      tabName: 'Gifts',
      selected: true,
      badge: false,
    },
    {
      tabName: 'Cashback',
      selected: false,
      badge: false,
    },
  ]);
  const [type, setType] = useState('Gifts');

  const tabs = [...headings];
  const changeTabs = (selectedValue: string) => {
    setType(selectedValue);
    tabs?.map((value) => {
      value.tabName === selectedValue
        ? (value.selected = true)
        : (value.selected = false);
    });
    setHeadings(tabs);
  };

  useEffect(() => {
    setTimeout(() => {
      setViewHeadingTabs(true);
    }, 1000);
  }, []);

  return (
    <>
      <HeadingTabs
        headings={headings}
        switchTabs={changeTabs}
        canViewTab={viewHeadingTabs}
      />
      {type === 'Gifts' ? <Gifts /> : type === 'Cashback' ? <Cashback /> : null}
    </>
  );
};

export default Rewards;
