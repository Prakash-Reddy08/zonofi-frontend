import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../styles';
import { Text, View } from 'react-native';
import { Strings } from '../constants';
import { GradientButton } from '../common';
import { SVGS } from '../assets';
import { getLatestOrder, useAppSelector } from '@zonofi/seller-rtk-store';

interface PlaceOrderBannerProps {
  navigateToProducts: () => void;
}

export const PlaceOrderBanner: React.FC<PlaceOrderBannerProps> = ({
  navigateToProducts,
}) => {
  const latestOrder = useAppSelector(getLatestOrder);

  return (
    !latestOrder && (
      <LinearGradient
        colors={Object.values(colors['lightTheme'].pinkPeachGradient)}
        style={[
          globalStyles.pH20,
          globalStyles.pV20,
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.borderRd10,
          globalStyles.mT12,
          globalStyles.mB4,
          globalStyles.mH10,
        ]}
      >
        <View style={[globalStyles.flexColJcSpaceBetn]}>
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.PLACE_FIRST_ODR}
          </Text>
          <GradientButton
            text={Strings.BROWSE_PRODUCTS}
            onPress={navigateToProducts}
            containerStyle={[
              globalStyles.borderRd4,
              globalStyles.pV6,
              globalStyles.pH12,
              globalStyles.mT16,
              globalStyles.alignSelfFlexStart,
            ]}
            textStyle={[
              globalStyles.poppinMedium10,
              { color: colors['lightTheme'].textTertiary },
            ]}
          />
        </View>
        <View style={[globalStyles.mH60]}>
          <SVGS.HomeBanner />
        </View>
      </LinearGradient>
    )
  );
};
