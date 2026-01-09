import React from 'react';
import './header.scss';
import {
  TouchableOpacity,
  SearchBar,
  Avatar,
  SearchConfig,
} from '@zonofi/seller-hub';
import { isString } from 'lodash';
import { ReactComponent as BackIcon } from '@zonofi/svg-icons/arrow_left.svg';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';
import { ReactComponent as HamburgerMenu } from '@zonofi/svg-icons/hamburger-menu.svg';
import {
  clearExtraDetails,
  dispatch,
  updateSearchKey,
  Workspace,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';

interface RightIconConfig {
  icon: string | JSX.Element;
  onPress?: () => void;
  allowCustomStyle?: boolean;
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
  titleTag?: React.ReactNode;
  subtitle?: string;
  leftIcon?: LeftIconConfig;
  rightIcons?: RightIconConfig[];
  search?: SearchConfig;
  layout?: LayoutConfig;
}

const DEFAULT_LEFT_ICON = <BackArrow color="#ffffff" />;

export const Header: React.FC<HeaderProps> = ({
  title = '',
  titleTag,
  subtitle = '',
  leftIcon = {},
  rightIcons = [],
  search = {},
  layout = {},
}) => {
  const navigate = useNavigate();
  const DEFAULT_LEFT_PRESS = () => {
    navigate(-1);
    dispatch(clearExtraDetails());
  };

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
      // onSearchAction?.();
    }
  };

  const renderLeftIcon = () => {
    if (usingBaseLayout && workspaceInfo) {
      return (
        // <Avatar
        //   profileUrl={workspaceInfo.profilePic}
        //   id={workspaceInfo.id}
        //   title={workspaceInfo.spaceName}
        //   size={36}
        // />
        <HamburgerMenu width={24} height={24} />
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
        onLeftClick={() => {
          dispatch(updateSearchKey(''));
          onSearchAction?.();
        }}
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
        <div className="header-container-left">
          <TouchableOpacity onPress={onLeftPress}>
            {renderLeftIcon()}
          </TouchableOpacity>

          <div className="header-container-left-text">
            <span className="header-title font-semibold">
              {title} {titleTag && titleTag}
            </span>
            {subtitle && (
              <span className="header-subtitle font-regular">{subtitle}</span>
            )}
          </div>
        </div>

        {rightIcons.length > 0 && (
          <div className="header-container--right">
            {rightIcons?.filter(Boolean)?.map(renderRightIcon)}
          </div>
        )}
      </>
    );
  };

  return (
    <div className="header">
      <div className="header-container">{renderHeaderContent()}</div>
      {showSearchWindow && searchResults}
    </div>
  );
};
