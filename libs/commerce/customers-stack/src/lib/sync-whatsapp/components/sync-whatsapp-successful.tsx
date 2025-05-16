import React from 'react';
import './sync-whatsapp-successful.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { GetString, ZoButton } from '@zonofi/zo-components';
import { Avatar, ProgressBar, SHARED_SVGS, globalStyles } from '@zonofi/shared';

interface SyncWhatsappSuccessfulContentProps {
  isSuccess?: boolean;
  phoneNumber?: string;
  name?: string;
  profilePic?: string;
  setConnectStatus: () => void;
  isLoading?: boolean;
}

export const SyncWhatsappSuccessfulContent: React.FC<
  SyncWhatsappSuccessfulContentProps
> = ({
  isSuccess,
  phoneNumber,
  setConnectStatus,
  name,
  profilePic,
  isLoading,
}) => {
  return (
    <div className="sync-whatsapp-status">
      <img
        src={
          isLoading
            ? SHARED_SVGS.ConnectLoading
            : isSuccess
            ? SHARED_SVGS.ConnectLoading
            : SHARED_SVGS.ConnectError
        }
        alt={
          isLoading
            ? 'loading...'
            : isSuccess
            ? 'success-connect'
            : 'connect-errprimaryor'
        }
        style={{ width: '186px', height: '175px' }}
      />

      <div className="sync-whatsapp-status-content">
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

      <GetString
        text={
          isSuccess
            ? 'Your phone is connected to WhatsApp.'
            : 'Failed To Connect To WhatsApp'
        }
        fontStyle="semibold"
        fontSize="20px"
      />

      {isSuccess ? (
        <GetString
          text="Please wait while we fetch your groups and contacts and check if any synced customers already exist 
             in the customer master; existing customers will be flagged automatically."
          fontColor="#454545"
          style={{
            maxWidth: '42%',
            textAlign: 'center',
            alignSelf: 'center',
            margin: 'auto',
          }}
        />
      ) : (
        <GetString
          text="Connect error. Please refetch the QR and rescan the the QR"
          fontColor="#454545"
          style={{
            maxWidth: '42%',
            alignSelf: 'center',
            textAlign: 'center',
            margin: 'auto',
          }}
        />
      )}
      <div style={{ width: '38%', alignSelf: 'center' }}>
        {isLoading && <ProgressBar isLoading={isLoading} />}
      </div>

      {!isSuccess ? (
        <ZoButton
          size="medium"
          label={'Refresh QR and Try Again'}
          onClick={() => {
            setConnectStatus();
          }}
          className="sync-whatsapp-status-button font-primary-semibold"
        />
      ) : (
        <GetString
          text={
            'Your phone must be connected to the internet at least once every 2 weeks to keep the session active.'
          }
          fontColor="#DD360C"
          fontSize="14px"
          style={{ textAlign: 'center' }}
        />
      )}
    </div>
  );
};
