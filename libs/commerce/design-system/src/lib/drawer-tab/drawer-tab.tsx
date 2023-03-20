import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface DrawerTabProps {
  focused: boolean;
  icon: JSX.Element;
  text: string;
  containerStyle?: any;
}

export const DrawerTab: React.FC<DrawerTabProps> = ({
  focused,
  icon,
  text,
  containerStyle
}) => {
  return (
    <View
      style={[{
        backgroundColor: colors.charlestonGreen.secondary,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: focused
          ? colors.mediumAquamarine.color
          : colors.transparent.color,
        paddingVertical: 15,
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
      },containerStyle]}
    >
      {icon}
      <Text
        style={{
          ...fontConfig.default.bold,
          fontSize: 14,
          color: focused ? colors.mediumAquamarine.color : colors.white.color,
          marginLeft: 10,
        }}
      >
        {text}
      </Text>
    </View>
  );
};

export default DrawerTab;
