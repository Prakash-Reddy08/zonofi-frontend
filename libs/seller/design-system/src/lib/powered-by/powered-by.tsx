import {
  Environment,
  SHARED_SVGS,
  ThemeContext,
  getConfigValue,
} from '@zonofi/shared';
import { Z_SVGS } from '../assets';
import { Text, View } from 'react-native';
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
    <View>
      <Text
        style={[{ color: '#707D92', fontSize: 8 }, theme.fontConfig.regular]}
      >
        Powered By
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <img src={Z_SVGS.ZonoLogo} style={{ width: 14 }} alt="powered-by" />
        <Text
          style={[
            { color: '#000000', fontSize: 14, letterSpacing: 1 },
            theme.fontConfig.bold,
          ]}
        >
          {' '}
          Zono
        </Text>
      </View>
    </View>
  );
};
