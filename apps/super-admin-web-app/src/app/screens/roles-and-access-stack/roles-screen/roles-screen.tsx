import React from 'react';
import {
  LinearGradientCard,
  ListingPageBaseLayout,
  ThemeContext,
} from '@zonofi/shared';
import { useContext } from 'react';
import { View } from 'react-native';
import { CustomHeader } from '@zonofi/seller-design-system';

export const RolesScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;

  return (
    <ListingPageBaseLayout colors={Object.values(theme.linearGradient)}>
      <View style={{ paddingVertical: 10 }}>
        <CustomHeader
          left={['heading']}
          right={[]}
          heading={{ text: 'Roles & Access' }}
        />
      </View>
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          borderRadius: 4,
          zIndex: -1,
        }}
      >
        {' test'}
      </LinearGradientCard>
    </ListingPageBaseLayout>
  );
};
