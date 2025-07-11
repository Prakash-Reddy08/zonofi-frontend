import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { GetString } from '@zonofi/zo-components';
import React from 'react';
import {
  AllInclusiveTable,
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import {
  CustomFilters,
  CustomTextInputItems,
  CustomListInputItems,
} from '@zonofi/seller-design-system';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import {
  StringInputItemOptions,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';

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
  textInputsItems: CustomTextInputItems[];
  listInputItems: CustomListInputItems[];
  filterTab: number;
  setFilterTab: React.Dispatch<React.SetStateAction<number>>;
  isRefreshing: boolean;
  isDownloadLoading: boolean;
  downloadCampaignCustomer: () => void;
  openCampaignDrawer: boolean;
  rowIndexToRowSpanCount: Map<number, number>;
  rowToColIndexToRender: Map<number, number[]>;
  selectedIds: string[];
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
  rowIndexToRowSpanCount,
  rowToColIndexToRender,
  startRecord,
  endRecord,
  totalRecords,
  handleKeyEnter,
  onCancelSearch,
  isLoading,
  isError,
  customerIds,
  listInputItems,
  textInputsItems,
  filterTab,
  setFilterTab,
  isRefreshing,
  isDownloadLoading,
  downloadCampaignCustomer,
  openCampaignDrawer,
  selectedIds,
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

  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const renderDownlodAction = () => {
    return (
      <button
        className="download-button"
        onClick={() => {
          downloadCampaignCustomer();
        }}
        style={{
          ...globalStyles.mR10,
          ...globalStyles.mL2,
        }}
      >
        <CustomSvg
          svg={SHARED_SVGS.DownloadComponent}
          height={16}
          width={16}
          colors={{
            fill: '#fff',
          }}
        />
        <GetString
          text={isDownloadLoading ? 'Please Wait...' : 'Download'}
          fontStyle={'semibold'}
          fontColor={'#FFFFFF'}
          fontSize="14px"
        />
      </button>
    );
  };

  return (
    <div className="customer-products-list">
      <CustomHeader
        left={['heading']}
        right={[
          'search',
          'other',
          //@ts-ignore
          ...(isUserPermittedToEditCampaign ? ['add'] : []),
          //@ts-ignore
          'action',
          //@ts-ignore
          'break',
          //@ts-ignore
          'pagination',
        ]}
        customHeight={60}
        heading={{ text: 'Customers', fontSize: 16 }}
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
        actionJsxElement={renderDownlodAction()}
        extraJSXElements={[
          <CustomFilters
            listInputItems={listInputItems}
            textInputItems={textInputsItems}
            tabs={{
              tabItems: [
                {
                  tabName: 'Status',
                  tabIds: [ListInputItemOptions.messageStatus],
                },
                {
                  tabName: 'Customer Segments',
                  tabIds: [ListInputItemOptions.customerSegments],
                },
                {
                  tabName: 'Others',
                  tabIds: [StringInputItemOptions.customerCode],
                },
              ],
            }}
          />,
        ]}
      />
      {!openCampaignDrawer && <AppliedSmartFilterView />}
      {isLoading || isRefreshing ? (
        <div style={{ width: '100%', display: 'flex' }}>
          <TableSkeleton columnCount={7} />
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
        <div
          style={{
            ...(customerIds && customerIds?.length > 0
              ? { ...globalStyles.mB40 }
              : {}),
          }}
        >
          <AllInclusiveTable
            columns={columns}
            data={columnData || []}
            overrideCellWidth={true}
            columnIndicesAllowedToBeSpanned={[0, 1, 2, 8]}
            rowIndexToRowSpanCount={rowIndexToRowSpanCount}
            rowToColIndexToRender={rowToColIndexToRender}
            cellStyles={{
              verticalAlign: 'top',
              paddingTop: '12px',
              borderBottom: '1px solid #F0F0F0',
              backgroundColor: '#FCFCFC',
            }}
            wrapperClassName={'tour-campaign-customer-list'}
          />
        </div>
      )}
    </div>
  );
};
