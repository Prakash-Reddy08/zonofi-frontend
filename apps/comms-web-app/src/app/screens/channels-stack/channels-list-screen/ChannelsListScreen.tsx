import { CustomHeader } from '@zonofi/seller-design-system';
import { ListingPageBaseLayout, ThemeContext } from '@zonofi/shared';
import * as React from 'react';

interface ChannelsListScreenProps {}

export const ChannelsListScreen = (props: ChannelsListScreenProps) => {
  const { theme } = React.useContext(ThemeContext);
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
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
            }}
          >
            Left
          </div>
          <div
            style={{
              flex: 0.7,
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
            }}
          >
            Right
          </div>
        </div>
      </ListingPageBaseLayout>
    </>
  );
};
