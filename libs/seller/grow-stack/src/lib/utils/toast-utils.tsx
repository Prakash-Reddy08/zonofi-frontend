import { triggerToast } from '@zonofi/seller-design-system';
import { TypeOptions } from 'react-toastify';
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
      theme: 'dark',
      closeButton: false,
      className: 'primary-font-regular seller-font-size-regular',
      style: {
        width: 'fit-content',
        minWidth: 'unset',
        maxWidth: '100%',
        height: 'fit-content',
        minHeight: 'unset',
        maxHeight: '100%',
      },
    },
    showDefault: true,
  });
};
