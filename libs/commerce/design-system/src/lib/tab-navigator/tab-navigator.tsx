import { colors, fontConfig } from '@zonofi/shared';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

/* eslint-disable-next-line */
export interface TabNavigatorProps {
  TabList: TabBarItem[];
  setSelectedTab?: (id: number) => void;
  separator?: JSX.Element;
}

interface TabBarItem {
  tabOption: (focus: boolean) => JSX.Element;
  tabView: JSX.Element;
}

export const TabNavigator: React.FC<TabNavigatorProps> = ({
  TabList,
  setSelectedTab,
  separator,
}) => {
  const tabs = TabList.length === 0 ? 1 : TabList.length;
  const TAB_SIZE = 100 / tabs + 1;
  const [selectedId, setSelectedId] = useState(0);
  return (
    <>
      <View
        style={{ flexDirection: 'row', width: '100%', alignItems: 'center' }}
      >
        {TabList.map((item, index) => {
          return (
            <TouchableOpacity
              style={{ width: `${TAB_SIZE}%`, paddingHorizontal: 5 }}
              onPress={() => {
                setSelectedId(index);
                setSelectedTab && setSelectedTab(index);
              }}
            >
              {item.tabOption(index === selectedId)}
            </TouchableOpacity>
          );
        })}
      </View>
      {separator}
      {TabList[selectedId]?.tabView}
    </>
  );
};

const styles = StyleSheet.create({
  selectedTab: {
    ...fontConfig.default.semiBold,
    fontSize: 14,
    color: colors.crayolaGreen.color,
  },
  unselectedTab: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  highLight: {
    backgroundColor: colors.crayolaGreen.color,
    height: 2,
    marginVertical: 2,
    borderRadius: 3,
  },
});

export default TabNavigator;
