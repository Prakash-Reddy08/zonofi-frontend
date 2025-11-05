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
import { dispatch, updateSearchKey, Workspace } from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';

interface RightIconConfig {
  icon: string | JSX.Element;
  onPress?: () => void;
  allowCustomStyle?: boolean;
}

interface SearchConfig {
  enabled?: boolean;
  showWindow?: boolean;
  setShowWindow?: (val: boolean) => void;
  placeholderText?: string;
  onSearchAction?: () => void;
  customElement?: ReactNode;
  results?: ReactNode;
}

interface LeftIconConfig {
  icon?: string | JSX.Element;
  onPress?: () => void;
}

interface LayoutConfig {
  usingBaseLayout?: boolean;
  workspace?: Partial<Workspace>;
}

export interface HeaderProps {
  title?: string;
  subtitle?: string;
  leftIcon?: LeftIconConfig;
  rightIcons?: RightIconConfig[];
  search?: SearchConfig;
  layout?: LayoutConfig;
}

const DEFAULT_LEFT_ICON = <BackArrow color="#ffffff" />;

export const Header: React.FC<HeaderProps> = ({
  title = '',
  subtitle = '',
  leftIcon = {},
  rightIcons = [],
  search = {},
  layout = {},
}) => {
  const navigate = useNavigate();
  const DEFAULT_LEFT_PRESS = () => navigate(-1);

  const {
    enabled: showSearch = false,
    showWindow: showSearchWindow = false,
    setShowWindow: setShowSearchWindow,
    placeholderText = 'Search',
    onSearchAction,
    customElement: searchElement,
    results: searchResults,
  } = search;

  const {
    icon: leftIconElement = DEFAULT_LEFT_ICON,
    onPress: onLeftPress = DEFAULT_LEFT_PRESS,
  } = leftIcon;
  const { usingBaseLayout = false, workspace: workspaceInfo } = layout;

  const handleSearchEvent =
    (callback: () => void) => (e: React.SyntheticEvent) => {
      e.preventDefault();
      callback();
    };

  const handleEnterPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearchAction?.();
    }
  };

  const renderLeftIcon = () => {
    if (usingBaseLayout && workspaceInfo) {
      return (
        <Avatar
          profileUrl={workspaceInfo.profilePic}
          id={workspaceInfo.id}
          title={workspaceInfo.spaceName}
          size={36}
        />
      );
    }

    return isString(leftIconElement) ? (
      <img src={leftIconElement} alt="" />
    ) : (
      leftIconElement
    );
  };

  const renderRightIcon = (iconConfig: RightIconConfig, index: number) => (
    <TouchableOpacity
      className={
        iconConfig.allowCustomStyle ? '' : 'header-container--right_icons'
      }
      key={index}
      onPress={iconConfig.onPress}
    >
      {isString(iconConfig.icon) ? (
        <img
          src={iconConfig.icon}
          alt={`right-icon-${index}`}
          height={20}
          width={20}
        />
      ) : (
        iconConfig.icon
      )}
    </TouchableOpacity>
  );

  const renderSearchComponent = () => {
    if (searchElement) {
      return searchElement;
    }

    return (
      <SearchBar
        leftIcon={<BackIcon color="#000" />}
        placeholderText={placeholderText}
        onLeftClick={onSearchAction}
        handleFocus={handleSearchEvent(() => setShowSearchWindow?.(true))}
        handleClick={handleSearchEvent(() => setShowSearchWindow?.(true))}
        handleClear={handleSearchEvent(() => {
          dispatch(updateSearchKey(''));
          setShowSearchWindow?.(true);
        })}
        handleEnterPress={handleEnterPress}
      />
    );
  };

  const renderHeaderContent = () => {
    if (showSearch) {
      return renderSearchComponent();
    }

    return (
      <>
        <View className="header-container-left">
          <TouchableOpacity onPress={onLeftPress}>
            {renderLeftIcon()}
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
            {rightIcons.map(renderRightIcon)}
          </View>
        )}
      </>
    );
  };

  return (
    <View className="header">
      <View className="header-container">{renderHeaderContent()}</View>
      {showSearchWindow && searchResults}
    </View>
  );
};
