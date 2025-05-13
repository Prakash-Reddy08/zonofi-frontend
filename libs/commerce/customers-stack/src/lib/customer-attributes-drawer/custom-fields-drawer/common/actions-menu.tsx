import { Tooltip } from '@mui/material';
import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

interface ActionsMenuProps {
  onEditClick: () => void;
  onDeleteClick: () => void;
}
export const ActionsMenu: React.FC<ActionsMenuProps> = ({
  onEditClick,
  onDeleteClick,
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
          onClick={onDeleteClick}
        />
      </Tooltip>
    </div>
  );
};
