import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable } from '@zonofi/shared';
import { ERPDataSyncCustomersConfig } from '../configs/customers';
import { ERPData } from '../model';
import { useReactTableCell } from '@zonofi/seller-utilities';

interface CustomersProps {
  erpData: ERPData;
}

export const Customers: React.FC<CustomersProps> = ({ erpData }) => {
  const columns = useReactTableCell(
    ERPDataSyncCustomersConfig,
    () => {},
    '',
    () => {},
    ''
  );
  const getData = () => {
    return erpData?.customers?.map((item, index) => {
      return {
        sNo: index + 1,
        updateData: 'Hello',
        firmName: 'Hello',
        customerId: 'Hello',
        phone: 'Hello',
        name: 'Hello',
        gst: 'Hello',
        mappingStatus: 'Hello',
      };
    });
  };
  return (
    <>
      <div className="erp-sync-preview-custom-header">
        <CustomHeader
          customHeight={50}
          left={['heading']}
          right={[]}
          heading={{
            text: 'Customers',
          }}
          subHeading={{
            text: 'Please map these below customers with the Zotok customers for synchronization and better experience.',
          }}
        />
      </div>
      <AllInclusiveTable
        columns={columns}
        data={getData() || []}
        wrapperClassName={'fixActionColumn'}
      />
    </>
  );
};
