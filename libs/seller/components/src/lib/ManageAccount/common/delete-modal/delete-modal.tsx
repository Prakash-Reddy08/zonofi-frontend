import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import React, { useState } from 'react';
import './delete-modal.scss';
import { PNGS } from '../../../Assets';

interface DeleteModalProps {
  type: string;
  onDeleteClick: () => void;
  onClose: () => void;
  isLoading: boolean;
}

export const DeleteModal: React.FC<DeleteModalProps> = ({
  type,
  onClose,
  onDeleteClick,
  isLoading,
}) => {
  const [inputVal, setInputVal] = useState<string>();
  const [inputError, setInputError] = useState<{
    isError: boolean;
    errorMsg: string;
  }>({ isError: false, errorMsg: '' });
  const deleteTexts = {
    TRANSACTIONS: 'Transactions',
    CUSTOMERS: 'Customers',
    PRODUCTS: 'Products',
    TRAILCUSTOMERS: 'Trial Customers',
    ALLCUSTOMERS: 'All Customers',
    ALLPRODUCTS: 'All Products',
    TRAILPRODUCTS: 'Trial Products',
    ALLDATA: 'All Data',
    CHANNELDATA: 'Threads Conversations',
  };
  return (
    <div className="delete-modal-wrapper primary-font-regular">
      <div className="delete-modal">
        <img src={PNGS.TrashCan} alt="" className="delete-modal-image" />
        <div className="delete-modal-text">
          <div className="delete-modal-text">
            <span className="delete-modal-text-heading primary-font-semibold">{`Delete ${deleteTexts[type]}`}</span>
            <span className="delete-modal-text-subheading">
              {`Deleting this ${deleteTexts[
                type
              ].toLowerCase()} will permanently`}{' '}
              {`remove it from your account.`}
              <br /> {`This cannot be undone.`}
            </span>
          </div>
        </div>
        <div className="delete-modal-input">
          <span className="delete-modal-input-text">
            {`Type in`}{' '}
            <span className="primary-font-semibold">{`"Delete ${deleteTexts[type]}"`}</span>{' '}
            {'to confirm'}
          </span>
          <ZoInputText
            name={''}
            onBlur={() => {}}
            inputFieldProps={{
              onChange: (e) => {
                const value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                setInputVal(value);
              },
              style: {
                textAlign: 'center',
              },
            }}
            error={inputError.isError}
            helperText={inputError.errorMsg}
            placeholder={`Delete ${deleteTexts[type]}`}
          />
        </div>

        <div className="delete-modal-buttons">
          <ZoButton
            onClick={onClose}
            label={'Cancel'}
            className="delete-modal-buttons-cancel"
            disabled={isLoading}
          />
          <ZoButton
            onClick={() => {
              if (inputVal === `Delete ${deleteTexts[type]}`) {
                onDeleteClick();
                setInputError({
                  isError: false,
                  errorMsg: '',
                });
              } else {
                setInputError({
                  isError: true,
                  errorMsg: 'Characters are not matching',
                });
              }
            }}
            isLoading={isLoading}
            label={'Confirm & Delete'}
            className="delete-modal-buttons-delete"
          />
        </div>
      </div>
    </div>
  );
};
