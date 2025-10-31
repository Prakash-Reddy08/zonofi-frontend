import { SHARED_SVGS } from '@zonofi/shared';
import { ZoInputText } from '@zonofi/zo-components';
import React from 'react';
import { AddUpiIdsErrors, UpiIds } from '../common/interface';
import './add-upi-id-drawer.scss';
import { digitCounts, i18nService } from '@zonofi/i18n';
import { getPhoneMaxLength } from '@zonofi/common';

interface AddUpiIdDrawerBodyProps {
  companyName: string;
  addUpiIdsData: UpiIds;
  addUpiIdsErrors: AddUpiIdsErrors;
  onQRCodeImageUpload: () => void;
  handleUpiIdsChange: (
    field: keyof UpiIds,
    val: File | string | boolean,
  ) => void;
}

export const AddUpiIdDrawerBody: React.FC<AddUpiIdDrawerBodyProps> = ({
  companyName,
  addUpiIdsData,
  addUpiIdsErrors,
  onQRCodeImageUpload,
  handleUpiIdsChange,
}) => {
  return (
    <div className="add-upi-id-drawer-body">
      <div className="add-upi-id-drawer-body-content">
        <div className="add-upi-id-drawer-body-content-heading">
          <span className="main-text primary-font-semibold">UPI Details</span>
          <span className="sub-text primary-font-regular">
            {`You'll need to link and conﬁrm your UPI ID before you can receive
            payments with ${companyName}`}
          </span>
        </div>
        {!addUpiIdsData.qrCodeImage && !addUpiIdsData.qrCodeUrl ? (
          <div className="add-upi-id-drawer-body-content-upl">
            <div
              className="add-upi-id-drawer-body-content-upload"
              onClick={onQRCodeImageUpload}
            >
              <div className="upload-section">
                <SHARED_SVGS.CloudUpload />
                <span className="upload-section-main-text primary-font-semibold">
                  Upload QR Code
                </span>
                <span className="upload-section-sub-text priamry-font-regular">
                  JPG,PNG Upto 5 MB
                </span>
              </div>
            </div>
            {!addUpiIdsErrors?.qrCodeImage?.success && (
              <div className="add-upi-id-drawer-body-content-upl-error primary-font-regular">
                <img src={SHARED_SVGS.InputInfoError} alt="" width={18} />
                <span className="add-upi-id-drawer-body-content-upl-error-text primary-font-regular">
                  {addUpiIdsErrors?.qrCodeImage?.error}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="add-upi-id-drawer-body-content-image">
            <img
              className="add-upi-id-drawer-body-content-image-cancel"
              src={SHARED_SVGS.closeBlackIcon}
              alt=""
              onClick={() => {
                handleUpiIdsChange('qrCodeImage', null);
                handleUpiIdsChange('qrCodeUrl', '');
              }}
            />
            <img
              src={
                addUpiIdsData.qrCodeUrl
                  ? addUpiIdsData.qrCodeUrl
                  : URL.createObjectURL(addUpiIdsData.qrCodeImage.file)
              }
              alt="QR Code"
              className="add-upi-id-drawer-body-content-image-fit"
            />
          </div>
        )}
        <div className="add-upi-id-drawer-body-content-input">
          <span className="add-upi-id-drawer-body-content-input-label primary-font-regular">
            UPI ID<span>*</span>
          </span>
          <ZoInputText
            name="upiId"
            onBlur={(val) => handleUpiIdsChange('upiId', val)}
            placeholder="Enter UPI ID"
            value={addUpiIdsData?.upiId}
            error={!addUpiIdsErrors.upiId?.success}
            showIcon={!addUpiIdsErrors.upiId?.success}
            helperText={
              !addUpiIdsErrors.upiId?.success && addUpiIdsErrors.upiId?.error
            }
            helperTextProps={{
              style: {
                color: 'red',
              },
            }}
          />
        </div>
        <div className="add-upi-id-drawer-body-content-input">
          <span className="add-upi-id-drawer-body-content-input-label primary-font-regular">
            UPI Account Holder Name<span>*</span>
          </span>
          <ZoInputText
            name="upiHolderName"
            onBlur={(val) => handleUpiIdsChange('upiAccountHolderName', val)}
            placeholder="Enter UPI Holder Name"
            value={addUpiIdsData?.upiAccountHolderName}
            error={!addUpiIdsErrors.upiAccountHolderName?.success}
            showIcon={!addUpiIdsErrors.upiAccountHolderName?.success}
            helperText={
              !addUpiIdsErrors.upiAccountHolderName?.success &&
              addUpiIdsErrors.upiAccountHolderName?.error
            }
            helperTextProps={{
              style: {
                color: 'red',
              },
            }}
          />
        </div>
        <div className="add-upi-id-drawer-body-content-input">
          <span className="add-upi-id-drawer-body-content-input-label primary-font-regular">
            Phone Number<span>*</span>
          </span>
          <ZoInputText
            name="phoneNumber"
            value={addUpiIdsData.mobileNo}
            onBlur={(val) => handleUpiIdsChange('mobileNo', val)}
            inputVariant="phone"
            placeholder="Enter Phone Number"
            error={!addUpiIdsErrors.mobileNo?.success}
            showIcon={!addUpiIdsErrors.mobileNo?.success}
            helperText={
              !addUpiIdsErrors.mobileNo?.success &&
              addUpiIdsErrors.mobileNo?.error
            }
            inputType="number"
            helperTextProps={{
              style: {
                color: 'red',
              },
            }}
            inputFieldProps={{
              name: 'mobileNo',
              maxLength: getPhoneMaxLength(),
              onChange: (e: { target: { value: string } }) => {
                const value = e.target.value.replace(/\D/g, ''); // Remove non-numeric characters
                if (value.length <= 15) {
                  // Allow only up to 10 digits
                  handleUpiIdsChange('mobileNo', value);
                }
              },
            }}
          />
        </div>
      </div>
    </div>
  );
};
