import React from 'react';
import { ReviewAcceptFormData } from '../interface';
import { GetString } from '@zonofi/zo-components';
import { colors, SHARED_SVGS } from '@zonofi/shared';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

interface PaymentProofProps {
  formData: ReviewAcceptFormData;
  onUpload: () => any;
  uploadError: string;
}

export const PaymentProof: React.FC<PaymentProofProps> = ({
  formData,
  onUpload,
  uploadError,
}) => {
  return (
    <div className="payment-proof">
      <div className="payment-proof-header primary-font-semibold seller-font-size-medium">
        <span className="">Payment Proof</span>
        <span className="payment-proof-header-upload" onClick={onUpload}>
          <img src={SHARED_SVGS.UploadBlueIcon} alt="" /> Upload
        </span>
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
                  <TransformComponent
                    contentStyle={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: '100%',
                      height: '100%',
                    }}
                  >
                    <img
                      src={formData?.url}
                      alt=""
                      className="payment-proof-body-image-container-image"
                    />
                  </TransformComponent>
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
                </React.Fragment>
              )}
            </TransformWrapper>
          </div>
        ) : uploadError?.length !== 0 ? (
          <GetString
            text={uploadError}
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
