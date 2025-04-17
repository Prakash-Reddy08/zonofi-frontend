import React from 'react';
import './contact-details.scss';
import { SHARED_SVGS } from '@zonofi/shared';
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
  return (
    <div className="contact-details-card">
      <div className="contact-details-header">
        <h2 className="contact-details-title">Contact Details</h2>
        <ZoButton
          className="edit-button"
          label={'Edit Details'}
          onClick={onEdit}
        />
      </div>

      <div className="contact-details-divider"></div>

      <div className="contact-details-content">
        <div className="avatar-container">
          <div className="avatar">{name.charAt(0)}</div>
        </div>

        <div className="user-info">
          <div className="user-name">
            {name}
            {isVerified && <img src={SVGS.Approval} alt="" />}
          </div>

          <div className="user-credentials">
            <div className="credential">
              <span>{phoneNumber}</span>
            </div>
            <span className="credential-divider">•</span>
            <div className="credential">
              <span>{email}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="info-banner">
        <img src={SHARED_SVGS.InfoIconBlack} alt="" className="info-icon" />
        <p>The mobile number and email above are your login credentials.</p>
      </div>
    </div>
  );
};
