import React, { useContext } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { useNavigate } from 'react-router-dom';

import { ThemeContext, ALL_ROUTES } from '@zonofi/shared';
import { Hoverable } from 'react-native-web-hover';
export enum ConfigurationConstants {
  INSTALL_APPS = 'Install Apps'
}
interface SideBarProps {
    setActiveTab : React.Dispatch<React.SetStateAction<ConfigurationConstants>>,
    activeTab: ConfigurationConstants
}

export const SideBar: React.FC<SideBarProps> = ({
    activeTab,
    setActiveTab
}) => {
  const theme2 = useTheme() as any;
  const { fonts } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigate = useNavigate();

  const isInstallAppActive = activeTab === ConfigurationConstants.INSTALL_APPS;
  const installAppFont = isInstallAppActive ? fonts.semiBold : fonts.regular;

  return (
    <View
      style={[
        styles.wrapper,
        {
          backgroundColor: theme.header.primary,
        },
      ]}
    >
      <Hoverable>
        {({ hovered }) => (
          <TouchableOpacity
            style={[
              styles.button,
              {
                backgroundColor:
                  hovered || isInstallAppActive
                    ? theme.enableEdit
                      ? '#1A1B23'
                      : theme.linearGradient.secondary
                    : '',
                marginTop: 15,
              },
            ]}
              onPress={() => {
                setActiveTab(ConfigurationConstants.INSTALL_APPS);
                navigate(ALL_ROUTES.CONFIGURATIONS);
              }}
            >
            <View
              style={{
                width: '100%',
                padding: 5,
              }}
            >
              <Text
                style={[
                  styles.title,
                  installAppFont,
                  { color: theme.text.primary },
                ]}
              >
                Install Apps
              </Text>
            </View>
          </TouchableOpacity>
        )}
      </Hoverable>
    </View>
  );
};

const styles = EStyleSheet.create({
  wrapper: {
    width: 206,
    height: '89.3%',
    borderRadius: 5,
    marginTop: 20,
    marginLeft: 10,
  },
  button: {
    height: 45,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    alignSelf: 'center',
    marginLeft: 24,
  },
  title: {
    color: '#fff',
    marginLeft: 14,
    fontSize: 12,
  },
  usersTab: {},
  userName: {
    color: '#fff',
    fontSize: 14,
    lineHeight: 17,
    marginLeft: 27,
    marginTop: 24,
  },
  userPhone: {
    color: '#9295a5',
    fontSize: 12,
    lineHeight: 14,
    marginLeft: 27,
  },
});
