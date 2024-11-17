import { CustomHeader } from '@zonofi/seller-design-system';
import { GetString } from '@zonofi/zo-components';
import React, { useState } from 'react';
import { useCustomersList } from '../hooks/useCustomersList';
import { CampaignCustomerList } from '../views/campaign-customer-list';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';

interface CampaignCustomersProps {
  setSelectedTab: React.Dispatch<React.SetStateAction<string>>
  selectedTab: string;
  tabs: {
    tabName: string;
    tabIcon: any;
  }[];
  onAddCustomers: () => void;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  setPageNo: React.Dispatch<React.SetStateAction<number>>
  pageSize: number;
  pageNo: number;
  columns: any;
  columnData: any
  startRecord: number;
  endRecord: number;
  totalRecords: number;
}

export const CampaignCustomers: React.FC<CampaignCustomersProps> = ({
  setSelectedTab,
  selectedTab,
  tabs,
  onAddCustomers,
  columns, 
  pageNo, 
  pageSize, 
  setPageNo, 
  setPageSize, 
  columnData,
  startRecord,
  endRecord,
  totalRecords
}) => {
  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };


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
        right={['add', 'break', 'pagination']}
        customHeading={customHeading()}
        customHeight={60}
        pagination={{
          startRecord: startRecord,
          endRecord: endRecord,
          totalRecords: totalRecords,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(totalRecords / pageSize),
          pageSize: pageSize,
          setPageSize: onSelectPage,
        }}
        onAddAction={onAddCustomers}
        search={{

        }}
      />
      <CampaignCustomerList columns={columns} columnData={columnData} />
    </div>
  );
};
