import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import React, { useState } from 'react';
import './delete-modal.scss';
import { SHARED_PNGS } from '@zonofi/shared';

interface DeleteModalProps {
  selectedCount: number;
  text: string;
  onDeleteClick: () => void;
  onClose: () => void;
  isLoading?: boolean;
}

export const DeleteModal: React.FC<DeleteModalProps> = ({
  selectedCount,
  text,
  onClose,
  onDeleteClick,
  isLoading,
}) => {
  const [inputVal, setInputVal] = useState<string>();
  const [inputError, setInputError] = useState<{
    isError: boolean;
    errorMsg: string;
  }>({ isError: false, errorMsg: '' });
  const lowerCaseText = text?.toLocaleLowerCase();

  return (
    <div className="delete-modal-wrapper primary-font-regular">
      <div className="delete-modal">
        <img
          src={SHARED_PNGS.DeleteFolder}
          alt=""
          className="delete-modal-image"
        />
        <div className="delete-modal-text">
          <div className="delete-modal-text">
            <span className="delete-modal-text-heading primary-font-semibold">{`Delete ${selectedCount} ${lowerCaseText}`}</span>
            <span className="delete-modal-text-subheading">
              {`Deleting the selected ${lowerCaseText} will permanently`}{' '}
              {`remove it from your account.`}
              <br /> {`This cannot be undone.`}
            </span>
          </div>
        </div>
        <div className="delete-modal-input">
          <span className="delete-modal-input-text">
            {`Type in`}{' '}
            <span className="primary-font-semibold">{`"Delete selected ${lowerCaseText}"`}</span>{' '}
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
            placeholder={`Type here`}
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
              if (inputVal === `Delete selected ${lowerCaseText}`) {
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
            variant="ghostDanger"
            isLoading={isLoading}
            label={'Confirm & Delete'}
            className="delete-modal-buttons-delete"
          />
        </div>
      </div>
    </div>
  );
};
