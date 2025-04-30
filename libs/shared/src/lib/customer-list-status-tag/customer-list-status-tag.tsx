import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { ThemeContext } from '../contexts/ThemeContext';
import { SHARED_SVGS } from '../assets';

/* eslint-disable-next-line */
export interface CustomerListStatusTagProps {
  isActive: boolean;
}

export function CustomerListStatusTag(props: CustomerListStatusTagProps) {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const getStatusTag = (isActive: boolean) => {
    const color = isActive ? '#00C17F' : '#DD360C';
    // const iconName = isActive ? 'unlock' : 'lock';
    // const iconName = isActive
    //   ? SHARED_SVGS?.UnLockIconNew
    //   : SHARED_SVGS?.LockIconNew;
    // const text = isActive ? 'Unlocked' : 'Locked';
    const iconName = isActive
      ? ''
      : SHARED_SVGS?.LockIconNew;
    const text = isActive ? '' : 'Locked';
    return (
      <View
        style={{
          width: 'auto',
          height: 24,
          // backgroundColor: isActive ? '#EAF8F2' : '#E85B491A',
          backgroundColor: isActive ? '' : '#E85B491A',
          borderRadius: 4,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: 8,
          paddingVertical: 4,
          gap: 4,
        }}
      >
        {/* <Icon type={'evilicon'} name={iconName} size={14} color={color} /> */}
        <img src={iconName} alt={text} title={text} />
        <Text
          style={{
            fontSize: 12,
            opacity: 10,
            color,
            ...theme.fontConfig.regular,
          }}
        >
          {text}
        </Text>
      </View>
    );
  };

  return (
    // <div
    //         style={{
    //           width: '6rem',
    //           display: 'flex',
    //           alignItems: 'center',
    //           minWidth: 100,
    //           justifyContent: 'center',
    //           marginLeft: 30,
    //         }}
    //       >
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
      {getStatusTag(props.isActive)}
    </span>
    // </div>
  );
}

export default CustomerListStatusTag;
