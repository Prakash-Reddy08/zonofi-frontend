import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

interface AddSalesMemberFooterProps {
  submitForm: () => void;
  setOpen: () => void;
  drawerType: 'New' | 'Edit';
}

export const AddSalesMemberFooter: React.FC<AddSalesMemberFooterProps> = ({
  submitForm,
  setOpen,
  drawerType,
}) => {
  console.log(drawerType, 'return the drawerType');
  return (
    <div
      className="form-actions"
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '1rem',
        paddingLeft: '24px',
        paddingRight: '24px',
        borderTop: '1px solid #e5e7eb',
        display: 'flex',
        justifyContent: 'space-around',
        zIndex: 99,
        margin: 0,
        width: '100%',
        boxSizing: 'border-box',
        backgroundColor: '#132c45',
      }}
    >
      <div style={{ width: '48%' }}>
        <ZoButton
          className="font-semiBold"
          style={{ width: '100%' }}
          label="Cancel"
          variant="secondaryDanger"
          size="medium"
          shape="squared"
          startIcon={<SHARED_SVGS.CloseRedIcon width={16} height={16} />}
          onClick={() => {
            setOpen();
          }}
        />
      </div>
      <div style={{ position: 'relative', flex: 1, width: '48%' }}>
        <ZoButton
          className="customer-details-add-customer-button font-semiBold"
          style={{ width: '100%' }}
          label={drawerType === 'New' ? 'Add Member' : 'Edit Member'}
          variant="primary"
          size="medium"
          shape="squared"
          onClick={() => {
            submitForm();
          }}
        />
      </div>
    </div>
  );
};
