import { CustomHeader } from '@zonofi/seller-design-system';
import { GetString } from '@zonofi/zo-components';
import React, { useState } from 'react';
import { useCustomersList } from '../hooks/useCustomersList';
import { CampaignCustomerList } from '../views/campaign-customer-list';

export const CustomerProductList: React.FC = () => {
  const tabs = ['Cusotmers'];
  const [selectedTab, setSelectedTab] = useState('Cusotmers');
  const { columns, pageNo, pageSize, setPageNo, setPageSize } =
    useCustomersList();

  const customHeading = () => {
    return (
      <div style={{ display: 'flex' }}>
        {tabs.map((tab) => (
          <GetString
            text={tab}
            fontStyle={tab === selectedTab ? 'semibold' : 'regular'}
            fontColor={tab === selectedTab ? '#2C9AD9' : '#626F86'}
            onClick={() => setSelectedTab(tab)}
            style={{
              cursor: 'pointer',
              padding: '12px 16px',
              borderBottom: tab === selectedTab ? '2px solid #2C9AD9' : '',
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="customer-products-list">
      <CustomHeader
        left={['heading']}
        right={['search', 'break', 'pagination']}
        customHeading={customHeading()}
        pagination={{
          startRecord: 0,
          endRecord: 0,
          totalRecords: 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: 0, //Math.ceil((customersListResponse?.data?.totalCount || 0) / pageSize),
          setPageSize: setPageSize,
          pageSize: pageSize,
        }}
        search={{}}
      />
      <CampaignCustomerList columns={columns} columnData={[]} />
    </div>
  );
};
