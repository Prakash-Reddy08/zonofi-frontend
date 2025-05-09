import { Drawer, Fade, Box } from '@mui/material';
import React from 'react';
import { useCustomerAttributesDrawer } from './hooks/use-customer-attributes-drawer';
import { CustomFieldsDrawer } from './custom-fields-drawer';
import { AddNewCustomFieldsDrawer } from './add-new-custom-fields-drawer';

interface CustomAttributesDrawerProps {
  drawerOpen: boolean;
  onCloseDrawer: () => void;
}

export const CustomerAttributesDrawer: React.FC<
  CustomAttributesDrawerProps
> = ({ drawerOpen, onCloseDrawer }) => {
  const {
    displayListDrawer,
    onOpenAddNew,
    onCloseAddNew,
    editDetails,
    setEditDetails,
    setDisplayListDrawer,
  } = useCustomerAttributesDrawer();
  return (
    <Drawer
      open={drawerOpen}
      onClose={onCloseDrawer}
      anchor="right"
      PaperProps={{
        sx: {
          width: '30%',
          overflowX: 'hidden',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      {displayListDrawer ? (
        <CustomFieldsDrawer
          displayListDrawer={displayListDrawer}
          onCloseDrawer={onCloseDrawer}
          onAddNewClick={onOpenAddNew}
          setEditDetails={setEditDetails}
          setDisplayListDrawer={setDisplayListDrawer}
        />
      ) : (
        <AddNewCustomFieldsDrawer
          onCloseDrawer={onCloseAddNew}
          editDetails={editDetails}
        />
      )}
    </Drawer>
  );
};
