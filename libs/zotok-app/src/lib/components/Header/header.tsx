import React from 'react';
import './header.scss';
import { TouchableOpacity, View, Text } from '../../common';
import { SVGS } from '../../assets';

interface HeaderProps {
  title: string;
  subtitle?: string;
  rightIcons?: string[];
  onDrawerPress: () => void;
  onRightPress?: (index: number) => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  rightIcons = [],
  onDrawerPress,
  onRightPress,
}) => {
  return (
    <View className="header-container" flexDirection="row">
      <View className="header-container-left" flexDirection="row">
        <TouchableOpacity onPress={onDrawerPress}>
          <img src={SVGS.DrawerIcon} />
        </TouchableOpacity>
        <View>
          <Text className="header-title font-semibold">{title}</Text>
          {subtitle && (
            <Text className="header-subtitle font-regular">{subtitle}</Text>
          )}
        </View>
      </View>

      <View className="header-container-right" flexDirection="row">
        {rightIcons?.map((icon, index) => (
          <TouchableOpacity key={index} onPress={() => onRightPress?.(index)}>
            <img src={icon} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
