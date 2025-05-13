import { Drawer, Fade, Box } from '@mui/material';
import React from 'react';
import { useCustomerAttributesDrawer } from './hooks/use-customer-attributes-drawer';
import { CustomFieldsDrawer } from './custom-fields-drawer';
import { AddNewCustomFieldsDrawer } from './add-new-custom-fields-drawer';
import { ZoToast } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';

interface CustomAttributesDrawerProps {
  drawerOpen: boolean;
  onCloseDrawer: () => void;
}

export const CustomerAttributesDrawer: React.FC<
  CustomAttributesDrawerProps
> = ({ drawerOpen, onCloseDrawer }) => {
  const {
    toastObj,
    setToastObj,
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
      onClose={() => {
        onCloseDrawer();
        setDisplayListDrawer(true);
      }}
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
          onCloseAddNew={onCloseAddNew}
          onCloseDrawer={() => {
            onCloseDrawer();
            setDisplayListDrawer(true);
          }}
          editDetails={editDetails}
          setToastObj={setToastObj}
        />
      )}
      <ZoToast
        displayToast={toastObj.displayToast}
        toastMessage={toastObj.toastMessage}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
      />
    </Drawer>
  );
};
