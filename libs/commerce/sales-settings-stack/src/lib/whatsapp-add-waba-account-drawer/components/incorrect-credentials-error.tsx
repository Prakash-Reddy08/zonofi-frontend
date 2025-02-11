import { SVGS } from '@zonofi/zono-money-design-system';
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
      <img src={SVGS.ErrorIconRed} alt="error" />
      {errorTxt}
    </div>
  );
};
