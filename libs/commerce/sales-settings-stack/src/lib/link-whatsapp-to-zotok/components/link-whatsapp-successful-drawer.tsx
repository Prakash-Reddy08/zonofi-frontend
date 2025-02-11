import React from 'react';
import './link-whatsapp-successful-drawer.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { GetString, ZoButton } from '@zonofi/zo-components';
import { ConnectStatus } from '../link-whatsapp-to-zotok';
import { Avatar, SHARED_SVGS, globalStyles } from '@zonofi/shared';

interface LinkWhatsappSuccessfulContentProps {
  isSuccess?: boolean;
  phoneNumber?: string;
  name?: string;
  profilePic?: string;
  setConnectStatus: () => void;
}

export const LinkWhatsappSuccessfulContent: React.FC<
  LinkWhatsappSuccessfulContentProps
> = ({ isSuccess, phoneNumber, setConnectStatus, name, profilePic }) => {
  return (
    <div className="link-whatsapp-status">
      <img
        src={isSuccess ? Z_SVGS.SuccessConnect : Z_SVGS.ConnectError}
        alt={isSuccess ? 'success-connect' : 'connect-errprimaryor'}
      />
      <span className="link-whatsapp-status-header font-primary-semibold">
        {isSuccess
          ? `Your phone is connected to WhatsApp`
          : 'Failed To Connect To WhatsApp'}
      </span>
      <div className="link-whatsapp-status-content">
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
            ...globalStyles.mR24,
          }}
        >
          <Avatar
            title={name ?? 'NA'}
            cfa={true}
            profileUrl={profilePic}
            size={42}
          />
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
              ...globalStyles.mL10,
            }}
          >
            <GetString
              text={name ?? 'NA'}
              fontStyle="semibold"
              fontSize="14px"
            />
            <GetString
              text={phoneNumber ?? 'NA'}
              fontColor="#8C8C8C"
              fontSize="14px"
            />
          </div>
        </div>
        <img src={SHARED_SVGS.AcceptTick} style={{ width: 24, height: 24 }} />
      </div>
      {isSuccess ? (
        <span className="link-whatsapp-status-txt font-">
          If you are missing chats or facing issues, please click on{' '}
          <b>Sync Chat</b>
          {' '}with WhatsApp from the top bar
        </span>
      ) : (
        <span className="link-whatsapp-status-txt font-primary-regular">
          Connect error. Please refetch the QR and rescan the the QR
        </span>
      )}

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
            setConnectStatus();
          }}
          className="link-whatsapp-status-button font-primary-semibold"
        />
      )}
    </div>
  );
};
