import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';

/* eslint-disable-next-line */
export interface CustomerListStatusTagProps {
  isActive: boolean | null | undefined;
}

export function CustomerCfaDivisionTag(props: CustomerListStatusTagProps) {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getStatusTag = ({ isActive }: CustomerListStatusTagProps) => {
    const color = isActive ? '#4F9E52' : '#FF5851';
    const iconName = isActive ? 'checkmark-circle' : 'circle-with-cross';
    const text = isActive ? 'ACTIVE' : 'INACTIVE';
    const iconTyp = isActive ? 'ionicon' : 'entypo';
    return (
      <View
        style={{
          // width: isActive ? 55 : 65,
          width: 'auto',
          height: 18,
          // backgroundColor: isActive ? '#64E6BA1A' : '#E85B491A',
          borderRadius: 2,
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
        }}
      >
        <Icon type={iconTyp} name={iconName} size={14} color={color} />
        <span className="hoverText" style={{ display: 'none' }}>
          <Text style={{ fontSize: 10, opacity: 10, color }}>{text}</Text>
        </span>
      </View>
    );
  };

  return (
    <span
      style={{
        fontFamily: theme.fontConfig.regular.fontFamily,
        fontSize: 14,
        fontWeight: 500,
        color: theme.text.primary,
        textAlign: 'center',
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      {getStatusTag(props)}
    </span>
  );
}

export default CustomerCfaDivisionTag;
