import React from 'react';
import './company-details.scss';
import { SVGS } from '../../Assets';
import { ZoButton } from '@zonofi/zo-components';

interface CompanyDetailsProps {
  companyName?: string;
  tradeName: string;
  gstin: string;
  validTill: string;
  address: string;
  email: string;
  referenceCode: string;
  onEdit: () => void;
  ellipsisEnabled?: boolean;
  mobile: string;
}

const truncateText = (
  text: string,
  maxLength: number,
  ellipsisEnabled: boolean
) => {
  if (ellipsisEnabled && text.length > maxLength) {
    return text.substring(0, maxLength) + '...';
  }
  return text;
};

const CompanyDetails: React.FC<CompanyDetailsProps> = ({
  companyName,
  tradeName,
  gstin,
  validTill,
  address,
  email,
  referenceCode,
  onEdit,
  ellipsisEnabled,
  mobile,
}) => {
  return (
    <div className="company-details-container">
      <div className="company-details-header">
        <div className="primary-font-semibold company-details-title">
          <img src={SVGS.CompanyLogo} alt="" />
          Company Details
        </div>
        <ZoButton
          onClick={onEdit}
          label={'Edit Details'}
          variant="secondary"
          className="edit-button"
        />
      </div>
      <div className="horizontal-line" />
      <div className="company-details-content">
        <div className="detail-row">
          <div className="detail-item">
            <span className="label primary-font-regular">Company Name</span>
            <span
              className="value primary-font-regular"
              title={
                ellipsisEnabled && companyName.length > 15
                  ? companyName
                  : undefined
              }
            >
              {truncateText(companyName || '', 15, ellipsisEnabled)}
            </span>
          </div>
          <div className="detail-item">
            <span className="label primary-font-regular">Trade Name</span>
            <span className="value primary-font-regular">{tradeName}</span>
          </div>
        </div>

        <div className="detail-row">
          <div className="detail-item">
            <span className="label primary-font-regular">GSTIN</span>
            <div className="value gstin-value primary-font-regular">
              {gstin || '-'}
              <img src={SVGS.Approval} alt="" />
            </div>
          </div>
          <div className="detail-item">
            <span className="label primary-font-regular">Valid Till</span>
            <span className="value primary-font-regular">
              {validTill.slice(0, 10)}
            </span>
          </div>
        </div>

        <div className="detail-row full-width">
          <div className="detail-item">
            <span className="label primary-font-regular">Address</span>
            <span className="value primary-font-regular">{address}</span>
          </div>
        </div>
      </div>
      <div className="horizontal-line" />
      <div className="company-details-content">
        <div className="detail-row">
          <div className="detail-item">
            <span className="label primary-font-regular">Company Email ID</span>
            <span className="value primary-font-regular">{email}</span>
          </div>
          <div className="detail-item">
            <span className="label primary-font-regular">
              Company Reference Code
            </span>
            <span className="value primary-font-regular">{referenceCode}</span>
          </div>
        </div>
      </div>
      <div className="company-details-content">
        <div className="detail-row">
          <div className="detail-item">
            <span className="label primary-font-regular">Mobile</span>
            <span className="value primary-font-regular">{mobile || '-'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetails;
