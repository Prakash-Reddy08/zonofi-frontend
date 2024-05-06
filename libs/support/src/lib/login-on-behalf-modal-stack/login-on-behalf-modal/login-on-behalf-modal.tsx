import { WorkspaceRoleEntry } from '@zonofi/seller-rtk-store';
import { Modal } from '@zonofi/shared';
import React, { Dispatch, SetStateAction, useState } from 'react';
import { LoginOnBehalfContent } from '../login-on-behalf-modal-content/login-on-behalf-modal-content';

interface Props {
  modalOpen: boolean;
  setModalOpen: Dispatch<SetStateAction<boolean>>;
  onConfirm: () => void;
  selectedUserData: WorkspaceRoleEntry;
}

export const LoginOnBehalfModal: React.FC<any> = ({
  modalOpen,
  setModalOpen,
  onConfirm,
  selectedUserData,
}: Props) => {
  return (
    <Modal
      open={modalOpen}
      modalContent={
        <LoginOnBehalfContent
          selectedUserData={selectedUserData}
          onConfirm={() => onConfirm()}
        />
      }
      onClickClose={() => {
        setModalOpen(false);
      }}
    ></Modal>
  );
};
