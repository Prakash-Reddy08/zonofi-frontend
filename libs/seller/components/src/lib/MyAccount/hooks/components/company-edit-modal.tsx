import React from 'react';
import { AddressErrorMsg, FirmDetails_ } from '../../FirmAddress';
import { Modal } from './modal';
import { ZoInputText } from '@zonofi/zo-components';
import { getUserData, useAppSelector } from '@zonofi/seller-rtk-store';
import './company-edit-modal.scss';
interface CompanyEditModalProps {
  firmDetails: FirmDetails_;
  setFirmDetails: React.Dispatch<React.SetStateAction<FirmDetails_>>;
  setIsSaveActive: React.Dispatch<React.SetStateAction<boolean>>;
  addressErrorMsg: AddressErrorMsg;
  setAddressErrorMsg: React.Dispatch<React.SetStateAction<AddressErrorMsg>>;
  screenWidth: number;
  isGstinDisabled?: boolean;
  onClose: () => void;
  isOpen: boolean;
}
export const CompanyEditModal: React.FC<CompanyEditModalProps> = ({
  addressErrorMsg,
  firmDetails,
  screenWidth,
  setAddressErrorMsg,
  setFirmDetails,
  setIsSaveActive,
  isGstinDisabled,
  onClose,
  isOpen,
}) => {
  const user = useAppSelector(getUserData);

  const isDisabled = !user?.workspaceRoles?.includes('adm');
  return (
    <Modal
      header="Edit Company Details"
      isOpen={isOpen}
      onClose={onClose}
      primaryBtnText="Save"
      secondaryBtnText="Cancel"
    >
      <div className="company-edit-wrapper">
        <div className="company-edit-inputs-2-cols">
          <ZoInputText
            name="firmName"
            title="Company Name"
            value={firmDetails?.firmName}
            disabled={isDisabled}
            required={true}
            onBlur={() => {}}
            inputFieldProps={{
              onChange: (e) => {
                const newValue = e.target.value;

                const namePattern = /^[a-zA-Z\s]+$/; // Allows only letters and spaces

                const isValidName = namePattern.test(newValue);

                if (!isValidName) {
                  setAddressErrorMsg({
                    ...addressErrorMsg,
                    firmName: {
                      isShow: true,
                      msg: 'Firm name can only contain letters and spaces',
                    },
                  });
                } else {
                  setAddressErrorMsg({
                    ...addressErrorMsg,
                    firmName: { isShow: false, msg: '' },
                  });
                }

                // Update firm name
                setFirmDetails({
                  ...firmDetails,
                  firmName: newValue,
                });
                setIsSaveActive(true);
              },
            }}
          />
          <ZoInputText
            name="spaceName"
            title="Trade Name"
            value={firmDetails?.spaceName}
            disabled={isDisabled}
            onBlur={() => {}}
            inputFieldProps={{
              onChange: (e) => {
                const newValue = e.target.value;
                setFirmDetails({
                  ...firmDetails,
                  spaceName: newValue,
                });
                setIsSaveActive(true);
              },
            }}
          />
          <ZoInputText
            name="GSTNumber"
            title="GSTIN"
            value={firmDetails?.gstin}
            disabled={isGstinDisabled}
            required={true}
            onBlur={() => {}} // Remove highlight on blur
            inputFieldProps={{
              onChange: (e) => {
                // Update GST number without special characters, ensuring only alphanumeric input
                const newValue = e.target.value.replace(/[^a-zA-Z0-9]/g, '');

                setAddressErrorMsg({
                  ...addressErrorMsg,
                  gstNumber: { isShow: false, msg: '' },
                });
                setFirmDetails({
                  ...firmDetails,
                  gstin: newValue,
                });
                setIsSaveActive(true);
              },
            }}
          />
        </div>
      </div>
    </Modal>
  );
};
