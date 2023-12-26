import {
  ListingPageBaseLayout,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import React, { useState } from 'react';
import { ChannelsListLeftContainer } from '../index';
import { Conversation } from '../../conversation/conversation';
import { AddChannelMembers, WarningModal } from '@zonofi/comms-channels-stack';

export const ChannelsListScreen: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const [openModal, setOpenModal] = useState(false);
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
          }}
        >
          <div
            style={{
              width: '22%',
              ...globalStyles.height100,
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenterJcCenter,
              borderRight: `1px solid ${theme.communication.userChatBubbleBg}`,
            }}
          >
            <ChannelsListLeftContainer />
          </div>
          <div
            style={{
              width: '88%',
              ...globalStyles.displayFlex,
              ...globalStyles.alignSelfStretch,
              ...globalStyles.flex1,
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
            }}
          >
            <Conversation addCustomerModal={() => setOpenModal(true)} />
          </div>
        </div>
      </div>
      <AddChannelMembers open={openModal} onClose={() => setOpenModal(false)} />
      <WarningModal
        open={false}
        onClose={() => {}}
        heading={'Skip adding people?'}
        content={
          'You can always add members later by clicking the info button at the top of this channel.'
        }
        cancelButton={{ text: 'Go Back', onPress: () => {} }}
        primaryButton={{ text: 'Close', onPress: () => {} }}
      />
    </ListingPageBaseLayout>
  );
};
