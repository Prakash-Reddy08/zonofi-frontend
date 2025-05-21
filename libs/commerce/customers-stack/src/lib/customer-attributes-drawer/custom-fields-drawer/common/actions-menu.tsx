import { Tooltip } from '@mui/material';
import { CustomPopUp, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

interface ActionsMenuProps {
  id: string;
  index: number;
  onEditClick: () => void;
  onDeleteClick: () => void;
  deleteAttribute: (id: string) => void;
  deletePopupIndex: number;
  onCloseDeletePopup: () => void;
}
export const ActionsMenu: React.FC<ActionsMenuProps> = ({
  id,
  index,
  onEditClick,
  onDeleteClick,
  deleteAttribute,
  deletePopupIndex,
  onCloseDeletePopup,
}) => {
  return (
    <div className="actions-menu">
      <Tooltip title={'Edit Field'}>
        <img
          src={SHARED_SVGS.EditPencilBlack}
          alt=""
          className="actions-menu-edit"
          onClick={onEditClick}
        />
      </Tooltip>
      <Tooltip title={'Delete Field'}>
        <img
          src={SHARED_SVGS.DeleteIconRed}
          alt=""
          className="actions-menu-delete"
          onClick={() => {
            deleteAttribute(id);
          }}
        />
      </Tooltip>
      {/* <div className="actions-menu-delete">
        <CustomPopUp
          open={index === deletePopupIndex}
          icon={
            <Tooltip title={'Delete Field'}>
              <img
                src={SHARED_SVGS.DeleteIconRed}
                alt=""
                className="actions-menu-delete-icon"
                onClick={onDeleteClick}
              />
            </Tooltip>
          }
          event={'click'}
          content={
            <div className="actions-menu-delete-popup">
              <span className="actions-menu-delete-popup-text primary-font-semibold">
                Are you sure you want to delete?
              </span>
              <div className="actions-menu-delete-popup-buttons">
                <span
                  className="cancel-button primary-font-semibold"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCloseDeletePopup();
                  }}
                >
                  Cancel
                </span>
                <span
                  className="delete-button primary-font-semibold"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteAttribute(id);
                  }}
                >
                  Delete
                </span>
              </div>
            </div>
          }
        />
        {/* {index === deletePopupIndex && (
          <div className="actions-menu-delete-popup">
            <span className="actions-menu-delete-popup-text primary-font-semibold">
              Are you sure you want to delete?
            </span>
            <div className="actions-menu-delete-popup-buttons">
              <span
                className="cancel-button primary-font-semibold"
                onClick={(e) => {
                  e.stopPropagation();
                  onCloseDeletePopup();
                }}
              >
                Cancel
              </span>
              <span
                className="delete-button primary-font-semibold"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteAttribute(id);
                }}
              >
                Delete
              </span>
            </div>
          </div>
        )}
      </div> */}
    </div>
  );
};
