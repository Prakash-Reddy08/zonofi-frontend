import React, { ReactNode } from 'react';
import './header.scss';
import {
  TouchableOpacity,
  View,
  Text,
  SearchBar,
  Avatar,
} from '@zonofi/seller-hub';
import { isString } from 'lodash';
import { ReactComponent as BackIcon } from '@zonofi/svg-icons/arrow_left.svg';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';
import { dispatch, updateSearchKey } from '@zonofi/zono-money-store';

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
  showSearch?: boolean;
  showSearchWindow?: boolean;
  setShowSearchWindow?: (val: boolean) => void;
  placeholderText?: string;
  onSearchLeft?: () => void;
  searchElement?: ReactNode;
  searchResults?: ReactNode;
  usingBaseLayout?: boolean;
  workspaceInfo?: {
    id?: string;
    [key: string]: any;
  };
}

export const Header: React.FC<HeaderProps> = ({
  title = '',
  leftIcon = <BackArrow color="#ffffff" />,
  onLeftPress,
  subtitle = '',
  rightIcons = [],
  showSearch = false,
  placeholderText = 'Search',
  onSearchLeft,
  searchElement,
  searchResults,
  showSearchWindow,
  setShowSearchWindow,
  usingBaseLayout,
  workspaceInfo,
}) => {
  const SearchCompoment = searchElement ?? (
    <SearchBar
      leftIcon={<BackIcon color="#000" />}
      placeholderText={placeholderText}
      onLeftClick={onSearchLeft}
      handleFocus={(e) => {
        e.preventDefault();
        setShowSearchWindow?.(true);
      }}
      handleClick={(e) => {
        e.preventDefault();
        setShowSearchWindow?.(true);
      }}
      handleClear={(e) => {
        e.preventDefault();
        dispatch(updateSearchKey(''));
        setShowSearchWindow?.(true);
      }}
      handleEnterPress={(e) => {
        if (e.key === 'Enter') {
          onSearchLeft?.();
        }
      }}
    />
  );

  return (
    <View className="header">
      <View className="header-container">
        {showSearch ? (
          SearchCompoment
        ) : (
          <>
            <View className="header-container-left">
              <TouchableOpacity onPress={onLeftPress}>
                {usingBaseLayout && workspaceInfo ? (
                  <Avatar
                    profileUrl={workspaceInfo?.profilePic}
                    id={workspaceInfo?.id}
                    title={workspaceInfo?.name}
                    size={36}
                  />
                ) : isString(leftIcon) ? (
                  <img src={leftIcon} alt="" />
                ) : (
                  leftIcon
                )}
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
                        <img
                          src={icon}
                          alt={`right-icon-${index}`}
                          height={20}
                          width={20}
                        />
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
      {showSearchWindow && searchResults}
    </View>
  );
};
