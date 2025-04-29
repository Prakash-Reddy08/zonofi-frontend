import {
  CustomHeader,
  CustomFilters,
  CustomListInputItems,
  CustomTextInputItems,
  AppliedSmartFilterView,
} from '@zonofi/seller-design-system';
import { GetString } from '@zonofi/zo-components';
import React, { useState } from 'react';
import { useProductsList } from '../hooks/useProductsList';
import { CampaignProductList } from '../views/campaign-product-list';
import {
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import {
  ListInputItemOptions,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';

interface CampaignProductsProps {
  setSelectedTab: React.Dispatch<React.SetStateAction<string>>;
  selectedTab: string;
  tabs: {
    tabName: string;
    tabIcon: any;
  }[];
  onAddProducts: () => void;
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
  productIds: string[];
  textInputsItems: CustomTextInputItems[];
  listInputItems: CustomListInputItems[];
  isRefreshing: boolean;
}

export const CampaignProducts: React.FC<CampaignProductsProps> = ({
  setSelectedTab,
  selectedTab,
  tabs,
  onAddProducts,
  columns,
  pageNo,
  pageSize,
  setPageNo,
  setPageSize,
  columnData,
  startRecord,
  endRecord,
  totalRecords,
  onCancelSearch,
  handleKeyEnter,
  isLoading,
  isError,
  productIds,
  textInputsItems,
  listInputItems,
  isRefreshing,
}) => {
  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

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
        left={[]}
        right={[
          'search',
          'other',
          //@ts-ignore
          ...(isUserPermittedToEditCampaign ? ['add'] : []),
          //@ts-ignore
          'break',
          //@ts-ignore
          'pagination',
        ]}
        heading={{ text: 'Products', fontSize: 16 }}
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
        iconSize={25}
        search={{
          handleKeyEnter: handleKeyEnter,
          onCancelSearch: onCancelSearch,
          width: 278,
          borderColor: '#32A7E8',
          placeholderText: 'Search by Sku, product name',
          searchActiveScreen: 'campaignProducts',
        }}
        onAddAction={onAddProducts}
        extraJSXElements={[
          <CustomFilters
            listInputItems={listInputItems}
            textInputItems={textInputsItems}
            tabs={{
              tabItems: [
                {
                  tabName: 'Divisions',
                  tabIds: [ListInputItemOptions.divisions],
                },
                {
                  tabName: 'Categories',
                  tabIds: [ListInputItemOptions.categories],
                },
                {
                  tabName: 'Others',
                  tabIds: [StringInputItemOptions.skuCode],
                },
              ],
            }}
          />,
        ]}
      />
      <AppliedSmartFilterView />
      {isLoading || isRefreshing ? (
        <div style={{ width: '100%', display: 'flex', flex: 1 }}>
          <TableSkeleton columnCount={7} />
        </div>
      ) : productIds?.length === 0 || isError ? (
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
        <div
          style={{
            ...(productIds && productIds?.length > 0
              ? { ...globalStyles.mB40 }
              : {}),
          }}
        >
          <CampaignProductList columns={columns} columnData={columnData} />
        </div>
      )}
    </div>
  );
};
