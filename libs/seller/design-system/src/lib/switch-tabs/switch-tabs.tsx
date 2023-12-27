import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { useNavigate } from 'react-router-dom';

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
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();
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
            borderColor:
              selectedTab === index ? theme.selectedTab.color : '#DFE0E0',
            alignItems: 'center',
            paddingHorizontal: 8,
          }}
          key={index}
        >
          <View
            style={{
              borderColor:
                selectedTab === index ? theme.selectedTab.color : '#DFE0E040',
            }}
          >
            <Text
              style={{
                color:
                  selectedTab === index ? theme.selectedTab.color : '#808285',
                ...theme.fontConfig.bold,
              }}
            >
              {tab}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </>
  );
};

export default SwitchTabs;
