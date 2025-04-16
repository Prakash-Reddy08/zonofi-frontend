import React from 'react';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DualButton, GetString, ZoSelect } from '@zonofi/zo-components';
import _ from 'lodash';

interface CustomerSearchFooterProps {
  selectedIds: string[];
  searchAddCustomers: () => void;
  assignedCustomerIds: string[];
  isMappingLoading: boolean;
}

export const CustomerSearchFooter: React.FC<CustomerSearchFooterProps> = ({
  selectedIds,
  searchAddCustomers,
  isMappingLoading,
  assignedCustomerIds
}) => {
  const isContinueDisabled =
    _.isEmpty(selectedIds);
    const newCustomerIds = selectedIds?.filter(
      (id) => !assignedCustomerIds?.includes(id)
    );  
  return (
    <div className="search-select-customer-drawer-footer">
      <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
        <GetString
          text={
            `${newCustomerIds?.length} Customers Selected`
          }
          fontColor="#fff"
          fontSize="12px"
        />
      </div>
      <DualButton
        primary={{
          text: 'Add to Selected List',
          onClick: () => {
            searchAddCustomers();
          },
          disabled: isMappingLoading || isContinueDisabled ? true : false,
          backgroundColor: isContinueDisabled ? '#999' : '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          isLoading: isMappingLoading,
          loadingText: 'Mapping Customers...'
        }}
        showArrow={true}
      />
    </div>
  );
};
