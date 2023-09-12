import { Modal } from '@zonofi/shared';
import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { InviteDetails } from './InviteDetails';
import { InviteSuccess } from './InviteSuccess';
import { InviteVerifyContact } from './InviteVerifyContact';
import { PrincipalInvite } from '@zonofi/seller-rtk-store';

interface AcceptInviteModalProps {
  setModalActive: (value: boolean) => void;
  selectedInvite: PrincipalInvite;
}

export const AcceptInviteModal: React.FC<AcceptInviteModalProps> = ({
  setModalActive,
  selectedInvite,
}) => {
  const [connected, setConnected] = useState(false);
  const [verifyContact, setVerifyContact] = useState(false);
  const mobileNumber = selectedInvite?.phone;
  console.log('selectedInvite: ', selectedInvite);

  return (
    <Modal
      open={true}
      onClickClose={() => setModalActive(false)}
      modalContent={
        connected ? (
          <InviteSuccess />
        ) : verifyContact ? (
          <InviteVerifyContact
            setConnected={setConnected}
            mobileNumber={mobileNumber}
          />
        ) : (
          <InviteDetails
            selectedInvite={selectedInvite}
            setConnected={setConnected}
            setVerifyContact={setVerifyContact}
            mobileNumber={mobileNumber}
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
