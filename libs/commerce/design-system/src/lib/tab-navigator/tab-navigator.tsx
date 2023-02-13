import React from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface TabNavigatorProps {
  TabList: TabBarItem[];
}

interface TabBarItem {
  tabName: string;
  tabView: JSX.Element;
}

export const TabNavigator: React.FC<TabNavigatorProps> = () => {
  const TAB_SIZE = 100 / 3;
  return (
    <View style={{ flexDirection: 'row', width: '100%' }}>
      <View
        style={{ width: `${TAB_SIZE}%`, backgroundColor: 'red', height: '100' }}
      >
        vfigu
      </View>
      <View
        style={{
          width: `${TAB_SIZE}%`,
          backgroundColor: 'pink',
          height: '100',
        }}
      />
      <View
        style={{
          width: `${TAB_SIZE}%`,
          backgroundColor: 'blue',
          height: '100',
        }}
      />
    </View>
  );
};

export default TabNavigator;
