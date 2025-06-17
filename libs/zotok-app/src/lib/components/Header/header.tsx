import React from 'react';
import './header.scss';
import { TouchableOpacity, View, Text } from '../../common';
import { SVGS } from '../../assets';

interface HeaderProps {
  title: string;
  leftIcon?: string[];
  onLeftPress: () => void;
  subtitle?: string;
  rightIcons?: string[];
  onRightPress?: (index: number) => void;
}

export const Header: React.FC<HeaderProps> = ({
  title = '',
  leftIcon = SVGS.DrawerIcon,
  onLeftPress,
  subtitle = '',
  rightIcons = [],
  onRightPress,
}) => {
  return (
    <View className="header-container" flexDirection="row">
      <View className="header-container-left" flexDirection="row">
        <TouchableOpacity onPress={onLeftPress}>
          <img src={leftIcon as string} />
        </TouchableOpacity>
        <View>
          <Text className="header-title font-semibold">{title}</Text>
          {subtitle && (
            <Text className="header-subtitle font-regular">{subtitle}</Text>
          )}
        </View>
      </View>

      {rightIcons.length > 0 && (
        <View className="header-container-right" flexDirection="row">
          {rightIcons.map((icon, index) => (
            <TouchableOpacity key={index} onPress={() => onRightPress?.(index)}>
              <img src={icon} />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};
