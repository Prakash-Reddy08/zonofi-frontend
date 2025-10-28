import { DeleteStatusEnum } from '@zonofi/seller-rtk-store';
import { globalStyles } from '@zonofi/shared';
import { GetString, ZoButton } from '@zonofi/zo-components';
import React, { useState } from 'react';
import { DeleteModal } from '../delete-modal/delete-modal';

interface IndividualProductCustomerDeletionFooterProps {
  selectedIds: any[];
  setSelectedIds: (va: any[]) => void;
  updatePreview: () => void;
  type: DeleteStatusEnum;
  deleteCustomers: () => void;
}

export const IndividualProductCustomerDeletionFooter = ({
  selectedIds,
  setSelectedIds,
  updatePreview,
  deleteCustomers,
  type,
}: IndividualProductCustomerDeletionFooterProps) => {
  const [openDeleteModal, setDeleteModal] = useState<boolean>(false);
  console.log(type, 'return the type');

  return (
    <div className="search-select-customer-drawer-footer">
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        <GetString
          text={`${selectedIds?.length} ${
            type === DeleteStatusEnum.INDIVIDUALCUSTOMER ||
            type === DeleteStatusEnum?.PREVIEWCUSTOMER
              ? 'Customers'
              : 'Products'
          } Selected`}
          fontColor="#fff"
          fontSize="12px"
        />
        {(type === DeleteStatusEnum.INDIVIDUALCUSTOMER ||
          type === DeleteStatusEnum.INDIVIDUALPRODUCT) && (
          <>
            {selectedIds?.length > 0 ? (
              <div
                onClick={() => {
                  setSelectedIds([]);
                }}
                style={{ ...globalStyles.mL16, cursor: 'ponter' }}
              >
                <GetString
                  text={'Clear Selection'}
                  fontColor="#DD360C"
                  fontSize="14px"
                  fontStyle="regular"
                  style={{
                    cursor: 'pointer',
                  }}
                />
              </div>
            ) : null}
          </>
        )}
      </div>
      {type === DeleteStatusEnum.INDIVIDUALCUSTOMER ||
      type === DeleteStatusEnum.INDIVIDUALPRODUCT ? (
        <ZoButton
          label={'Preview & Delete'}
          onClick={() => {
            updatePreview();
          }}
          style={{ width: '27%' }}
        />
      ) : (
        <ZoButton
          label={'Delete'}
          onClick={() => {
            setDeleteModal(true);
          }}
          style={{ width: '15%', backgroundColor: '#DD360C' }}
        />
      )}
      {openDeleteModal && (
        <DeleteModal
          selectedCount={selectedIds.length}
          text={
            type === DeleteStatusEnum.PREVIEWCUSTOMER ? 'Customers' : 'Products'
          }
          onDeleteClick={() => {
            deleteCustomers();
            setDeleteModal(false);
          }}
          onClose={() => setDeleteModal(false)}
        />
      )}
    </div>
  );
};
