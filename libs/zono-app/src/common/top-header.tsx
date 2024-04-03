import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import {
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import UltimateConfig from 'react-native-ultimate-config';
import { SVGS } from '../assets';
import { NofiticationBell } from '../bottom-navigation-stack/notification-bell';
import { CartCountButton } from '../cart-stack';
import { ACTUAL_WIDTH } from '../constants';
import { colors, fonts, globalStyles } from '../styles';
import { AppName } from '../types';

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

  // Display options
  showSearch?: boolean;
  showFilter?: boolean;

  // Additional styles
  containerStyles?: StyleProp<ViewStyle>;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onNavigateToFeeds,
  onGoBack,
  headerText,
  subHeaderText,

  onOpenMenuDrawer,
  onWhatsAppClick,
  onCartClick,
  onFilterClick,
  onSearchClick,
  onCalendarClick,
  onDownloadClick,

  showFilter = false,
  showSearch = false,

  containerStyles,
}) => {
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

  const getSubHeaderText = () => {
    if (!subHeaderText) return;
    return typeof subHeaderText === 'string' ? (
      <Text
        style={[
          {
            ...fonts.ttHovesRegular,
            fontSize: 12,
            color: colors['lightTheme'].grey,
            letterSpacing: -0.12,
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
        {
          backgroundColor: colors['lightTheme'].white,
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
          <TouchableOpacity onPress={() => onGoBack?.()}>
            <SVGS.BackIcon />
          </TouchableOpacity>
        )}
        <View>
          <Text
            style={[
              {
                ...fonts.ttHovesDemiBold,
                fontSize: 20,
                color: colors['lightTheme'].textPrimary,
                maxWidth: ACTUAL_WIDTH * 0.7,
              },
            ]}
          >
            {headerText}
          </Text>
          {getSubHeaderText()}
        </View>
      </View>
      {/* right section */}
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}>
        {onWhatsAppClick && (
          <TouchableOpacity onPress={() => onWhatsAppClick?.()}>
            <SVGS.WhatsAppIcon />
          </TouchableOpacity>
        )}
        {showSearch && (
          <TouchableOpacity onPress={() => onSearchClick && onSearchClick?.()}>
            <Icon
              type="evilicon"
              name="search"
              size={30}
              color={'black'}
              style={[globalStyles.pB2]}
            />
          </TouchableOpacity>
        )}
        {onCalendarClick && (
          <TouchableOpacity onPress={onCalendarClick}>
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
            <Icon
              name="sliders"
              type="font-awesome"
              size={25}
              color={
                UltimateConfig.APP === AppName.PHARMCONNECT
                  ? colors['lightTheme'].secondary
                  : colors['lightTheme'].black
              }
              style={[globalStyles.pB2]}
            />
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
