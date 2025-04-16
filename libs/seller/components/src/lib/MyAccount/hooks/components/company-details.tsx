import React from 'react';
import './company-details.scss';
import { SVGS } from '../../../Assets';
import { ZoButton } from '@zonofi/zo-components';

interface CompanyDetailsProps {
  companyName?: string;
  tradeName: string;
  gstin: string;
  validTill: string;
  address: string;
  email: string;
  referenceCode: string;
}

const CompanyDetails: React.FC<CompanyDetailsProps> = ({
  companyName = 'Agri Tech Pvt Ltd.',
  tradeName = 'Agri Tech',
  gstin = '36UIZFA1048Z5Z6',
  validTill = '01/12/2026',
  address = '5th floor, Cross Street 1, Whitefields, Hitech City, Hyderabad, Telangana - 500 081',
  email = 'tonystark@agritech.com',
  referenceCode = 'ATP00382',
}) => {
  return (
    <div className="company-details-container">
      <div className="company-details-header">
        <div className="primary-font-semibold company-details-title">
          <img src={SVGS.CompanyLogo} alt="" />
          Company Details
        </div>
        <ZoButton
          onClick={() => {}}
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
            <span className="value primary-font-regular">{companyName}</span>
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
              {gstin}
              <img src={SVGS.Approval} alt="" />
            </div>
          </div>
          <div className="detail-item">
            <span className="label primary-font-regular">Valid Till</span>
            <span className="value primary-font-regular">{validTill}</span>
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
    </div>
  );
};

export default CompanyDetails;
