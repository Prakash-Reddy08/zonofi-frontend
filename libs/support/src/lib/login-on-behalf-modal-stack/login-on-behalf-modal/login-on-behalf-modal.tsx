import { WorkspaceRoleEntry } from '@zonofi/seller-rtk-store';
import { Modal } from '@zonofi/shared';
import React from 'react';
import { LoginOnBehalfContent } from '../login-on-behalf-modal-content/login-on-behalf-modal-content';

interface Props {
  modalOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  selectedUserData: WorkspaceRoleEntry;
}

export const LoginOnBehalfModal: React.FC<any> = ({
  modalOpen,
  onClose,
  onConfirm,
  selectedUserData,
}: Props) => {
  return (
    <Modal
      open={modalOpen || false}
      modalContent={
        <LoginOnBehalfContent
          selectedUserData={selectedUserData}
          onConfirm={onConfirm}
        />
      }
      onClickClose={onClose}
    />
  );
};
