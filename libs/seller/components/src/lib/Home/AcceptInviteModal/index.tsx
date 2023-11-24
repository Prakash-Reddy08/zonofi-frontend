import React, { useState } from 'react';
import { ALL_ROUTES, Modal } from '@zonofi/shared';
import { InviteDetails } from './InviteDetails';
import { InviteSuccess } from './InviteSuccess';
import { InviteVerifyContact } from './InviteVerifyContact';
import { PrincipalInvite } from '@zonofi/seller-rtk-store';
import { redirect, useNavigate } from 'react-router-dom';

interface AcceptInviteModalProps {
  showAcceptInviteModal: boolean;
  onClose: () => void;
  selectedInvite: PrincipalInvite;
  fetchPrincipalInvites: any;
}

export const AcceptInviteModal: React.FC<AcceptInviteModalProps> = ({
  showAcceptInviteModal,
  onClose,
  selectedInvite,
  fetchPrincipalInvites,
}) => {
  const [connected, setConnected] = useState(false);
  const [verifyContact, setVerifyContact] = useState(false);

  return (
    <Modal
      open={showAcceptInviteModal}
      onClickClose={
        connected
          ? () => {
              fetchPrincipalInvites();
              onClose();
            }
          : () => onClose()
      }
      modalContent={
        connected ? (
          <InviteSuccess selectedInvite={selectedInvite} />
        ) : verifyContact ? (
          <InviteVerifyContact
            setConnected={setConnected}
            selectedInvite={selectedInvite}
          />
        ) : (
          <InviteDetails
            selectedInvite={selectedInvite}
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
