import React from 'react';
import './header.scss';
import {
  SVGS,
  TouchableOpacity,
  View,
  Text,
  SearchBar,
} from '@zonofi/seller-hub';
import { isString } from 'lodash';
import { ReactComponent as BackIcon } from '@zonofi/svg-icons/arrow_left.svg';

export interface HeaderProps {
  title?: string;
  leftIcon?: string | JSX.Element;
  onLeftPress?: () => void;
  subtitle?: string;
  rightIcons?: (string | JSX.Element)[];
  onRightPress?: (index: number) => void;
  rightComponent?: React.ReactNode;
  showSearch?: boolean;
  placeholderText?: string;
  onSearchLeft?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title = '',
  leftIcon = SVGS.DrawerIcon,
  onLeftPress,
  subtitle = '',
  rightIcons = [],
  onRightPress,
  rightComponent,
  showSearch = false,
  placeholderText = '',
  onSearchLeft,
}) => {
  return (
    <View className="header-container">
      {showSearch ? (
        <SearchBar
          leftIcon={<BackIcon color="#000" />}
          placeholderText={placeholderText}
          onLeftClick={onSearchLeft}
        />
      ) : (
        <>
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
            <View className="header-container--right">
              {rightIcons.map((icon, index) => (
                <TouchableOpacity
                  className="header-container--right_icons"
                  key={index}
                  onPress={() => onRightPress?.(index)}
                >
                  {isString(icon) ? (
                    <img src={icon} alt={`right-icon-${index}`} />
                  ) : (
                    icon
                  )}
                </TouchableOpacity>
              ))}
            </View>
          )}
          {rightComponent && rightComponent}
        </>
      )}
    </View>
  );
};
