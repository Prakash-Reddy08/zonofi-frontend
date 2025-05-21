import React from 'react';
import {  globalStyles } from '@zonofi/shared';
import { DualButton, GetString, } from '@zonofi/zo-components';
import _ from 'lodash';
import './customer-group-footer.scss'

interface CustomerGroupFooterProps {
  selectedIds: string[];
  setSelectedIds: (va: string[]) => void;
  createCustomers: () => void;

}

export const CustomerGroupFooter: React.FC<CustomerGroupFooterProps> = ({
  selectedIds,
  createCustomers,
  setSelectedIds,
}) => {
  const isContinueDisabled = _.isEmpty(selectedIds);
  return (
    <div className="whatsapp-sync-customer-group-footer">
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        <GetString
          text={`${selectedIds?.length} Customers Selected`}
          fontColor="#fff"
          fontSize="12px"
        />
        {selectedIds?.length > 0 ? (
          <div
            onClick={() => {
              setSelectedIds([]);
            }}
            style={{ ...globalStyles.mL16, cursor: 'ponter' }}
          >
            <GetString
              text={'Clear Selection'}
              fontColor="#DD360C"
              fontSize="14px"
              fontStyle="regular"
              style={{
                cursor: 'pointer',
              }}
            />
          </div>
        ) : null}
      </div>
      <DualButton
        primary={{
          text: 'Create Customers',
          onClick: () => {
            createCustomers();
          },
          disabled: isContinueDisabled ? true : false,
          backgroundColor: isContinueDisabled ? '#999' : '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          isLoading: false,
          loadingText: 'Mapping Customers...',
          showArrow: true,
          styles: {
            marginRight: '50px'
          }
        }}
      />
    </div>
  );
};
