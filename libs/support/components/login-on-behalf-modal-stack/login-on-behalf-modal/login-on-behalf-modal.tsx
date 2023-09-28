import { Modal } from '@zonofi/shared';
import React from 'react';
import { LoginOnBehalfContent } from '../login-on-behalf-modal-content/login-on-behalf-modal-content';

type Props = {};

export const LoginOnBehalfModal = (props: Props) => {
  return (
    <Modal
      open={true}
      modalContent={<LoginOnBehalfContent />}
      onClickClose={() => {}}
    ></Modal>
  );
};
