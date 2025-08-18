import Dialog from '@mui/material/Dialog';
import Fade from '@mui/material/Fade';
import { TransitionProps } from '@mui/material/transitions';
import React from 'react';
import './welcome-modal.scss';
import { PNGS } from '../../assets';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';

const FadeTransition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement<any, any>;
  },
  ref: React.Ref<unknown>,
) {
  return <Fade ref={ref} {...props} timeout={500} />;
});

export const WelcomeModal: React.FC<{ open: boolean }> = ({ open }) => {
  const workspace = useAppSelector(getWorkspace);
  return (
    <Dialog
      open={open}
      TransitionComponent={FadeTransition}
      PaperProps={{
        sx: {
          borderRadius: '32px',
        },
      }}
    >
      <div className="welcome-modal">
        <img src={PNGS.WelcomeModalImage} alt="" width={157} height={140} />
        <div className="welcome-modal-content">
          <div className="welcome-modal-content-greeting">
            <span className="welcome-modal-content-greeting-text primary-font-regular">
              Hello!{' '}
              <span role="img" aria-label="wave">
                👋
              </span>
            </span>
            <span className="welcome-modal-content-greeting-company primary-font-bold">
              {workspace?.businessDetails?.companyName}
            </span>
          </div>
          <div className="welcome-modal-content-description primary-font-regular">
            <span className="primary-font-semibold">Welcome to Zötok.</span> You
            have successfully registered as a seller.
          </div>
        </div>
      </div>
    </Dialog>
  );
};
