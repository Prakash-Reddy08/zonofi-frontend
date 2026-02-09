import React from 'react';
import { Drawer } from '@mui/material';
import { AddSalesTeamDrawerHeader } from './add-sales-team-drawer-header';
import './add-sales-team-drawer.scss';
import { AddSalesMemberDetails } from './add-sales-member-details';
import { AddSalesMemberRole } from './add-sales-member-role';
import { AddSalesMemberFooter } from './add-sales-member-footer';
import { useAddSalesTeamDrawer } from './hooks/use-add-sales-team-drawer';
import { SalesTeamDetailsList } from './interface';

interface AddSalesTeamDrawerProps {
  openMemberDrawer: {
    open: boolean;
    drawer: 'New' | 'Edit';
  };
  setOpen: () => void;
  addSalesTeamDetails: SalesTeamDetailsList;
  setAddSalesTeamDetails: (addSalesTeamDetails: SalesTeamDetailsList) => void;
  action?: string;
}

export const AddSalesTeamDrawer: React.FC<AddSalesTeamDrawerProps> = ({
  openMemberDrawer,
  setOpen,
  addSalesTeamDetails,
  setAddSalesTeamDetails,
  action = 'commerce',
}) => {
  const {
    teamMemberOptions,
    updateSalesTeamDetails,
    teamMemberDataValidation,
    updateTeamMemberDataValidation,
    submitForm,
    digitMaxCount,
    teamMemberType,
  } = useAddSalesTeamDrawer(
    setOpen,
    addSalesTeamDetails,
    setAddSalesTeamDetails,
    action
  );
  return (
    <Drawer
      open={openMemberDrawer?.open}
      onClose={() => {
        setOpen();
        updateTeamMemberDataValidation();
      }}
      anchor="right"
      PaperProps={{
        sx: {
          maxWidth: '430px',
          minWidth: '430px',
          overflowX: 'hidden',
          // zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          backgroundColor: '#ecf0f4',
        },
      }}
      // id="chat-drawer-root"
      disableEscapeKeyDown
    >
      <AddSalesTeamDrawerHeader
        setOpen={setOpen}
        openMemberDrawer={openMemberDrawer}
      />
      <AddSalesMemberDetails
        addSalesTeamDetails={addSalesTeamDetails}
        openMemberDrawer={openMemberDrawer}
        updateSalesTeamDetails={updateSalesTeamDetails}
        teamMemberDataValidation={teamMemberDataValidation}
        digitMaxCount={digitMaxCount}
      />
      <AddSalesMemberRole
        teamMemberOptions={teamMemberOptions}
        teamMemberType={teamMemberType}
        addSalesTeamDetails={addSalesTeamDetails}
        updateSalesTeamDetails={updateSalesTeamDetails}
        teamMemberDataValidation={teamMemberDataValidation}
        action={action}
      />
      <AddSalesMemberFooter
        submitForm={submitForm}
        setOpen={setOpen}
        drawerType={openMemberDrawer?.drawer}
      />
    </Drawer>
  );
};
