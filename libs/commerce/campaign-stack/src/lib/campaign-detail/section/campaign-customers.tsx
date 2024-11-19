import { CustomHeader } from '@zonofi/seller-design-system';
import { GetString } from '@zonofi/zo-components';
import React, { useState } from 'react';
import { useCustomersList } from '../hooks/useCustomersList';
import { CampaignCustomerList } from '../views/campaign-customer-list';
import {
  CustomFilters,
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';

interface CampaignCustomersProps {
  setSelectedTab: React.Dispatch<React.SetStateAction<string>>;
  selectedTab: string;
  tabs: {
    tabName: string;
    tabIcon: any;
  }[];
  onAddCustomers: () => void;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  setPageNo: React.Dispatch<React.SetStateAction<number>>;
  pageSize: number;
  pageNo: number;
  columns: any;
  columnData: any;
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  onCancelSearch: () => void;
  handleKeyEnter: () => void;
  isLoading: boolean;
  isError: boolean;
  customerIds: string[];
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
  totalRecords,
  handleKeyEnter,
  onCancelSearch,
  isLoading,
  isError,
  customerIds,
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
                padding: '15.4px 8px',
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
        right={['search', 'other', 'add', 'break', 'pagination']}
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
        iconSize={25}
        search={{
          searchActiveScreen: 'campaignCustomers',
          handleKeyEnter: handleKeyEnter,
          onCancelSearch: onCancelSearch,
          width: 278,
          borderColor: '#32A7E8',
          placeholderText: 'Search by firm, contact name',
        }}
        extraJSXElements={[
          <CustomFilters
            multiSelection={true}
            options={[
              { id: '0', text: 'Impressions', imgUrl: SHARED_SVGS.ViewIcon },
              { id: '1', text: 'Engaged', imgUrl: SHARED_SVGS.Click },
              { id: '2', text: 'Ordered', imgUrl: SHARED_SVGS.OrderIcon_ },
            ]}
            secondaryOptions={[
              { id: '0', text: 'Success', imgUrl: SHARED_SVGS.RightBlue },
              { id: '1', text: 'Number error', imgUrl: SHARED_SVGS.ErrorIcon },
              { id: '2', text: 'Setup error', imgUrl: SHARED_SVGS.ErrorIcon },
              {
                id: '3',
                text: 'Rate limit hit',
                imgUrl: SHARED_SVGS.ErrorIcon,
              },
            ]}
            // searchInputOptions={[
            //   {

            //   }
            // ]}
            filterType={'search'}
            secondaryHeader={'SENT'}
            setSelectedIds={() => {}}
            selectedIds={[]}
            searchInput={{
              isSearchIncludes: true,
            }}
            textWithImage={true}
            tabs={{
              tabItems: [{ tabName: 'Status' }, { tabName: 'Others' }],
              selectedTab: 0,
              tabButtonStyle: {},
              setSelectedTab: () => {},
            }}
          />,
        ]}
      />

      {isLoading ? (
        <div>
          <TableSkeleton columnCount={5} />
        </div>
      ) : customerIds?.length === 0 || isError ? (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColAlCenterJcCenter,
          }}
        >
          <img
            src={SHARED_SVGS.NoResults}
            style={{ height: 180, width: 180 }}
          />
          <GetString
            text={'No Results Found'}
            fontStyle={'semibold'}
            fontColor={'#626F86'}
            style={{
              textAlign: 'center',
            }}
          />
        </div>
      ) : (
        <CampaignCustomerList columns={columns} columnData={columnData} />
      )}
    </div>
  );
};
