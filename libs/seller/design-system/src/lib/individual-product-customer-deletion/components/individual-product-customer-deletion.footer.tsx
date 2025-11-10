import { DeleteStatusEnum } from '@zonofi/seller-rtk-store';
import { globalStyles } from '@zonofi/shared';
import { GetString, ZoButton } from '@zonofi/zo-components';
import React, { useState } from 'react';
import { DeleteModal } from '../delete-modal/delete-modal';
import Icon from 'react-native-easy-icon';

interface IndividualProductCustomerDeletionFooterProps {
  selectedIds: any[];
  setSelectedIds: (va: any[]) => void;
  updatePreview: () => void;
  type: DeleteStatusEnum;
  deleteCustomers: () => void;
  close?: boolean;
  closeAction?: () => void;
}

export const IndividualProductCustomerDeletionFooter = ({
  selectedIds,
  setSelectedIds,
  updatePreview,
  deleteCustomers,
  type,
  close = false,
  closeAction,
}: IndividualProductCustomerDeletionFooterProps) => {
  const [openDeleteModal, setDeleteModal] = useState<boolean>(false);
  console.log(type, 'return the type');
  const [isHovered, setIsHovered] = useState(false);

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
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: '16px',
          marginRight: '55px',
        }}
      >
        {type === DeleteStatusEnum.INDIVIDUALCUSTOMER ||
        type === DeleteStatusEnum.INDIVIDUALPRODUCT ? (
          <ZoButton
            label={'Preview & Delete'}
            onClick={() => {
              updatePreview();
            }}
            style={{ width: '141px' }}
          />
        ) : (
          <ZoButton
            label={'Delete'}
            onClick={() => {
              setDeleteModal(true);
            }}
            style={{ width: '200px', backgroundColor: '#DD360C' }}
          />
        )}
        {close && (
          <button
            className="close-btn btn"
            style={{
              // marginRight: '16%',
              width: '44px',
              height: '44px',
              borderRadius: '4px',
              backgroundColor: isHovered ? '#e8f4fb' : 'transparent',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.2s ease',
            }}
            onClick={() => {
              console.log('Close clicked');
              closeAction?.();
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Close{' '} */}
            {/* <Icon name="close" type="antdesign" size={30} color="#fff" /> */}
            <Icon
              name="close"
              type="antdesign"
              size={30}
              color={isHovered ? '#32A7E8' : '#fff'}
            />
          </button>
        )}
      </div>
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
