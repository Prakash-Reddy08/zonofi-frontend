import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton, ZoInputText, ZoSwitch } from '@zonofi/zo-components';
import React from 'react';
import { UpiIds } from '../../hooks/interface';

interface AddUpiIdDrawerBodyProps {
  companyName: string;
  setAddUpiIdsData: React.Dispatch<React.SetStateAction<UpiIds>>;
  addUpiIdsData: UpiIds;
  onQRCodeImageUpload: () => void;
}

export const AddUpiIdDrawerBody: React.FC<AddUpiIdDrawerBodyProps> = ({
  companyName,
  setAddUpiIdsData,
  addUpiIdsData,
  onQRCodeImageUpload,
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
            Add Beneficiary<span style={{ color: 'red' }}>*</span>
          </span>
          <ZoInputText
            name="beneficiary"
            onBlur={(val) =>
              setAddUpiIdsData((prevData) => ({
                ...prevData,
                ['beneficiary']: val,
              }))
            }
            placeholder="Add Beneficiary"
            endAdornment={
              addUpiIdsData.isBeneficiaryVerified && (
                <SHARED_SVGS.VerificationSuccess />
              )
            }
          />
          {!addUpiIdsData.isBeneficiaryVerified && (
            <ZoButton
              label="Verify"
              onClick={() => {
                console.log('verfication clicked');
                setAddUpiIdsData((prevData) => ({
                  ...prevData,
                  isBeneficiaryVerified: true,
                }));
              }}
              className="add-upi-id-drawer-body-content-input-btn"
              size="extraSmall"
            />
          )}
        </div>
        {addUpiIdsData.isBeneficiaryVerified && (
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
        )}
        <div className="add-upi-id-drawer-body-content-default">
          <ZoSwitch
            checked={addUpiIdsData.isDefaultUpi}
            onClick={() => {
              setAddUpiIdsData((prevData) => ({
                ...prevData,
                isDefaultUpi: !addUpiIdsData.isDefaultUpi,
              }));
            }}
          />
          <span className="add-upi-id-drawer-body-content-default-text primary-font-regular">
            Set as Default UPI
          </span>
        </div>
      </div>
    </div>
  );
};
