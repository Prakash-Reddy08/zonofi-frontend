import React from 'react';
import './waba-connection-status.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { ZoButton } from '@zonofi/zo-components';

interface WabaConnectionStatusProps {
    onClose: () => void;
    companyName: string;
}

export const WabaConnectionStatus: React.FC<WabaConnectionStatusProps> = ({
    onClose,
    companyName
}) => {
  return (
    <div className="waba-connection-status">
      <img src={Z_SVGS.SuccessConnect} alt="success-connect" />
      <div className='waba-connection-status-txt-container'>
        <span className="waba-connection-status-header font-primary-semibold">
          WABA account is connected!
        </span>
        <span className="waba-connection-status-txt font-primary-regular">
          Your WABA account <b>{companyName}</b> has been connected
          successfully with Redington service.
        </span>
      </div>
      <span className="waba-connection-status-txt-note font-primary-regular">
        We have fetched 1 project.
      </span>
      <ZoButton
        size="medium"
        label={'Done'}
        onClick={onClose}
        className="waba-connection-status-button font-primary-semibold"
      />
    </div>
  );
};
