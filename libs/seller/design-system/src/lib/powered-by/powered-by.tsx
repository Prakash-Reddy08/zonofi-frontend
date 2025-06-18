import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Text, View } from 'react-native';
import React from 'react';

export const PoweredBy = () => {
  const { theme } = React.useContext(ThemeContext);

  return (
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
