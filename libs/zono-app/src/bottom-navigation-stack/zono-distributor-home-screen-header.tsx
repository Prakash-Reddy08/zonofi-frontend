import React from 'react';
import {
  StyleProp,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { SVGS } from './../assets';
import { NofiticationBell } from './notification-bell';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { globalStyles, fonts, colors } from '../styles';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import { CartCountButton } from '../cart-stack';
import Icon from 'react-native-easy-icon';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';

interface Props {
  navigateToFeeds?: (() => void) | false;
  headerText?: string;
  subHeaderText?: string | React.JSX.Element;
  goBack?: (() => void) | false;
  onOpenMenuDrawer?: (() => void) | false;
  onWhatsAppClick?: (() => void) | false;
  onCartHandler?: (() => void) | false;
  dateRangeFilter?: (() => void) | false;
  showSearch?: boolean;
  showFilter?: boolean;
  containerStyles?: StyleProp<ViewStyle>;
  tabBarConfig?: {
    height?: number;
    safeMargins?: number;
    tabsTextColor?: string;
    tabSliderBackgroundColor?: string;
    tabSliderTextColor?: string;
    tabViewBackgroundColor?: string;
    tabViewTextColor?: string;
    tabContainerStyle?: StyleProp<ViewStyle>;
    tabItemInternalPadding?: number;
    internalItemPaddingHorizontal?: number;
    belowTabBarComponent?: () => React.ReactNode;
    aboveTabBarComponent?: () => React.ReactNode;
    appliedFilterComponent?: () => React.ReactNode;
    handlePresentModalPress?: () => void;
    handlePresentSearchModalPress?: () => void;
    handleDateRangePress?: () => void;
    showBack?: boolean;
    textStyle?: StyleProp<TextStyle>;
    showDownloadModal?: (() => void) | false;
  };
}

export const ZonoDistributorHomeScreenHeader: React.FC<Props> = ({
  navigateToFeeds,
  headerText = 'Ankit Kumar',
  subHeaderText = 'Agri Tech Pvt Ltd.',
  goBack,
  onOpenMenuDrawer = false,
  onWhatsAppClick = false,
  onCartHandler,
  containerStyles,
  tabBarConfig,
  showFilter = false,
  showSearch = false,
  dateRangeFilter = false,
}) => {
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

  const getSubHeaderText = () =>
    typeof headerText === 'string' ? (
      <Text
        style={[
          {
            ...fonts.ttHovesRegular,
            fontSize: 12,
            color: colors['lightTheme'].grey,
            letterSpacing: -0.12,
          },
          containerStyles,
        ]}
      >
        {subHeaderText}
      </Text>
    ) : (
      subHeaderText
    );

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
        {goBack && (
          <TouchableOpacity onPress={() => goBack?.()}>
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
          {subHeaderText && getSubHeaderText()}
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
          <TouchableOpacity
            onPress={tabBarConfig?.handlePresentSearchModalPress}
          >
            <Icon
              type="evilicon"
              name="search"
              size={30}
              color={'black'}
              style={[globalStyles.pB2]}
            />
          </TouchableOpacity>
        )}
        {tabBarConfig?.handleDateRangePress && (
          <TouchableOpacity onPress={tabBarConfig?.handleDateRangePress}>
            <Icon
              name="calendar"
              type="antdesign"
              size={25}
              color={colors['lightTheme'].black}
            />
          </TouchableOpacity>
        )}
        {showFilter && (
          <TouchableOpacity onPress={tabBarConfig?.handlePresentModalPress}>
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
        {onCartHandler && <CartCountButton onCartPress={onCartHandler} />}
        {tabBarConfig?.showDownloadModal && (
          <TouchableOpacity onPress={tabBarConfig?.showDownloadModal}>
            <Icon
              name="download"
              type="feather"
              size={28}
              color={colors['lightTheme'].black}
            />
          </TouchableOpacity>
        )}
        {navigateToFeeds && (
          <NofiticationBell
            onPress={() => navigateToFeeds?.()}
            selectedPrincipalAccount={selectedPrincipalAccount}
          />
        )}
      </View>
    </View>
  );
};
