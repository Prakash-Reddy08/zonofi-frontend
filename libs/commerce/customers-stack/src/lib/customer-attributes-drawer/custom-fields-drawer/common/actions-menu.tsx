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
        <SHARED_SVGS.DeleteIcon
          color="#DD360C"
          className="actions-menu-delete"
          onClick={() => {
            deleteAttribute(id);
          }}
        />
      </Tooltip>
    </div>
  );
};
