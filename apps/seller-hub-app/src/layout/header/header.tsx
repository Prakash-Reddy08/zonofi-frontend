import React, { ReactNode } from 'react';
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

interface RightIconsProps {
  icon: string | JSX.Element;
  onPress?: () => void;
  allowCustomStyle?: boolean;
}

export interface HeaderProps {
  title?: string;
  leftIcon?: string | JSX.Element;
  onLeftPress?: () => void;
  subtitle?: string;
  rightIcons?: RightIconsProps[];
  search?: {
    showSearch?: boolean;
    placeholderText?: string;
    onSearchLeft?: () => void;
    searchElement?: ReactNode;
    searchResults?: ReactNode;
  };
}

export const Header: React.FC<HeaderProps> = ({
  title = '',
  leftIcon = SVGS.DrawerIcon,
  onLeftPress,
  subtitle = '',
  rightIcons = [],
  search = {},
}) => {
  const {
    showSearch = false,
    placeholderText = '',
    onSearchLeft,
    searchElement = (
      <SearchBar
        leftIcon={<BackIcon color="#000" />}
        placeholderText={placeholderText}
        onLeftClick={onSearchLeft}
      />
    ),
    searchResults,
  } = search;

  return (
    <React.Fragment>
      <View className="header-container">
        {showSearch ? (
          searchElement
        ) : (
          <>
            <View className="header-container-left">
              <TouchableOpacity onPress={onLeftPress}>
                {isString(leftIcon) ? <img src={leftIcon} alt="" /> : leftIcon}
              </TouchableOpacity>
              <View className="header-container-left-text">
                <Text className="header-title font-semibold">{title}</Text>
                {subtitle && (
                  <Text className="header-subtitle font-regular">
                    {subtitle}
                  </Text>
                )}
              </View>
            </View>

            {rightIcons.length > 0 && (
              <View className="header-container--right">
                {rightIcons.map(
                  ({ icon, onPress, allowCustomStyle = false }, index) => (
                    <TouchableOpacity
                      className={
                        allowCustomStyle ? '' : 'header-container--right_icons'
                      }
                      key={index}
                      onPress={onPress}
                    >
                      {isString(icon) ? (
                        <img src={icon} alt={`right-icon-${index}`} />
                      ) : (
                        icon
                      )}
                    </TouchableOpacity>
                  )
                )}
              </View>
            )}
          </>
        )}
      </View>
      {searchResults}
    </React.Fragment>
  );
};
