import React from 'react';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DualButton, GetString, ZoSelect } from '@zonofi/zo-components';
import _ from 'lodash';
import {
  dispatch,
  getIsTourActive,
  updateActiveTourTooltipIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface CustomerSearchFooterProps {
  selectedIds: string[];
  setSelectedIds: (va: string[]) => void;
  searchAddCustomers: () => void;
  assignedCustomerIds: string[];
  isMappingLoading: boolean;
}

export const CustomerSearchFooter: React.FC<CustomerSearchFooterProps> = ({
  selectedIds,
  searchAddCustomers,
  setSelectedIds,
  isMappingLoading,
  assignedCustomerIds,
}) => {
  const isTourActive = useAppSelector(getIsTourActive);
  const isContinueDisabled = _.isEmpty(selectedIds);
  const newCustomerIds = selectedIds?.filter(
    (id) => !assignedCustomerIds?.includes(id),
  );
  return (
    <div className="search-select-customer-drawer-footer">
      <div
        style={{ ...globalStyles.displayFlex, ...globalStyles.flexRowAlCenter }}
      >
        <GetString
          text={`${newCustomerIds?.length} Customers Selected`}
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
          text: 'Publish',
          onClick: () => {
            if (isTourActive) {
              dispatch(updateActiveTourTooltipIndex(14));
            }
            searchAddCustomers();
          },
          disabled: isMappingLoading || isContinueDisabled ? true : false,
          backgroundColor: isContinueDisabled ? '#999' : '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          isLoading: isMappingLoading,
          loadingText: 'Pulishing to Customers...',
          showArrow: true,
        }}
      />
    </div>
  );
};
