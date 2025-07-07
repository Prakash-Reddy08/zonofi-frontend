import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './add-sales-team-drawer.scss';

interface AddSalesTeamDrawerHeaderProps {
  setOpen: () => void;
}

export const AddSalesTeamDrawerHeader: React.FC<
  AddSalesTeamDrawerHeaderProps
> = ({ setOpen }) => {
  return (
    <div className="add-sales-team-member-header-container">
      <span className="add-sales-team-member-header-container-title primary-font-semibold">
        Add Member
      </span>

      <SHARED_SVGS.CloseGrey
        onClick={setOpen}
        className="add-sales-team-member-header-container-close"
      />
    </div>
  );
};
