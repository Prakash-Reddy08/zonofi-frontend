import { Environment, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Image, Text, View } from 'react-native';
import React from 'react';
import { getConfigValue } from '@zonofi/common';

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
        style={[
          { color: '#707D92', fontSize: 8, textAlign: 'center' },
          theme.fontConfig.regular,
        ]}
      >
        Powered By
      </Text>
      <img
        src={SHARED_SVGS.ZotokLogo}
        style={{ width: 55, height: 14 }}
        alt={'logo'}
      />
    </View>
  );
};
