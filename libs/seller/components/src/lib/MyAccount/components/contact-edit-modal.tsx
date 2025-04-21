import React from 'react';
import { Modal } from './modal';
import { AddressErrorMsg } from '../FirmAddress';
import { ZoInputText } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import './contact-edit-modal.scss';
import { ErrorMessage } from '../ErrroMessage';
interface UserDetails {
  username: string;
  emailId: string;
  contentType?: string;
  phone: string;
}
interface ContactEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  setIsSaveActive: React.Dispatch<React.SetStateAction<boolean>>;
  userDetails: UserDetails;
  setUserDetails: React.Dispatch<React.SetStateAction<UserDetails>>;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  addressErrorMsg: AddressErrorMsg;
  setAddressErrorMsg: React.Dispatch<React.SetStateAction<AddressErrorMsg>>;
  isSaving?: boolean;
}
export const ContactEditModal: React.FC<ContactEditModalProps> = ({
  isOpen,
  onClose,
  onSave,
  setIsSaveActive,
  userDetails,
  setUserDetails,
  setModal,
  addressErrorMsg,
  setAddressErrorMsg,
  isSaving,
}) => {
  return (
    <Modal
      header="Edit Customer Details"
      isOpen={isOpen}
      onClose={onClose}
      primaryBtnText="Save"
      secondaryBtnText="Cancel"
      onSecondaryClick={onClose}
      onPrimaryClick={onSave}
      isLoading={isSaving}
    >
      <div className="contact-edit-wrapper">
        <div className="contact-name-wrapper">
          <ZoInputText
            name="fullname"
            title="Contact Name"
            value={userDetails.username}
            placeholder="Contact Name"
            required={true}
            startAdornment={<img src={SHARED_SVGS.UserIcon} alt="" />}
            // endAdornment={getImageIcon(SVGS.InputPlaceHolder)}
            onBlur={() => {}}
            inputFieldProps={{
              onChange: (e) => {
                const newValue = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                setIsSaveActive(true);
                setUserDetails({
                  ...userDetails,
                  username: newValue,
                });
              },
            }}
            // helperText='Help text'
            // showIcon={true}
            error={addressErrorMsg?.userName.isShow}
          />
          <ErrorMessage
            message={addressErrorMsg?.userName.msg}
            isShow={addressErrorMsg?.userName.isShow}
          />
        </div>
        <div className="contact-input-2-col">
          <ZoInputText
            name="mobileNumber"
            title="Mobile Number"
            value={`+${userDetails?.phone?.slice(
              1,
              userDetails?.phone?.length - 10
            )}${userDetails?.phone?.slice(3)}`}
            placeholder="Mobile Number"
            startAdornment={<img src={SHARED_SVGS.PhoneIcon} alt="" />}
            required={true}
            disabled={true}
            inputFieldProps={{
              onChange: () => {}, // No-op function since input is disabled
            }}
            onBlur={() => {}}
            showIcon={false}
          />
          <ZoInputText
            name="emailId"
            title="Email Id"
            value={userDetails.emailId}
            placeholder="Email Id"
            required={true}
            disabled={true}
            startAdornment={<img src={SHARED_SVGS.Email} alt="" />}
            inputFieldProps={{
              onChange: (e) => {
                const newValue = e.target.value;
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  emailId: { isShow: false, msg: '' },
                });
                setUserDetails({ ...userDetails, emailId: newValue });
              },
            }}
            showIcon={false} // Assuming no icon for email field
            error={addressErrorMsg?.emailId.isShow} // Display error state if needed
            onBlur={function (val: string): void {
              throw new Error('Function not implemented.');
            }}
          />
        </div>
        <div className="contact-info-section primary-font-regular">
          <img src={SHARED_SVGS.InfoIconBlack} alt="" />
          The mobile number and email provided above are your login credentials
          and cannot be edited. For any further assistance, please contact Zötok
          support.
        </div>
      </div>
    </Modal>
  );
};
