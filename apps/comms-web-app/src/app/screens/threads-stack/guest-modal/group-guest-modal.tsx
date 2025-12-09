import React from 'react';
import './group-guest-modal.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import { getGuestDetails, useAppSelector } from '@zonofi/seller-rtk-store';
import { useGroupGuestModal } from './use-group-guest-modal';
import { splitPhoneNumber } from '@zonofi/common';

interface GroupGuestModalProps {
  setUpdateGuestModal?: React.Dispatch<React.SetStateAction<boolean>>;
  setGroupCreationToast?: (args: { display: boolean; message: string }) => void;
  setOpenAddMembersDrawer: (args: { type: string; open: boolean }) => void;
}

export const GroupGuestModal: React.FC<GroupGuestModalProps> = ({
  setUpdateGuestModal,
  setGroupCreationToast,
  setOpenAddMembersDrawer,
}) => {
  const {
    existingCustomerDetails,
    guestName,
    setGuestName,
    updateGuestAction,
  } = useGroupGuestModal({
    setUpdateGuestModal,
    setGroupCreationToast,
    setOpenAddMembersDrawer,
  });
  return (
    <div className="add-guest-modal">
      <div className="add-guest-modal-header">
        <div className="add-guest-modal-header-container">
          <span className="add-guest-modal-container-title primary-font-semibold">
            Find & Update Customer
          </span>
          <img
            src={SHARED_SVGS.CloseCrossIcon}
            onClick={() => {
              setUpdateGuestModal(false);
            }}
            style={{ cursor: 'pointer' }}
            className="add-guest-modal-container-closeIcon"
          />
        </div>
      </div>
      <div className="add-guest-modal-body">
        <div className="add-guest-modal-body-exist">
          <span className="add-guest-modal-body-exist-title primary-font-semibold">
            Existing Contact Details
          </span>
          <div className="add-guest-modal-body-exist-container">
            <div className="add-guest-modal-body-exist-container-each">
              <span className="add-guest-modal-body-exist-container-each-title primary-font-regular">
                Company Name
              </span>
              <span className="add-guest-modal-body-exist-container-each-text primary-font-regular">
                {existingCustomerDetails?.companyName ?? '-'}
              </span>
            </div>
            <div className="add-guest-modal-body-exist-container-each">
              <span className="add-guest-modal-body-exist-container-each-title primary-font-regular">
                Company Code
              </span>
              <span className="add-guest-modal-body-exist-container-each-text primary-font-regular">
                {existingCustomerDetails?.code ?? '-'}
              </span>
            </div>
            <div className="add-guest-modal-body-exist-container-each">
              <span className="add-guest-modal-body-exist-container-each-title primary-font-regular">
                Primary Mobile Number
              </span>
              <span
                className="add-guest-modal-body-exist-container-each-text primary-font-semibold"
                style={{ fontWeight: '600' }}
              >
                {splitPhoneNumber(existingCustomerDetails?.mobileNo)?.dialCode}{' '}
                {splitPhoneNumber(existingCustomerDetails?.mobileNo)?.phone}
              </span>
            </div>
            <div className="add-guest-modal-body-exist-container-each">
              <span className="add-guest-modal-body-exist-container-each-title primary-font-regular">
                Customer Name
              </span>
              <span className="add-guest-modal-body-exist-container-each-text primary-font-regular">
                {existingCustomerDetails?.name ?? '-'}
              </span>
            </div>
          </div>
        </div>
        <div className="add-guest-modal-body-new">
          <span className="add-guest-modal-body-new-title primary-font-semibold">
            Update Contact to
          </span>
          <div className="add-guest-modal-body-new-container">
            <div className="add-guest-modal-body-new-container-details">
              <div className="add-guest-modal-body-new-container-details-each">
                <span className="add-guest-modal-body-new-container-details-each-mobiletext primary-font-regular">
                  Mobile Number
                </span>
                <span className="add-guest-modal-body-new-container-details-each-number primary-font-regular">
                  {
                    splitPhoneNumber(existingCustomerDetails?.guestMobile)
                      ?.dialCode
                  }{' '}
                  {
                    splitPhoneNumber(existingCustomerDetails?.guestMobile)
                      ?.phone
                  }
                </span>
              </div>
              <div className="add-guest-modal-body-new-container-details-each">
                <span className="add-guest-modal-body-new-container-details-each-mobiletext primary-font-regular">
                  Customer Name
                </span>
                <ZoInputText
                  name="customerName"
                  onBlur={() => {}}
                  inputFieldProps={{
                    name: 'Name',
                    value: guestName,
                    onChange: (e) => setGuestName(e?.target?.value),
                    style: {
                      width: '100%',
                    },
                  }}
                  inputStyles={{
                    background: '#FFF',
                    border: '1px solid #D9D9D9',
                    borderRadius: '6px',
                    height: '36px',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="add-guest-modal-footer">
        <ZoButton
          onClick={() => {
            setUpdateGuestModal(false);
          }}
          label={'Cancel'}
          variant="secondaryDanger"
        />
        <ZoButton
          label={'save'}
          onClick={() => {
            updateGuestAction();
          }}
        />
      </div>
    </div>
  );
};
