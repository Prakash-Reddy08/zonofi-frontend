import React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { TypeOptions } from 'react-toastify';
import { triggerToast } from '@zonofi/seller-design-system';

export const triggerToastMessage = ({
  message,
  type,
}: {
  message: string;
  type: TypeOptions;
}) => {
  triggerToast({
    title: message,
    options: {
      type,
      autoClose: 3000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      position: 'top-center',
      theme: 'light',
      closeButton: false,
      className: 'primary-font-regular seller-font-size-regular',
      style: {
        width: 'fit-content',
        minWidth: 'unset',
        maxWidth: '100%',
        height: 'fit-content',
        minHeight: 'unset',
        maxHeight: '100%',
        fontWeight: 'bold',
        color: '#000000',
      },
      icon(props) {
        return props.type === 'success' ? (
          <SHARED_SVGS.VerificationSuccess />
        ) : (
          <SHARED_SVGS.ErrorIconRed />
        );
      },
    },
    showDefault: true,
  });
};
