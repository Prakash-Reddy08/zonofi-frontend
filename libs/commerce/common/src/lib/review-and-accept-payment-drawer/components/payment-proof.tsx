import React from 'react';
import { ReviewAcceptFormData } from '../interface';

interface PaymentProofProps {
  formData: ReviewAcceptFormData;
  onUpload: () => any;
}

export const PaymentProof: React.FC<PaymentProofProps> = ({
  formData,
  onUpload,
}) => {
  return (
    <div className="payment-proof">
      <div className="payment-proof-header primary-font-semibold seller-font-size-medium">
        <span className="">Payment Proof</span>
        <span className="payment-proof-header-upload" onClick={onUpload}>
          Upload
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
