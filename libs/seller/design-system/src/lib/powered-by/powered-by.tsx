import {
  Environment,
  SHARED_SVGS,
  ThemeContext,
  getConfigValue,
} from '@zonofi/shared';
import { Z_SVGS } from '../assets';
import { Image, Text, View } from 'react-native';
import React from 'react';

export const PoweredBy = () => {
  const { theme } = React.useContext(ThemeContext);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  if (isPharmConnect) {
    return (
      <img
        src={SHARED_SVGS.brandLogoWhite}
        style={{ width: 55 }}
        alt="powered-by"
      />
    );
  }

  return (
    // @ts-ignore
    <View style={{ gap: 2 }}>
      <Text
        style={[{ color: '#707D92', fontSize: 8 }, theme.fontConfig.regular]}
      >
        Powered By
      </Text>

      <Image
        source={{ uri: SHARED_SVGS.PoweredByZonoNavLogo }}
        style={{ width: 55, height: 14 }}
      />
    </View>
  );
};
