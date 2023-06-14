import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Tab } from '../tab/tab';

/* eslint-disable-next-line */
export interface SwitchTabsProps {
  setSelectedTab?: (id: number) => void;
  selectedTab?: number;
  tabs?: any;
}

export const SwitchTabs: React.FC<SwitchTabsProps> = ({
  setSelectedTab,
  selectedTab,
  tabs,
}) => {
  return (
    <>
      {tabs.map((x: any, index: number) => (
        <TouchableOpacity
          onPress={() => setSelectedTab && setSelectedTab(index)}
          style={{
            height: 35,
            width: 128,
            justifyContent: 'center',
            borderTopLeftRadius: index === 0 ? 4 : 0,
            borderBottomLeftRadius: index === 0 ? 4 : 0,
            borderTopRightRadius: index === tabs?.length - 1 ? 4 : 0,
            borderBottomRightRadius: index === tabs?.length - 1 ? 4 : 0,
            borderWidth: 1,
            borderColor: selectedTab === index ? '#5281B0' : '#DFE0E0',
            alignItems: 'center',
          }}
        >
          <Tab value={x?.name} style={{}} selected={selectedTab === index} />
        </TouchableOpacity>
      ))}
    </>
  );
};

export default SwitchTabs;
