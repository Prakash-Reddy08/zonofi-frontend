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
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            height: '100%',
            width: '100%',
          }}
        >
          <div
            style={{
              flex: 0.3,
              borderRight: `1px solid ${theme.communication.userChatBubbleBg}`,
            }}
          >
            <RolesLeftContent />
          </div>
          <div style={{ flex: 0.7 }}>
            <RolesRightContent />
          </div>
        </div>
        {/* <ListingPageBodyBaseLayout>test</ListingPageBodyBaseLayout> */}
      </ListingPageBaseLayout>
    </>
  );
};
