import {
  CustomHeader,
  CustomFilters,
  CustomListInputItems,
  CustomTextInputItems,
  AppliedSmartFilterView,
  HeaderFeatures,
} from '@zonofi/seller-design-system';
import { GetString } from '@zonofi/zo-components';
import React from 'react';
import { CampaignProductList } from '../views/campaign-product-list';
import { SHARED_SVGS, TableSkeleton, globalStyles } from '@zonofi/shared';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import { CreateCampaignDropdown } from '../../create-campaigns/views/create-campaign-dropdown';
import { DetailsDrawerData } from '../hooks/useCampaignDetail';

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
  setDetailsDrawerData?: React.Dispatch<
    React.SetStateAction<DetailsDrawerData>
  >;
}

export const CampaignProducts: React.FC<CampaignProductsProps> = ({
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
  setDetailsDrawerData,
}) => {
  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  return (
    <div className="customer-products-list">
      <div style={{ ...globalStyles.pL16, ...globalStyles.pR16 }}>
        <CustomHeader
          left={['heading']}
          right={[
            'search',
            'other',
            ...((isUserPermittedToEditCampaign
              ? ['action']
              : []) as HeaderFeatures[]),
            'break',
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
            placeholderText: 'Search by Sku,  product name',
            searchActiveScreen: 'campaignProducts',
          }}
          actionJsxElement={
            <div style={{ ...globalStyles.mR8, ...globalStyles.mL8 }}>
              <CreateCampaignDropdown
                selectAndSearchClick={(bool) => {
                  setDetailsDrawerData &&
                    setDetailsDrawerData((prevState: any) => ({
                      ...prevState,
                      openProductsDrawer: true,
                    }));
                  onAddProducts();
                }}
                type={'Product'}
                isButton={true}
              />
            </div>
          }
          // onAddAction={onAddProducts}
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
      </div>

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
            flex: 1,
            display: 'flex',
            overflow: 'hidden',
          }}
        >
          <CampaignProductList columns={columns} columnData={columnData} />
        </div>
      )}
    </div>
  );
};
