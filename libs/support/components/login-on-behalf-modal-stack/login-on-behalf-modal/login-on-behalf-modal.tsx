import { Modal } from '@zonofi/shared';
import React, { Dispatch, SetStateAction, useState } from 'react';
import { LoginOnBehalfContent } from '../login-on-behalf-modal-content/login-on-behalf-modal-content';

type Props = {
  modalOpen: boolean;
  setModalOpen: Dispatch<SetStateAction<boolean>>;
};

export const LoginOnBehalfModal = ({ modalOpen, setModalOpen }: Props) => {
  return (
    <Modal
      open={modalOpen}
      modalContent={<LoginOnBehalfContent />}
      onClickClose={() => {
        setModalOpen(false);
      }}
    ></Modal>
  );
};
