import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable } from '@zonofi/shared';
import React from 'react';
import { useCustomersList } from '../hooks/useCustomersList';

export const CustomersList: React.FC = () => {
  const { columns } = useCustomersList();
  return (
    <div className="campaign-products-list">
      <CustomHeader
        left={['heading']}
        right={['search', 'filter', 'break', 'pagination']}
        heading={{ text: 'Customers', fontSize: 14 }}
        pagination={{
          startRecord: 0,
          endRecord: 0,
          totalRecords: 0,
          setPageNo: () => {},
          pageNo: 0,
          lastPage: 0, //Math.ceil(priceListResonse?.data?.totalRecords / pageSize),
          setPageSize: () => {},
          pageSize: 0,
        }}
        search={{
          placeholderText: 'Search by Firm Name',
        }}
      />
      <AllInclusiveTable
        columns={columns}
        data={[]}
        overrideCellWidth={true}
        customStyles={{
          borderTop: '1px solid #EEEFF2',
          borderBottom: '1px solid #EEEFF2',
        }}
      />
    </div>
  );
};
