import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from './../assets';
import { NofiticationBell } from './notification-bell';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { globalStyles, fonts, colors } from '../styles';
import { ACTUAL_WIDTH } from '../constants';
import { CartCountButton } from '../cart-stack';

interface Props {
  navigateToFeeds?: () => void;
  headerText?: string;
  subHeaderText?: string | React.JSX.Element;
  goBack?: () => void;
  onOpenMenuDrawer?: () => void;
  onWhatsAppClick?: () => void;
  onCartHandler?: () => void;
}

export const ZonoDistributorHomeScreenHeader: React.FC<Props> = ({
  navigateToFeeds,
  headerText = 'Ankit Kumar',
  subHeaderText = 'Agri Tech Pvt Ltd.',
  goBack,
  onOpenMenuDrawer,
  onWhatsAppClick,
  onCartHandler,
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
          {getSubHeaderText()}
        </View>
      </View>
      {/* right section */}
      <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
        {onWhatsAppClick && (
          <TouchableOpacity onPress={() => onWhatsAppClick?.()}>
            <SVGS.WhatsAppIcon />
          </TouchableOpacity>
        )}
        {onCartHandler && <CartCountButton onCartPress={onCartHandler} />}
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
