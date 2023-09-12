import { Modal } from '@zonofi/shared';
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { InviteDetails } from './InviteDetails';
import { InviteSuccess } from './InviteSuccess';
import { InviteVerifyContact } from './InviteVerifyContact';

interface AcceptInviteModalProps {
  setModalActive: (value: boolean) => void;
}

export const AcceptInviteModal: React.FC<AcceptInviteModalProps> = ({
  setModalActive,
}) => {
  const [connected, setConnected] = useState(false);
  const [verifyContact, setVerifyContact] = useState(false);
  return (
    <Modal
      open={true}
      onClickClose={() => setModalActive(false)}
      modalContent={
        connected ? (
          <InviteSuccess />
        ) : verifyContact ? (
          <InviteVerifyContact setConnected={setConnected} />
        ) : (
          <InviteDetails
            setConnected={setConnected}
            setVerifyContact={setVerifyContact}
          />
        )
      }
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
