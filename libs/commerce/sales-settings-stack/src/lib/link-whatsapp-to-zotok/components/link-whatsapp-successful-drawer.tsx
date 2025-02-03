import React from 'react';
import './link-whatsapp-successful-drawer.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { ZoButton } from '@zonofi/zo-components';
import { ConnectStatus } from '../link-whatsapp-to-zotok';

interface LinkWhatsappSuccessfulContentProps {
  isSuccess?: boolean;
  phoneNumber?: string;
  name?: string;
  profilePic?: string
  setConnectStatus: React.Dispatch<React.SetStateAction<ConnectStatus>>;
}

export const LinkWhatsappSuccessfulContent: React.FC<
  LinkWhatsappSuccessfulContentProps
> = ({ isSuccess, phoneNumber, setConnectStatus, name, profilePic }) => {
  return (
    <div className="link-whatsapp-status">
      <img
        src={isSuccess ? Z_SVGS.SuccessConnect : Z_SVGS.ConnectError}
        alt={isSuccess ? 'success-connect' : 'connect-error'}
      />
      <span className="link-whatsapp-status-header font-primary-semibold">
        {isSuccess
          ? `Your Phone ${phoneNumber} is Connected to WhatsApp`
          : 'Failed To Connect To WhatsApp'}
      </span>
      <span className="link-whatsapp-status-txt font-primary">
        {isSuccess
          ? `If you are missing chats or facing issues, please click on ${(
              <span>Sync Chat</span>
            )} with WhatsApp from the top bar.`
          : 'Connect error. Please refetch the QR and rescan the the QR'}
      </span>
      {isSuccess && (
        <span className="link-whatsapp-status-txt-note font-primary-semibold">
          Note: Your phone must be connected to the internet atleast once in 2
          weeks to keep the session active
        </span>
      )}
      {!isSuccess && (
        <ZoButton
          size="medium"
          label={'Refresh QR and Try Again'}
          onClick={() => {
            setConnectStatus({ success: false, response: null });
          }}
          className="link-whatsapp-status-button font-primary-semibold"
        />
      )}
    </div>
  );
};
