import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton, ZoInputText, ZoSwitch } from '@zonofi/zo-components';
import React from 'react';
import { AddUpiIdsErrors, UpiIds } from '../common/interface';
import './add-upi-id-drawer.scss';

interface AddUpiIdDrawerBodyProps {
  companyName: string;
  addUpiIdsData: UpiIds;
  addUpiIdsErrors: AddUpiIdsErrors;
  onQRCodeImageUpload: () => void;
  handleUpiIdsChange: (
    field: keyof UpiIds,
    val: File | string | boolean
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
        {!addUpiIdsData.qrCodeImage ? (
          <div className="add-upi-id-drawer-body-content-upload">
            <div className="upload-section" onClick={onQRCodeImageUpload}>
              <SHARED_SVGS.CloudUpload />
              <span className="upload-section-main-text primary-font-semibold">
                Upload QR Code
              </span>
              <span className="upload-section-sub-text priamry-font-regular">
                JPG,PNG,PDF Upto 5 MB
              </span>
            </div>
          </div>
        ) : (
          <div className="add-upi-id-drawer-body-content-image">
            <img
              src={URL.createObjectURL(addUpiIdsData.qrCodeImage)}
              alt="QR Code"
            />
          </div>
        )}
        <div className="add-upi-id-drawer-body-content-input">
          <span className="add-upi-id-drawer-body-content-input-label primary-font-regular">
            Add Upi Id<span style={{ color: 'red' }}>*</span>
          </span>
          <ZoInputText
            name="upiId"
            onBlur={(val) => handleUpiIdsChange('upiId', val)}
            placeholder="Add Upi Id"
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
            Add Upi Account Holder Name<span style={{ color: 'red' }}>*</span>
          </span>
          <ZoInputText
            name="upiHolderName"
            onBlur={(val) => handleUpiIdsChange('upiHolderName', val)}
            placeholder="Add Upi Holder Name"
            error={!addUpiIdsErrors.upiHolderName?.success}
            showIcon={!addUpiIdsErrors.upiHolderName?.success}
            helperText={
              !addUpiIdsErrors.upiHolderName?.success &&
              addUpiIdsErrors.upiHolderName?.error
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
            Add Phone Number<span style={{ color: 'red' }}>*</span>
          </span>
          <ZoInputText
            name="phoneNumber"
            onBlur={(val) => handleUpiIdsChange('phoneNumber', val)}
            placeholder="Add Phone Number"
            error={!addUpiIdsErrors.phoneNumber?.success}
            showIcon={!addUpiIdsErrors.phoneNumber?.success}
            helperText={
              !addUpiIdsErrors.phoneNumber?.success &&
              addUpiIdsErrors.phoneNumber?.error
            }
            helperTextProps={{
              style: {
                color: 'red',
              },
            }}
          />
        </div>
        {/* {addUpiIdsData.isBeneficiaryVerified && (
          <div className="add-upi-id-drawer-body-content-input">
            <span className="add-upi-id-drawer-body-content-input-label primary-font-regular">
              Registered Name
            </span>
            <ZoInputText
              name="registeredName"
              disabled={true}
              onBlur={() => {}}
              value={companyName}
              placeholder="Add Beneficiary"
            />
          </div>
        )} */}
        {/* <div className="add-upi-id-drawer-body-content-default">
          <ZoSwitch
            checked={addUpiIdsData.isDefaultUpi}
            onClick={() => {
              handleUpiIdsChange('isDefaultUpi', !addUpiIdsData.isDefaultUpi);
            }}
          />
          <span className="add-upi-id-drawer-body-content-default-text primary-font-regular">
            Set as Default UPI
          </span>
        </div> */}
      </div>
    </div>
  );
};
