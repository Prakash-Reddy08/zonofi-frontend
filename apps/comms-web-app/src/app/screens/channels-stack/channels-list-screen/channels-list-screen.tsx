import {
  ListingPageBaseLayout,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import React from 'react';
import { ChannelsListLeftContainer } from '../channels-list-left-container/channels-list-left-container';
import { Conversation } from '../../conversation/conversation';

export const ChannelsListScreen: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <ListingPageBaseLayout
      colors={Object.values([
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ])}
    >
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRow,
          height: '100%',
          width: '100%',
        }}
      >
        <div
          style={{
            ...globalStyles.flex22Percent,
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcCenter,
            borderRight: `1px solid ${theme.communication.userChatBubbleBg}`,
          }}
        >
          <ChannelsListLeftContainer />
        </div>
        <div
          style={{
            ...globalStyles.flex78Percent,
            ...globalStyles.displayFlex,
            ...globalStyles.alignSelfStretch,
          }}
        >
          <div
            style={{
              ...globalStyles.alignSelfStretch,
              ...globalStyles.flex1,
              ...globalStyles.pL16,
              ...globalStyles.pR16,
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
            }}
          >
            <Conversation />
          </div>
        </div>
      </div>
    </ListingPageBaseLayout>
  );
};
