import { Drawer } from '@mui/material';
import React from 'react';
import { CustomFieldsTabForm, TestComponent } from './common';
import './custom-fields-tab.scss';

export const CustomFieldsTab: React.FC = () => {
  return (
    <Drawer
      open={true}
      onClose={() => {}}
      anchor="right"
      PaperProps={{
        sx: {
          width: '30%',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
    >
      <div className="custom-fields-tab">
        <CustomFieldsTabForm />
        <TestComponent />
      </div>
    </Drawer>
  );
};
