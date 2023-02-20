import { colors, fontConfig } from '@zonofi/shared';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

/* eslint-disable-next-line */
export interface TabNavigatorProps {
  TabList: TabBarItem[];
  setSelectedTab?: (id: number) => void;
}

interface TabBarItem {
  tabName: string;
  tabView: JSX.Element;
}

export const TabNavigator: React.FC<TabNavigatorProps> = ({
  TabList,
  setSelectedTab,
}) => {
  const tabs = TabList.length === 0 ? 1 : TabList.length;
  const TAB_SIZE = 100 / tabs;
  const [selectedId, setSelectedId] = useState(0);
  return (
    <>
      <View style={{ flexDirection: 'row', width: '100%' }}>
        {TabList.map((item, index) => {
          return (
            <TouchableOpacity
              style={{ width: `${TAB_SIZE}%` }}
              onPress={() => {
                setSelectedId(index);
                setSelectedTab && setSelectedTab(index);
              }}
            >
              <View style={{ width: 'fit-content' }}>
                <Text
                  style={
                    index === selectedId
                      ? styles.selectedTab
                      : styles.unselectedTab
                  }
                >
                  {item.tabName}
                </Text>
                <View style={index === selectedId && styles.highLight} />
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
      {TabList[selectedId].tabView}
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
