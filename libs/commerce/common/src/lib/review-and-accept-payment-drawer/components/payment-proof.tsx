import React, { useEffect } from 'react';
import { ReviewAcceptFormData } from '../interface';
import { GetString } from '@zonofi/zo-components';
import { colors, SHARED_SVGS } from '@zonofi/shared';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { FileUploadOutput } from '@zonofi/common';
import { InvoiceStatusEnum } from '@zonofi/seller-rtk-store';

interface PaymentProofProps {
  formData: any;
  uploadError?: string;
  parseFile?: (file: File) => void;
  selectedUploadedFileDetails: File | null;
  onPaymentProofClose?: () => void;
  type?: InvoiceStatusEnum | null;
  readOnly?: boolean;
}

export const PaymentProof: React.FC<PaymentProofProps> = ({
  formData,
  uploadError,
  parseFile,
  selectedUploadedFileDetails,
  onPaymentProofClose,
  type,
  readOnly = false,
}) => {
  const previewUrl = React.useMemo(() => {
    if (!selectedUploadedFileDetails) return formData?.url;

    return URL.createObjectURL(selectedUploadedFileDetails);
  }, [selectedUploadedFileDetails, formData?.url]);
  useEffect(() => {
    return () => {
      if (selectedUploadedFileDetails) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);
  const isPdf = (fileOrUrl) => {
    if (!fileOrUrl) return false;

    if (typeof fileOrUrl === 'string') {
      return fileOrUrl.toLowerCase().includes('.pdf');
    }

    return fileOrUrl.type === 'application/pdf';
  };

  return (
    <div className="payment-proof">
      <div className="payment-proof-header primary-font-semibold seller-font-size-medium">
        <div className="payment-proof-header-left">
          {!readOnly && (
            <span className="primary-font-semibold payment-proof-header-left-heading">
              Payment Proof
            </span>
          )}
          <span className="primary-font-regular payment-proof-header-left-sub-heading">
            {selectedUploadedFileDetails?.name}
          </span>
        </div>
        <div className="payment-proof-header-right">
          {type !== InvoiceStatusEnum.PAYMENT_PENDING &&
            !readOnly &&
            selectedUploadedFileDetails && (
              <span
                className="payment-proof-header-upload"
                onClick={() =>
                  parseFile && parseFile(selectedUploadedFileDetails)
                }
              >
                <img src={SHARED_SVGS.ResendBlueIcon} alt="" /> Re-parse
              </span>
            )}
          {!readOnly && (
            <img
              src={SHARED_SVGS.CloseCrossIcon}
              alt=""
              onClick={onPaymentProofClose}
            />
          )}
        </div>
      </div>
      <div className="payment-proof-body">
        {formData?.url?.length !== 0 ? (
          <div className="payment-proof-body-image-container">
            <TransformWrapper
              initialScale={1}
              initialPositionX={0}
              initialPositionY={0}
            >
              {({ zoomIn, zoomOut, resetTransform, ...rest }) => (
                <React.Fragment>
                  {!(selectedUploadedFileDetails?.type || formData?.url)
                    .toLowerCase()
                    .includes('.pdf') && (
                    <div className="payment-proof-body-image-container-zoom-options">
                      {/* <span className="payment-proof-body-image-container-zoom-options-fileName primary-font-regular">
                      {formData?.fileName || ''}
                    </span>
                    <span className="vertical-divider"></span> */}
                      <img
                        src={SHARED_SVGS.MinusIconBlack}
                        className="payment-proof-body-image-container-zoom-options-zoomout"
                        onClick={() => zoomOut()}
                        alt="zoomout"
                      ></img>
                      <img
                        src={SHARED_SVGS.AddIcon}
                        onClick={() => zoomIn()}
                        className="payment-proof-body-image-container-zoom-options-zoomin"
                        alt="zoomin"
                      ></img>
                    </div>
                  )}
                  <TransformComponent
                    contentStyle={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: '100%',
                      height: '100%',
                    }}
                  >
                    {isPdf(selectedUploadedFileDetails || formData?.url) ? (
                      <iframe
                        src={previewUrl}
                        title="Invoice PDF"
                        width="100%"
                        height="700px"
                        style={{ border: 'none' }}
                      />
                    ) : (
                      <img
                        src={previewUrl}
                        alt="Document Preview"
                        className="payment-proof-body-image-container-image"
                      />
                    )}
                  </TransformComponent>
                </React.Fragment>
              )}
            </TransformWrapper>
          </div>
        ) : uploadError?.length !== 0 ? (
          <GetString
            text={uploadError ?? ''}
            fontSize="14px"
            style={{ marginTop: 5 }}
            fontColor={colors.persianRed.color}
          />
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
