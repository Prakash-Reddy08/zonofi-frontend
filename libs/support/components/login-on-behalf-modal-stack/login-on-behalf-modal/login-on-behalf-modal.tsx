import { Modal } from '@zonofi/shared';
import React, { Dispatch, SetStateAction, useState } from 'react';
import { LoginOnBehalfContent } from '../login-on-behalf-modal-content/login-on-behalf-modal-content';

type Props = {
  modalOpen: boolean;
  setModalOpen: Dispatch<SetStateAction<boolean>>;
  onConfirm: () => void;
};

export const LoginOnBehalfModal = ({
  modalOpen,
  setModalOpen,
  onConfirm,
}: Props) => {
  return (
    <Modal
      open={modalOpen}
      modalContent={<LoginOnBehalfContent onConfirm={() => onConfirm()} />}
      onClickClose={() => {
        setModalOpen(false);
      }}
    ></Modal>
  );
};
