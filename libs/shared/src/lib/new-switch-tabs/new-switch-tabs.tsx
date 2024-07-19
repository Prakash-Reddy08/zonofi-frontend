import React, { useContext } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';
import { CustomSvg } from '../custom-svg/custom-svg';
import EStyleSheet from 'react-native-extended-stylesheet';
import _ from 'lodash';

/* eslint-disable-next-line */

interface Tabs {
  tabName: string;
  tabIcon?: any;
}
export interface NewSwitchTabsProps {
  setSelectedTab: (id: number) => void;
  selectedTab: number;
  tabs: Tabs[];
  tabButtonContainerStyles?: any;
  tabButtonStyle?: any;
  tabTextStyle?: any;
}

export const NewSwitchTabs: React.FC<NewSwitchTabsProps> = ({
  setSelectedTab,
  selectedTab,
  tabs,
  tabButtonContainerStyles,
  tabButtonStyle,
  tabTextStyle,
  // tabWidth = 115,
  // minHeight,
  // tabSpace = 0,
}) => {
  const theme = useContext(ThemeContext).theme;

  return (
    <View style={[styles['tabButtons'], tabButtonContainerStyles]}>
      {tabs.map((tab, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles['tabButton'],
            selectedTab === index && styles['activeTabButton'],
            tabButtonStyle,
          ]}
          onPress={() => {
            setSelectedTab(index);
          }}
        >
          {tab?.tabIcon && !_.isEmpty(tab?.tabIcon) && (
            <View style={{ marginRight: 4 }}>
              <CustomSvg
                svg={tab?.tabIcon}
                colors={{
                  fill: selectedTab === index ? '#2C9AD9' : theme.text.primary,
                }}
              />
            </View>
          )}
          <Text
            style={[
              {
                alignSelf: 'center',
                color: selectedTab === index ? '#2C9AD9' : theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                fontSize: 16,
              },
              tabTextStyle,
            ]}
          >
            {tab?.tabName}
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
    alignItems: 'center',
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
