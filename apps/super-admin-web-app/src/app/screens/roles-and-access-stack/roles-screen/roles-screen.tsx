import React from 'react';
import {
  ListingPageBaseLayout,
  ListingPageBodyBaseLayout,
  ThemeContext,
} from '@zonofi/shared';
import { useContext } from 'react';
import { View } from 'react-native';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  RolesLeftContent,
  RolesRightContent,
} from '@zonofi/super-admin-components';

export const RolesScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;

  return (
    <>
      <CustomHeader left={[]} right={[]} heading={{ text: 'Roles & Access' }} />
      <ListingPageBaseLayout
        colors={Object.values([
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ])}
      >
        <span style={{ display: 'flex', flexDirection: 'row' }}>
          <span style={{ flex: 0.3 }}>
            <RolesLeftContent />
          </span>
          <span style={{ flex: 0.7 }}>
            <RolesRightContent />
          </span>
        </span>
        {/* <ListingPageBodyBaseLayout>test</ListingPageBodyBaseLayout> */}
      </ListingPageBaseLayout>
    </>
  );
};
