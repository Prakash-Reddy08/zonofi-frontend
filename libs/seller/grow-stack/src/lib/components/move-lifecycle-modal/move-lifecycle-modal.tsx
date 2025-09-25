import Dialog from '@mui/material/Dialog';
import { SHARED_GIFS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';
import './move-lifecycle-modal.scss';

interface MoveLifecycleModalProps {
  open: boolean;
  onClose: () => void;
  onMoveClick: () => void;
  oldGroup: string;
  newGroup: string;
  isLoading?: boolean;
  isAddToGroup?: boolean;
}

export const MoveLifecycleModal: React.FC<MoveLifecycleModalProps> = ({
  open,
  onClose,
  onMoveClick,
  oldGroup,
  newGroup,
  isLoading,
  isAddToGroup,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderRadius: '8px',
        },
      }}
    >
      <div className="move-lifecycle-modal">
        <img
          src={SHARED_GIFS.MoveLifecycleGroupGif}
          alt=""
          className="move-lifecycle-modal-image"
        />
        <div className="move-lifecycle-modal-text">
          <span className="move-lifecycle-modal-text-heading primary-font-semibold">
            {isAddToGroup
              ? 'Add Customer To Lifecycle Group'
              : 'Move Customer Lifecycle Group'}
          </span>
          {isAddToGroup ? (
            <span className="move-lifecycle-modal-text-description primary-font-regular">
              Are you sure you want to add Customer to{' '}
              <span className="group-name primary-font-semibold">
                {newGroup}
              </span>{' '}
            </span>
          ) : (
            <span className="move-lifecycle-modal-text-description primary-font-regular">
              Are you sure you want to move customer from <br />
              <span className="group-name primary-font-semibold">
                {oldGroup}
              </span>{' '}
              to{' '}
              <span className="group-name primary-font-semibold">
                {newGroup}
              </span>{' '}
              group?
            </span>
          )}
        </div>
        <div className="move-lifecycle-modal-buttons">
          <ZoButton
            onClick={onClose}
            label={'Cancel'}
            className="move-lifecycle-modal-buttons-cancel"
          />
          <ZoButton
            onClick={onMoveClick}
            label={isAddToGroup ? 'Add' : 'Move'}
            className="move-lifecycle-modal-buttons-move"
            isLoading={isLoading}
          />
        </div>
      </div>
    </Dialog>
  );
};
