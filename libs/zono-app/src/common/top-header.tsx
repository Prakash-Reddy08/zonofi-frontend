import {
  dispatch,
  getFiltersActive,
  getSelectedPrincipalAccount,
  updateFiltersActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';
import React from 'react';
import {
  StatusBar,
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../assets';
import { NofiticationBell } from '../bottom-navigation-stack/notification-bell';
import { CartCountButton } from '../cart-stack';
import { ACTUAL_WIDTH } from '../constants';
import { titleTruncate } from '../helpers';
import { colors, globalStyles } from '../styles';

export interface TopHeaderProps {
  // Navigation
  onNavigateToFeeds?: (() => void) | false;
  onGoBack?: (() => void) | false;

  // Header content
  headerText?: string;
  subHeaderText?: string | React.JSX.Element;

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
  onClikInfoIcon?: () => void;
  onAddIconClick?: (() => void) | false;
  onshowCallClick?: (() => void) | false;

  // Display options
  showSearch?: boolean;
  showFilter?: boolean;
  showMenuOptions?: boolean;
  showReorder?: boolean;
  showCalender?: boolean;
  showEditIcon?: boolean;
  showCheckIcon?: boolean;
  showCallIcon?: boolean;

  // Additional styles
  containerStyles?: StyleProp<ViewStyle>;
  blurryBackground?: boolean;
  showInfoIcon?: boolean;
  showAddIcon?: boolean;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onNavigateToFeeds,
  onGoBack,
  headerText,
  subHeaderText,
  onOpenMenuDrawer,
  onWhatsAppClick,
  onEditClick,
  onCartClick,
  onFilterClick,
  onSearchClick,
  onCalendarClick,
  onDownloadClick,
  onMenuOptionClick,
  onReorderClick,
  onClikInfoIcon,
  onAddIconClick,
  onshowCallClick,

  showFilter = false,
  showSearch = false,
  showMenuOptions = false,
  showReorder = false,
  showCalender = false,
  showEditIcon = false,
  showCheckIcon = false,
  showCallIcon = false,
  
  onCheckIconClick,
  containerStyles,
  blurryBackground = true,
  showInfoIcon = false,
  showAddIcon = false,
}) => {
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const showAppliedFilter = useAppSelector(getFiltersActive);

  const getSubHeaderText = () => {
    if (!subHeaderText) return;
    return typeof subHeaderText === 'string' ? (
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          {
            color: colors['lightTheme'].grey,
            letterSpacing: -0.12,
            maxWidth: ACTUAL_WIDTH * 0.4,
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
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH16,
        globalStyles.pV20,
        blurryBackground && globalStyles.pT50,
        {
          backgroundColor: colors['lightTheme'].white,
        },
        containerStyles,
      ]}
    >
      <StatusBar
        translucent
        backgroundColor={'transparent'}
        barStyle={'dark-content'}
      />
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pH16,
          globalStyles.pV20,
          blurryBackground && globalStyles.pT50,
          {
            backgroundColor: colors['lightTheme'].transparent,
          },
          containerStyles,
        ]}
      >
        {/* left section */}
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
          {onOpenMenuDrawer && (
            <TouchableOpacity onPress={() => onOpenMenuDrawer?.()}>
              <SVGS.MenuDrawerIcon />
            </TouchableOpacity>
          )}
          {onGoBack && (
            <TouchableOpacity
              onPress={() => {
                dispatch(updateFiltersActive(false));
                onGoBack?.();
              }}
            >
              <SVGS.BackIcon />
            </TouchableOpacity>
          )}
          <View>
            <Text
              style={[
                globalStyles.ttHovesDemiBold20,
                {
                  color: colors['lightTheme'].textPrimary,
                  maxWidth: ACTUAL_WIDTH * 0.5,
                },
              ]}
            >
              {titleTruncate(startCase(camelCase(headerText)), 30)}
            </Text>
            {getSubHeaderText()}
          </View>
        </View>
        {/* right section */}
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}>
          {showCallIcon && (
            <TouchableOpacity
              style={[
                globalStyles.p8,
                globalStyles.borderWidth1,
                globalStyles.borderRd100,
                {
                  borderColor:colors['lightTheme'].grey50Opacity,
                },
              ]}
              onPress={() => onshowCallClick && onshowCallClick?.()}
            >
              <SVGS.PhoneBlack />
            </TouchableOpacity>
          )}
          {showEditIcon && (
            <TouchableOpacity onPress={() => onEditClick && onEditClick?.()}>
              <Icon
                name="pencil"
                type="octicon"
                size={22}
                color={colors['lightTheme'].black}
              />
            </TouchableOpacity>
          )}
          {showCheckIcon && (
            <TouchableOpacity
              onPress={() => onCheckIconClick && onCheckIconClick?.()}
            >
              <Icon
                name="check"
                type="feather"
                size={26}
                color={colors['lightTheme'].black}
              />
            </TouchableOpacity>
          )}
          {showInfoIcon && (
            <TouchableOpacity
              onPress={() => {
                onClikInfoIcon();
              }}
            >
              <SVGS.InfoIcon />
            </TouchableOpacity>
          )}
          {onWhatsAppClick && (
            <TouchableOpacity onPress={() => onWhatsAppClick?.()}>
              <SVGS.WhatsAppIcon />
            </TouchableOpacity>
          )}
          {showSearch && (
            <TouchableOpacity
              onPress={() => onSearchClick && onSearchClick?.()}
            >
              <SVGS.SearchIconBold />
            </TouchableOpacity>
          )}
          {showAddIcon && (
            <TouchableOpacity
              onPress={() => onAddIconClick && onAddIconClick?.()}
            >
              <SVGS.PlusIconBlack />
            </TouchableOpacity>
          )}
          {showCalender && (
            <TouchableOpacity
              onPress={() => onCalendarClick && onCalendarClick?.()}
            >
              <Icon
                name="calendar"
                type="antdesign"
                size={25}
                color={colors['lightTheme'].black}
              />
            </TouchableOpacity>
          )}
          {showFilter && (
            <TouchableOpacity
              onPress={() => onFilterClick && onFilterClick?.()}
            >
              {showAppliedFilter && <View style={globalStyles.filterActive} />}
              <SVGS.FilterIconBold />
            </TouchableOpacity>
          )}
          {showReorder && (
            <TouchableOpacity
              onPress={() => onReorderClick && onReorderClick?.()}
            >
              <SVGS.Reorder />
            </TouchableOpacity>
          )}
          {showMenuOptions && (
            <TouchableOpacity
              onPress={() => onMenuOptionClick && onMenuOptionClick?.()}
            >
              <SVGS.MenuList />
            </TouchableOpacity>
          )}
          {onCartClick && (
            <CartCountButton onCartPress={() => onCartClick?.()} />
          )}
          {onDownloadClick && (
            <TouchableOpacity onPress={onDownloadClick}>
              <Icon
                name="download"
                type="feather"
                size={28}
                color={colors['lightTheme'].black}
              />
            </TouchableOpacity>
          )}
          {onNavigateToFeeds && (
            <NofiticationBell
              onPress={() => onNavigateToFeeds?.()}
              selectedPrincipalAccount={selectedPrincipalAccount}
            />
          )}
        </View>
      </View>
      {/* right section */}
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}>
        {showEditIcon && (
          <TouchableOpacity onPress={() => onEditClick && onEditClick?.()}>
            <Icon
              name="pencil"
              type="octicon"
              size={22}
              color={colors['lightTheme'].black}
            />
          </TouchableOpacity>
        )}
        {showCheckIcon && (
          <TouchableOpacity
            onPress={() => onCheckIconClick && onCheckIconClick?.()}
          >
            <Icon
              name="check"
              type="feather"
              size={26}
              color={colors['lightTheme'].black}
            />
          </TouchableOpacity>
        )}
        {showInfoIcon && (
          <TouchableOpacity
            onPress={() => {
              onClikInfoIcon();
            }}
          >
            <SVGS.InfoIcon />
          </TouchableOpacity>
        )}
        {onWhatsAppClick && (
          <TouchableOpacity onPress={() => onWhatsAppClick?.()}>
            <SVGS.WhatsAppIcon />
          </TouchableOpacity>
        )}
        {showSearch && (
          <TouchableOpacity onPress={() => onSearchClick && onSearchClick?.()}>
            <SVGS.SearchIconBold />
          </TouchableOpacity>
        )}
        {showAddIcon && (
          <TouchableOpacity
            onPress={() => onAddIconClick && onAddIconClick?.()}
          >
            <SVGS.PlusIconBlack />
          </TouchableOpacity>
        )}
        {showCalender && (
          <TouchableOpacity
            onPress={() => onCalendarClick && onCalendarClick?.()}
          >
            <Icon
              name="calendar"
              type="antdesign"
              size={25}
              color={colors['lightTheme'].black}
            />
          </TouchableOpacity>
        )}
        {showFilter && (
          <TouchableOpacity onPress={() => onFilterClick && onFilterClick?.()}>
            {showAppliedFilter && <View style={globalStyles.filterActive} />}
            <SVGS.FilterIconBold />
          </TouchableOpacity>
        )}
        {showReorder && (
          <TouchableOpacity
            onPress={() => onReorderClick && onReorderClick?.()}
          >
            <SVGS.Reorder />
          </TouchableOpacity>
        )}
        {showMenuOptions && (
          <TouchableOpacity
            onPress={() => onMenuOptionClick && onMenuOptionClick?.()}
          >
            <SVGS.MenuList />
          </TouchableOpacity>
        )}
        {onCartClick && <CartCountButton onCartPress={() => onCartClick?.()} />}
        {onDownloadClick && (
          <TouchableOpacity onPress={onDownloadClick}>
            <Icon
              name="download"
              type="feather"
              size={28}
              color={colors['lightTheme'].black}
            />
          </TouchableOpacity>
        )}
        {onNavigateToFeeds && (
          <NofiticationBell
            onPress={() => onNavigateToFeeds?.()}
            selectedPrincipalAccount={selectedPrincipalAccount}
          />
        )}
      </View>
    </View>
  );
};
