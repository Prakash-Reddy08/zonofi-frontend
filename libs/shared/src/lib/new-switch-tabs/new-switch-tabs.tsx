import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';

import EStyleSheet from 'react-native-extended-stylesheet';
import _ from 'lodash';
import { maxWidth } from '@mui/system';

/* eslint-disable-next-line */
export interface NewSwitchTabsProps {
  setSelectedTab: (id: number) => void;
  selectedTab: number;
  tabs: string[];
  tabButtonContainerStyles?: any;
  tabButtonStyle?: any;
  tabWidth?: number;
  tabSpace?: number;
}

export const NewSwitchTabs: React.FC<NewSwitchTabsProps> = ({
  setSelectedTab,
  selectedTab,
  tabs,
  tabButtonContainerStyles,
  tabButtonStyle,
  tabWidth = 115,
  tabSpace = 0,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View style={[styles['tabButtons'], tabButtonContainerStyles]}>
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles['tabButton'],
            selectedTab === index && styles['activeTabButton'],
            {minWidth: tabWidth, marginRight: tabSpace }
          ]}
          onPress={() => {
            setSelectedTab(index);
          }}
        >
          <Text
            style={[
              {
                alignSelf: 'center',
                color: selectedTab === index ? '#2C9AD9' : theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                fontSize: 16,
              },
              tabButtonStyle,
            ]}
          >
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default NewSwitchTabs;

const styles = EStyleSheet.create({
  tabButtons: {
    flexDirection: 'row',
    paddingTop: 2.5,
    paddingRight: 20,
  },
  tabButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 8,
    minWidth: 115,
    height: 35,
  },
  activeTabButton: {
    borderStyle: 'soild',
    borderBottomWidth: 2,
    borderBottomColor: '#2C9AD9',
  },
});
