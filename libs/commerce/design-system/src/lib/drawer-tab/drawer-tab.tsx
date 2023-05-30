import { colors, fontConfig, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface DrawerTabProps {
  focused: boolean;
  icon: JSX.Element;
  text: string;
}

export const DrawerTab: React.FC<DrawerTabProps> = ({
  focused,
  icon,
  text,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        // backgroundColor: colors.charlestonGreen.secondary,
        // backgroundColor: theme.drawer.tab,
        // borderRadius: 6,
        borderBottomWidth: 2,
        // borderBottomColor: focused
        //   ? theme.status.success
        //   : colors.transparent.color,
        borderBottomColor: focused ? '#6BBE4D' : colors.transparent.color,
        paddingVertical: 15,
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {icon}
      <Text
        style={{
          fontFamily: theme.fontConfig.bold.fontFamily,
          fontSize: 14,
          color: focused ? theme.status.success : theme.text.primary,
          marginLeft: 10,
        }}
      >
        {text}
      </Text>
    </View>
  );
};

export default DrawerTab;
