import React from 'react';
import { ReviewAcceptFormData } from '../interface';
import { SHARED_PNGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';

interface PaymentProofProps {
  formData: ReviewAcceptFormData;
}

export const PaymentProof: React.FC<PaymentProofProps> = ({ formData }) => {
  return (
    <div className="payment-proof">
      <div className="payment-proof-header">
        <span className="primary-font-semibold seller-font-size-medium">
          Payment Proof
        </span>
      </div>
      <div className="payment-proof-body">
        {formData?.url?.length !== 0 ? (
          <div className="payment-proof-body-image-container">
            <img src={formData?.url} className="payment-proof-body-image" />
          </div>
        ) : (
          <span className="primary-font-regular">No image found</span>
        )}
        {/* <div className="payment-proof-body-container">
          <img src={SHARED_PNGS.FileUploadImage} alt="" width={80} />
          <div className="payment-proof-body-container-text">
            <span className="main-text primary-font-regular">
              Preview the uploaded file
            </span>
            <span className="sub-text primary-font-regular">
              We accept JPG, PDF, PNG Upto 2mb
            </span>
            <ZoButton
              onClick={() => {}}
              label={'Upload'}
              style={{
                width: '70px',
              }}
              size="small"
            />
          </div>
        </div> */}
      </div>
    </div>
  );
};
