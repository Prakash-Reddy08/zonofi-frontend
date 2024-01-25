import React from 'react';
import {
  ListingPageBaseLayout,
  globalStyles,
  ThemeContext,
} from '@zonofi/shared';
import { Conversation } from '../../conversation/conversation';
import { ThreadsListLeftContainer } from '../threads-list-left-container';

export const ThreadsListScreen: React.FC = () => {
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
            ...globalStyles.flexRow,
            ...globalStyles.flex1,
            ...globalStyles.mB8,
            ...globalStyles.height100,
            minHeight: '86.5vh',
            overflow: 'auto',
            maxWidth: '110vw',
          }}
        >
          <div
            style={{
              width: 260,
              ...globalStyles.height100,
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
              ...globalStyles.flexColJcSpaceBetn,
              borderRight: `1px solid ${theme.communication.userChatBubbleBg}`,
              minHeight: '86.5vh',
            }}
          >
            <ThreadsListLeftContainer />
          </div>
          <div
            style={{
              width: '88%',
              overflow: 'hidden',
              ...globalStyles.displayFlex,
              ...globalStyles.alignSelfStretch,
              ...globalStyles.flex1,
              ...globalStyles.flexColumn,
            }}
          >
            <Conversation
              openDetailsDrawer={() => {}}
              addCustomerModal={() => {}}
            />
          </div>
        </div>
      </div>
    </ListingPageBaseLayout>
  );
};
