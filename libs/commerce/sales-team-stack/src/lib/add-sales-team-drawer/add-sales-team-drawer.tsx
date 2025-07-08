import React from 'react';
import { Drawer } from '@mui/material';
import { AddSalesTeamDrawerHeader } from './add-sales-team-drawer-header';
import './add-sales-team-drawer.scss';
import { AddSalesMemberDetails } from './add-sales-member-details';
import { AddSalesMemberRole } from './add-sales-member-role';
import { AddSalesMemberFooter } from './add-sales-member-footer';
import { useAddSalesTeamDrawer } from './hooks/use-add-sales-team-drawer';

interface AddSalesTeamDrawerProps {
  open: boolean;
  setOpen: () => void;
}

export const AddSalesTeamDrawer: React.FC<AddSalesTeamDrawerProps> = ({
  open,
  setOpen,
}) => {
  const {
    teamMemberOptions,
    addSalesTeamDetails,
    updateSalesTeamDetails,
    teamMemberDataValidation,
    submitForm,
  } = useAddSalesTeamDrawer(setOpen);
  return (
    <Drawer
      open={open}
      onClose={() => {
        setOpen();
      }}
      anchor="right"
      PaperProps={{
        sx: {
          maxWidth: '430px',
          minWidth: '430px',
          overflowX: 'hidden',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          backgroundColor: '#ecf0f4',
        },
      }}
      id="chat-drawer-root"
      disableEscapeKeyDown
    >
      <AddSalesTeamDrawerHeader setOpen={setOpen} />
      <AddSalesMemberDetails
        addSalesTeamDetails={addSalesTeamDetails}
        updateSalesTeamDetails={updateSalesTeamDetails}
        teamMemberDataValidation={teamMemberDataValidation}
      />
      <AddSalesMemberRole
        teamMemberOptions={teamMemberOptions}
        addSalesTeamDetails={addSalesTeamDetails}
        updateSalesTeamDetails={updateSalesTeamDetails}
        teamMemberDataValidation={teamMemberDataValidation}
      />
      <AddSalesMemberFooter submitForm={submitForm} />
    </Drawer>
  );
};
