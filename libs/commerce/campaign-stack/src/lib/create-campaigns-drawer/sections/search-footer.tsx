import React from 'react';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DualButton, GetString, ZoSelect } from '@zonofi/zo-components';
import _ from 'lodash';

interface CustomerSearchFooterProps {
  selectedIds: string[];
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;

}

export const CustomerSearchFooter: React.FC<CustomerSearchFooterProps> = ({
  selectedIds,
  setSelectedIds
}) => {
  const isContinueDisabled =
    _.isEmpty(selectedIds);
  return (
    <div className="campaign-customer-upload-drawer-footer">
      <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
        <GetString
          text={
            'Select a column from file and select a column of ZoTok to map the customer data'
          }
          fontColor="#fff"
          fontSize="12px"
          style={{ ...globalStyles.mT10 }}
        />
      </div>
      <DualButton
        primary={{
          text: `${'Continue to Map Customers'}`,
          onClick: () => {
            mapCustomers();
          },
          disabled: isParseLoading || isContinueDisabled ? true : false,
          backgroundColor: isContinueDisabled ? '#999' : '#32A7E8',
          borderRadius: '4px',
          height: '43px',
          isLoading: isParseLoading,
          loadingText: 'Mapping Customers...'
        }}
        buttonStyles={{
          ...globalStyles.mT20
        }}
        showArrow={true}
      />
    </div>
  );
};
