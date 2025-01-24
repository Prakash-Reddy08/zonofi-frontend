import React from 'react';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DualButton, GetString, ZoSelect } from '@zonofi/zo-components';
import _ from 'lodash';

interface CustomerSearchFooterProps {
  selectedIds: string[];
  searchAddCustomers: () => void;
  isMappingLoading: boolean;
}

export const CustomerSearchFooter: React.FC<CustomerSearchFooterProps> = ({
  selectedIds,
  searchAddCustomers,
  isMappingLoading
}) => {
  const isContinueDisabled =
    _.isEmpty(selectedIds);
  return (
    <div className="search-select-customer-drawer-footer">
      <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
        <GetString
          text={
            `${selectedIds?.length} Customers Selected`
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
