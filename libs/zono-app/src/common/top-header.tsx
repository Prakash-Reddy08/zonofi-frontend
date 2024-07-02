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
import { ACTUAL_WIDTH, Strings } from '../constants';
import { titleTruncate } from '../helpers';
import { colors, globalStyles } from '../styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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
  onMarkAsReadClick?: (() => void) | false;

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
  showBorderBottom?: boolean;
  headerTextWidth?: number;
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
  onCheckIconClick,
  onshowCallClick,
  onMarkAsReadClick,

  showFilter = false,
  showSearch = false,
  showMenuOptions = false,
  showReorder = false,
  showCalender = false,
  showEditIcon = false,
  showCheckIcon = false,
  showCallIcon = false,

  containerStyles,
  blurryBackground = true,
  showInfoIcon = false,
  showAddIcon = false,
  showBorderBottom = false,
  headerTextWidth,
}) => {
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const showAppliedFilter = useAppSelector(getFiltersActive);
  const insets = useSafeAreaInsets();
  const getSubHeaderText = () => {
    if (!subHeaderText) return;
    return typeof subHeaderText === 'string' ? (
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          {
            color: colors['lightTheme'].grey,
            letterSpacing: -0.12,
            maxWidth: ACTUAL_WIDTH * 0.5,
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
        globalStyles.pT16,
        globalStyles.pB20,
        showBorderBottom && globalStyles.borderBWith1,
        {
          marginTop: insets.top,
          backgroundColor: colors['lightTheme'].white,
          borderBottomColor: colors['lightTheme'].background,
        },
        containerStyles,
      ]}
    >
      <StatusBar
        translucent
        backgroundColor={colors['lightTheme'].white}
        barStyle={'dark-content'}
      />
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
                maxWidth: headerTextWidth
                  ? headerTextWidth
                  : ACTUAL_WIDTH * 0.5,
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
                borderColor: colors['lightTheme'].grey50Opacity,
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
        {onMarkAsReadClick && (
          <TouchableOpacity
            onPress={() => onMarkAsReadClick && onMarkAsReadClick?.()}
          >
            <Text
              style={[
                globalStyles.poppinSemiBold14,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {Strings.MARK_READ}
            </Text>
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
