import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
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
      <CustomSvg
        svg={SHARED_SVGS.ErrorIconRed}
        colors={{
          fill: '#9d2609',
        }}
      />
      <span className="font-primary-regular incorrect-creds-snackbar-text">
        {errorTxt}
      </span>
    </div>
  );
};
