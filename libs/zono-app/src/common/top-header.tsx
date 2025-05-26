import {
  dispatch,
  getMobileAppliedFilterByScreen,
  MobileSiftScreen,
  TrackEventType,
  updateTopHeaderHeight,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import {
  LayoutChangeEvent,
  StatusBar,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../assets';
import { NofiticationBell } from '../bottom-navigation-stack/notification-bell';
import { CartCountButton } from '../cart-stack';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { titleTruncate } from '@zonofi/common';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Toast } from './toast';
import { getFormattedName } from '../helpers';
import { Text } from './text';
import { hasAppliedFilters } from '../smart-filter';
import { TouchableEvent } from './touchable-event';

export interface TopHeaderProps {
  // Navigation
  onNavigateToFeeds?: (() => void) | false;
  onGoBack?: (() => void) | false;

  // Header content
  headerText?: string;
  subHeaderText?: string | React.JSX.Element;
  headerTextStyle?: StyleProp<ViewStyle>;
  extraHeaderTextStyle?: StyleProp<ViewStyle>;
  showActions?: boolean;

  // Menu and actions
  onOpenMenuDrawer?: (() => void) | false;
  onWhatsAppClick?: (() => void) | false;
  onCartClick?: (() => void) | false;
  onFilterClick?: (() => void) | false;
  onSearchClick?: (() => void) | false;
  onCalendarClick?: (() => void) | false;
  onDownloadClick?: (() => void) | false;
  onMenuOptionClick?: (() => void) | false;
  onReorderClick?: (() => void) | false;
  onEditClick?: (() => void) | false;
  onCheckIconClick?: (() => void) | false;
  onClikInfoIcon?: (() => void) | false;
  onAddIconClick?: (() => void) | false;
  onshowCallClick?: (() => void) | false;
  onMarkAsReadClick?: (() => void) | false;
  onImageSearchClick?: (() => void) | false;
  onShowLoader?: boolean;
  onPlusIconPress?: (() => void) | false;
  onCrossPress?: (() => void) | false;
  onHeaderTextPress?: () => void;

  // Additional styles
  containerStyles?: StyleProp<ViewStyle>;
  showBorderBottom?: boolean;
  headerTextWidth?: number;
  subHeaderTextWidth?: number;
  truncateText?: boolean;
  extraAction?: boolean | JSX.Element;
  extraHeaderTextAction?: boolean | JSX.Element;
  filterScreen?: MobileSiftScreen;
  isHeaderDisable?: boolean;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onNavigateToFeeds,
  onGoBack,
  headerText,
  subHeaderText,
  headerTextStyle,
  extraHeaderTextStyle,
  onOpenMenuDrawer,
  onWhatsAppClick,
  onEditClick,
  showActions = true,
  onCartClick,
  onFilterClick,
  onSearchClick,
  onCalendarClick,
  onDownloadClick,
  onMenuOptionClick,
  onReorderClick,
  onClikInfoIcon,
  onAddIconClick,
  onCheckIconClick,
  onshowCallClick,
  onMarkAsReadClick,
  onImageSearchClick,
  onShowLoader,
  onPlusIconPress,
  onCrossPress,
  containerStyles,
  showBorderBottom = false,
  headerTextWidth,
  subHeaderTextWidth,
  truncateText = true,
  extraAction = false,
  extraHeaderTextAction = false,
  filterScreen,
  isHeaderDisable = true,
  onHeaderTextPress,
}) => {
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(filterScreen as MobileSiftScreen)
  );
  const hasAppliedFilter = hasAppliedFilters(
    filterScreen as MobileSiftScreen,
    appliedFilters
  );

  const insets = useSafeAreaInsets();
  const onLayoutChange = (e: LayoutChangeEvent) => {
    dispatch(updateTopHeaderHeight(e.nativeEvent.layout.height));
  };
  const getSubHeaderText = () => {
    if (!subHeaderText) return;
    return typeof subHeaderText === 'string' ? (
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          {
            color: colors['lightTheme'].textSecondary,
            letterSpacing: -0.12,
            maxWidth: subHeaderTextWidth || ACTUAL_WIDTH * 0.5,
          },
        ]}
      >
        {subHeaderText}
      </Text>
    ) : (
      subHeaderText
    );
  };

  return (
    <>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pH12,
          globalStyles.pT16,
          globalStyles.pB12,
          showBorderBottom && globalStyles.borderBWith1,
          {
            marginTop: insets.top,
            backgroundColor: colors['lightTheme'].white,
            borderBottomColor: colors['lightTheme'].background,
          },
          containerStyles,
        ]}
        onLayout={onLayoutChange}
      >
        <StatusBar
          translucent
          backgroundColor={colors['lightTheme'].white}
          barStyle={'dark-content'}
        />
        {/* left section */}
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
          {onOpenMenuDrawer && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => onOpenMenuDrawer?.()}
              hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
            >
              <SVGS.MenuDrawerIcon />
            </TouchableOpacity>
          )}
          {onGoBack && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onGoBack}
              hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
            >
              <SVGS.BackIcon />
            </TouchableOpacity>
          )}
          {onCrossPress && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onCrossPress}
              hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
            >
              <SVGS.CrossBlack />
            </TouchableOpacity>
          )}

          <View style={[headerTextStyle]}>
            <TouchableEvent
              activeOpacity={0.7}
              style={[extraHeaderTextStyle]}
              onPress={() => onHeaderTextPress?.()}
              disabled={isHeaderDisable}
              hitSlop={globalStyles.hitSlopStyle}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  {
                    color: colors['lightTheme'].textPrimary,
                    maxWidth: headerTextWidth
                      ? headerTextWidth
                      : ACTUAL_WIDTH * 0.5,
                  },
                ]}
              >
                {truncateText
                  ? titleTruncate(getFormattedName(String(headerText)), 18)
                  : headerText}
              </Text>
              {extraHeaderTextAction && extraHeaderTextAction}
            </TouchableEvent>
            {getSubHeaderText()}
          </View>
        </View>
        {/* right section */}
        {showActions && (
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}>
            {onshowCallClick && (
              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  globalStyles.p8,
                  globalStyles.borderWidth1,
                  globalStyles.borderRd100,
                  {
                    borderColor: colors['lightTheme'].grey50Opacity,
                  },
                ]}
                onPress={() => onshowCallClick?.()}
              >
                <SVGS.PhoneBlack />
              </TouchableOpacity>
            )}
            {onEditClick && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onEditClick?.()}
              >
                <Icon
                  name="pencil"
                  type="octicon"
                  size={22}
                  color={colors['lightTheme'].black}
                />
              </TouchableOpacity>
            )}
            {onCheckIconClick && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onCheckIconClick?.()}
              >
                <Icon
                  name="check"
                  type="feather"
                  size={26}
                  color={colors['lightTheme'].black}
                />
              </TouchableOpacity>
            )}
            {onClikInfoIcon && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  onClikInfoIcon();
                }}
              >
                <SVGS.InfoIcon />
              </TouchableOpacity>
            )}
            {extraAction && extraAction}
            {onWhatsAppClick && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onWhatsAppClick?.()}
              >
                <SVGS.WhatsAppIcon />
              </TouchableOpacity>
            )}
            {onSearchClick && (
              <TouchableEvent
                activeOpacity={0.7}
                eventType={TrackEventType.SEARCH}
                onPress={() => onSearchClick?.()}
              >
                <SVGS.SearchIconBold />
              </TouchableEvent>
            )}
            {onImageSearchClick && (
              <TouchableOpacity
                activeOpacity={0.7}
                hitSlop={{ left: 10, right: 10, top: 10, bottom: 10 }}
                onPress={() => onImageSearchClick?.()}
              >
                <SVGS.PlusImage />
              </TouchableOpacity>
            )}
            {onAddIconClick && (
              <TouchableOpacity
                activeOpacity={0.7}
                style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}
                onPress={() => onAddIconClick?.()}
              >
                <SVGS.PlusIconBlack />
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    {
                      color: colors['lightTheme'].primaryTextBlack,
                    },
                  ]}
                >
                  {Strings.ADD}
                </Text>
              </TouchableOpacity>
            )}
            {onFilterClick && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onFilterClick?.()}
              >
                {hasAppliedFilter && (
                  <Icon
                    name="dot-single"
                    type="entypo"
                    color={colors['lightTheme'].red}
                    size={40}
                    style={[
                      globalStyles.posAbsolute,
                      { bottom: 6, right: -5, zIndex: 999 },
                    ]}
                  />
                )}
                <SVGS.FilterIconBold />
              </TouchableOpacity>
            )}
            {onCalendarClick && (
              <TouchableEvent
                activeOpacity={0.7}
                onPress={() => onCalendarClick?.()}
                eventType={TrackEventType.CLICK_CALENDAR}
              >
                <Icon
                  name="calendar"
                  type="antdesign"
                  size={22}
                  color={colors['lightTheme'].black}
                />
              </TouchableEvent>
            )}
            {onReorderClick && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onReorderClick?.()}
              >
                <SVGS.Reorder />
              </TouchableOpacity>
            )}
            {onMenuOptionClick && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onMenuOptionClick?.()}
              >
                <SVGS.MenuList />
              </TouchableOpacity>
            )}
            {onCartClick && (
              <CartCountButton onCartPress={() => onCartClick?.()} />
            )}
            {onDownloadClick && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onDownloadClick?.()}
              >
                <Icon
                  name="download"
                  type="feather"
                  size={24}
                  color={colors['lightTheme'].black}
                />
              </TouchableOpacity>
            )}
            {onMarkAsReadClick && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onMarkAsReadClick?.()}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.MARK_READ}
                </Text>
              </TouchableOpacity>
            )}
            {onShowLoader && (
              <ActivityIndicator
                size={'small'}
                color={colors['lightTheme'].black}
              />
            )}
            {onPlusIconPress && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onPlusIconPress?.()}
              >
                <SVGS.PlusIconBlack />
              </TouchableOpacity>
            )}
            {onNavigateToFeeds && (
              <NofiticationBell onPress={() => onNavigateToFeeds?.()} />
            )}
          </View>
        )}
      </View>
      <Toast />
    </>
  );
};
