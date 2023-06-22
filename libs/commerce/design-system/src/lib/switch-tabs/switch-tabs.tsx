import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Tab } from '../tab/tab';

/* eslint-disable-next-line */
export interface SwitchTabsProps {
  setSelectedTab: (id: number) => void;
  selectedTab: number;
  tabs: string[];
}

export const SwitchTabs: React.FC<SwitchTabsProps> = ({
  setSelectedTab,
  selectedTab,
  tabs,
}) => {
  return (
    <>
      {tabs.map((tab, index) => (
        <TouchableOpacity
          onPress={() => setSelectedTab(index)}
          style={{
            height: 35,
            minWidth: 128,
            justifyContent: 'center',
            borderTopLeftRadius: index === 0 ? 4 : 0,
            borderBottomLeftRadius: index === 0 ? 4 : 0,
            borderTopRightRadius: index === tabs?.length - 1 ? 4 : 0,
            borderBottomRightRadius: index === tabs?.length - 1 ? 4 : 0,
            borderWidth: 1,
            borderColor: selectedTab === index ? '#5281B0' : '#DFE0E0',
            alignItems: 'center',
            paddingHorizontal: 8,
          }}
        >
          <Tab value={tab} selected={selectedTab === index} />
        </TouchableOpacity>
      ))}
    </>
  );
};

export default SwitchTabs;
