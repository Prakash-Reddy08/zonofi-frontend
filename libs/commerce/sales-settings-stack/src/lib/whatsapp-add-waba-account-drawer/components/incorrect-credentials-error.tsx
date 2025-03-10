import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './incorrect-credentials-error.scss';
interface IncorrectCredsSnackbarProps {
  number?: number;
  errorTxt: string;
}
export const IncorrectCredsSnackbar: React.FC<IncorrectCredsSnackbarProps> = ({
  errorTxt,
}) => {
  return (
    <div className="font-primary-regular incorrect-creds-snackbar">
      <img src={SHARED_SVGS.ErrorIconRed} alt="error" />
      <span className="font-primary-regular incorrect-creds-snackbar-text">
        {errorTxt}
      </span>
    </div>
  );
};
