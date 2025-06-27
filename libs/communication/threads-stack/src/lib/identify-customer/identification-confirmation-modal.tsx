import React, { useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { useGetCurrentChannelData } from '@zonofi/chats-common';
import './identify-customer.scss';
import { ZoButton } from '@zonofi/zo-components';
import {
  getWorkspaceId,
  MultiToastType,
  updateActionToastData,
  useAppSelector,
  useOrgsUpdateCustomersMutation,
} from '@zonofi/seller-rtk-store';

interface IdentificationConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onAddCustomer: () => void;
}

export const IdentificationConfirmationModal: React.FC<
  IdentificationConfirmationModalProps
> = ({ open, onClose, onAddCustomer }) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const { customerDetails, customerId = '' } = useGetCurrentChannelData();
  const [updateCustomer, response] = useOrgsUpdateCustomersMutation();

  const onAddToArchive = () => {
    updateCustomer({
      workspaceId,
      inviteId: customerId,
      body: {
        inviteId: customerId,
        phone: customerDetails?.telephone || '',
        isArchive: true,
        customerDetails: {},
      },
    });
  };

  useEffect(() => {
    if (response.isSuccess) {
      updateActionToastData({
        visibility: true,
        title: 'Customer Archived',
        description: 'Customer added to Archived Folder Successfully !',
        type: MultiToastType.SUCCESS,
      });
    } else if (response.isError) {
      updateActionToastData({
        visibility: true,
        title: 'Something went wrong !',
        description: '',
        type: MultiToastType.ERROR,
      });
    }
    response.reset();
    onClose();
  }, [response]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      PaperProps={{
        style: { borderRadius: 8, padding: 24, gap: 20 },
      }}
    >
      <div className="identify-customer-modal-header">
        <div className="primary-font-semibold seller-font-size-sub-heading">
          Identify customer !
        </div>
        <div className="identify-customer-modal-header-phone-box">
          <div className="identify-customer-modal-header-phone-icon">
            <SHARED_SVGS.PhoneIcon color="#262626" height={16} width={16} />
          </div>

          <div className="primary-font-regular seller-font-size-medium">
            {`+${customerDetails?.telephone.slice(
              1,
              3
            )}-${customerDetails?.telephone.slice(3)}`}
          </div>
          <SHARED_SVGS.CloseFilled
            color="#DD360C"
            height={24}
            width={24}
            onClick={onClose}
          />
        </div>
      </div>
      <div className="identify-customer-modal-content">
        {/* Business Customer */}
        <div className="identify-customer-modal-option">
          <div>
            <img src={SHARED_PNGS.BusinessContact} alt="business" />
            <div className="primary-font-semibold seller-font-size-medium">
              Business Customer
            </div>
            <div className="primary-font-regular seller-font-size-regular">
              Save as a business contact in your database.
            </div>
          </div>
          <ZoButton
            variant="primary"
            label={'Add Customer'}
            onClick={onAddCustomer}
            startIcon={<SHARED_SVGS.AddCircleUnfilled />}
            className="primary-font-semibold"
          />
        </div>
        {/* Personal Customer */}
        <div className="identify-customer-modal-option">
          <div>
            <img src={SHARED_PNGS.PersonalContact} alt="personal" />
            <div className="primary-font-semibold seller-font-size-medium">
              Personal Customer
            </div>
            <div className="primary-font-regular seller-font-size-regular">
              This customer will be added to your archived customers.
            </div>
          </div>
          <ZoButton
            variant="secondary"
            label={'Add to Archive'}
            onClick={onAddToArchive}
            startIcon={<SHARED_SVGS.FolderClosed />}
            className="primary-font-semibold"
            isLoading={response?.isLoading}
          />
        </div>
      </div>
    </Dialog>
  );
};
