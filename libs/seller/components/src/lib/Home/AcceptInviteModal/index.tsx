import { Modal } from '@zonofi/shared';
import React from 'react';
import { Text, View } from 'react-native';
import { InviteDetails } from './InviteDetails';

interface AcceptInviteModalProps {}

export const AcceptInviteModal: React.FC<AcceptInviteModalProps> = ({}) => {
  return (
    <Modal
      open={true}
      onClickClose={() => {}}
      modalContent={<InviteDetails />}
      customModalStyle={{
        width: '30%',
        padding: 60,
      }}
      customModalCloseButtonStyle={{
        color: '#9295A5',
      }}
    />
  );
};
