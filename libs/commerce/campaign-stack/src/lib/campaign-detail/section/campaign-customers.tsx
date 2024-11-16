import { CustomHeader } from '@zonofi/seller-design-system';
import { GetString } from '@zonofi/zo-components';
import React, { useState } from 'react';
import { useCustomersList } from '../hooks/useCustomersList';
import { CampaignCustomerList } from '../views/campaign-customer-list';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';

export const CampaignCustomers: React.FC = () => {
  const tabs = [
    {
      tabName: 'Customers',
      tabIcon: SHARED_SVGS.CustomersIcon,
    },
    {
      tabName: 'Products',
      tabIcon: SHARED_SVGS.ProductIcon,
    },
  ];
  const [selectedTab, setSelectedTab] = useState('Customers');
  const { columns, pageNo, pageSize, setPageNo, setPageSize, columnData } =
    useCustomersList();

  const customHeading = () => {
    return (
      <div style={{ display: 'flex' }}>
        {tabs.map((tab) => (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              ...globalStyles.pL16,
            }}
          >
            <CustomSvg
              svg={tab.tabIcon}
              height={16}
              width={16}
              colors={{
                fill: selectedTab === tab?.tabName ? '#32A7E8' : '#000000',
              }}
            />
            <GetString
              text={tab?.tabName}
              fontStyle={'bold'}
              fontColor={tab.tabName === selectedTab ? '#2C9AD9' : '#626F86'}
              onClick={() => setSelectedTab(tab?.tabName)}
              style={{
                cursor: 'pointer',
                padding: '19.9px 8px',
                borderBottom:
                  tab?.tabName === selectedTab ? '2px solid #2C9AD9' : '',
              }}
            />
          </div>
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
        customHeight={60}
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
      <CampaignCustomerList columns={columns} columnData={columnData} />
    </div>
  );
};
