import React from 'react';
import './header.scss';
import { SVGS, TouchableOpacity, View, Text } from '@zonofi/seller-hub';
import { isString } from 'lodash';

export interface HeaderProps {
  title?: string;
  leftIcon?: string | JSX.Element;
  onLeftPress?: () => void;
  subtitle?: string;
  rightIcons?: string[];
  onRightPress?: (index: number) => void;
  rightComponent?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({
  title = '',
  leftIcon = SVGS.DrawerIcon,
  onLeftPress,
  subtitle = '',
  rightIcons = [],
  onRightPress,
  rightComponent,
}) => {
  return (
    <View className="header-container">
      <View className="header-container-left">
        <TouchableOpacity onPress={onLeftPress}>
          {isString(leftIcon) ? <img src={leftIcon} alt="" /> : leftIcon}
        </TouchableOpacity>
        <View className="header-container-left-text">
          <Text className="header-title font-semibold">{title}</Text>
          {subtitle && (
            <Text className="header-subtitle font-regular">{subtitle}</Text>
          )}
        </View>
      </View>

      {rightIcons.length > 0 && (
        <View className="header-container-right">
          {rightIcons.map((icon, index) => (
            <TouchableOpacity key={index} onPress={() => onRightPress?.(index)}>
              <img src={icon} alt="" />
            </TouchableOpacity>
          ))}
        </View>
      )}
      {rightComponent && rightComponent}
    </View>
  );
};
