import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './add-sales-team-drawer.scss';

interface AddSalesTeamDrawerHeaderProps {
  openMemberDrawer: {
    open: boolean;
    drawer: string;
  };
  setOpen: () => void;
}

export const AddSalesTeamDrawerHeader: React.FC<
  AddSalesTeamDrawerHeaderProps
> = ({ openMemberDrawer, setOpen }) => {
  return (
    <div className="add-sales-team-member-header-container">
      <span className="add-sales-team-member-header-container-title primary-font-semibold">
        {openMemberDrawer?.drawer === 'New' ? 'Add Member' : 'Edit Member'}
      </span>

      <SHARED_SVGS.CloseGrey
        onClick={setOpen}
        className="add-sales-team-member-header-container-close"
      />
    </div>
  );
};
