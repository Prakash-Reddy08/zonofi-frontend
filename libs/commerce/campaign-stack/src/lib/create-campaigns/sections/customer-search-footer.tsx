import React from 'react';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DualButton, GetString, ZoSelect } from '@zonofi/zo-components';
import _ from 'lodash';

interface CustomerSearchFooterProps {
  selectedIds: string[];
  setSelectedIds: (va: string[]) => void;
  searchAddCustomers: () => void;
  assignedCustomerIds: string[];
  isMappingLoading: boolean;
  selectedAllCustomers?: boolean;
  onClearSelection?: (status: boolean) => void;
}

export const CustomerSearchFooter: React.FC<CustomerSearchFooterProps> = ({
  selectedIds,
  searchAddCustomers,
  setSelectedIds,
  selectedAllCustomers,
  isMappingLoading,
  assignedCustomerIds,
  onClearSelection,
}) => {
  const isContinueDisabled = _.isEmpty(selectedIds) && !selectedAllCustomers;
  const newCustomerIds = selectedIds?.filter(
    (id) => !assignedCustomerIds?.includes(id)
  );
  return (
    <div className="search-select-customer-drawer-footer">
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        <GetString
          text={`${
            selectedAllCustomers ? 'All' : newCustomerIds?.length
          } Customers Selected`}
          fontColor="#fff"
          fontSize="12px"
        />
        {selectedIds?.length > 0 || selectedAllCustomers ? (
          <div
            onClick={() => {
              setSelectedIds([]);
              onClearSelection && onClearSelection(true);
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
          text: 'Add to campaign',
          onClick: () => {
            searchAddCustomers();
          },
          disabled: isMappingLoading || isContinueDisabled ? true : false,
          backgroundColor: isContinueDisabled ? '#999' : '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          isLoading: isMappingLoading,
          loadingText: 'Mapping Customers...',
          showArrow: true,
        }}
      />
    </div>
  );
};
