import React, { useState } from 'react';
import './contact-details.scss';
import { SHARED_SVGS, Tooltip } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { SVGS } from '../../Assets';

interface ContactDetailsProps {
  name: string;
  phoneNumber: string;
  email: string;
  isVerified?: boolean;
  onEdit?: () => void;
}

export const ContactDetails: React.FC<ContactDetailsProps> = ({
  name,
  phoneNumber,
  email,
  isVerified = true,
  onEdit,
}) => {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyToClipboard = (value: string, type: 'phone' | 'email') => {
    navigator.clipboard.writeText(value).then(() => {
      if (type === 'phone') {
        setCopiedPhone(true);
        setTimeout(() => setCopiedPhone(false), 1000);
      } else {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 1000);
      }
    });
  };
  return (
    <div className="contact-details-card">
      <div className="contact-details-header">
        <div className="contact-details-title primary-font-regular">
          <img src={SVGS.Contact} alt="" />
          Contact Details
        </div>
        <ZoButton
          className="edit-button"
          label={'Edit Details'}
          onClick={onEdit}
          variant="secondary"
        />
      </div>

      <div className="contact-details-divider"></div>

      <div className="contact-details-content">
        <div className="avatar-container">
          <img className="avatar" src={SVGS.ContactProfile} alt="" />
        </div>

        <div className="user-info">
          <div className="user-name primary-font-semibold">
            {name}
            {isVerified && <img src={SVGS.Approval} alt="" />}
          </div>

          <div className="user-credentials primary-font-regular">
            <div className="credential">
              <span>{phoneNumber}</span>
              <Tooltip title="Copy to clipboard">
                <img
                  src={!copiedPhone ? SVGS.CopyClipBoard : SVGS.CheckIcon}
                  alt=""
                  onClick={() => {
                    copyToClipboard(phoneNumber, 'phone');
                  }}
                />
              </Tooltip>
            </div>
            <span className="credential-divider">•</span>
            <div className="credential">
              <span>{email || '-'}</span>
              {email && (
                <Tooltip title="Copy to clipboard">
                  <img
                    src={!copiedEmail ? SVGS.CopyClipBoard : SVGS.CheckIcon}
                    alt=""
                    onClick={() => {
                      copyToClipboard(email, 'email');
                    }}
                  />
                </Tooltip>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="info-banner">
        <img src={SHARED_SVGS.InfoIconBlack} alt="" />
        <div className="primary-font-regular">
          The mobile number and email above are your login credentials.
        </div>
      </div>
    </div>
  );
};
