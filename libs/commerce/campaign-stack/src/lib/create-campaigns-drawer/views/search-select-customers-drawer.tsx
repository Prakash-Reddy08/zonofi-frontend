import { AppliedSmartFilterView, CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import React from 'react';
import { SearchSelectCustomersHeader } from './search-select-customers-header';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import { DrawerWrapper } from 'libs/communication/chats-stack/src/lib/chat-action-drawer/drawer-wrapper';
import { DrawerWrapperNew } from '@zonofi/zo-components';

interface SearchSelectCustomeersDrawerProps {
  drawerOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  columns: any;
  data: any;
  customersListResponse: any;
  setPageNo: React.Dispatch<React.SetStateAction<number>>;
  pageNo: number;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  ListInputItemOptions: any;
  TreeInputItemOptions: any;
  StringInputItemOptions: any;
}

export const SearchSelectCustomersDrawer: React.FC<SearchSelectCustomeersDrawerProps> = ({
  drawerOpen,
  onOpen,
  onClose,
  columns,
  data,
  customersListResponse,
  setPageNo,
  pageNo,
  pageSize,
  setPageSize,
  ListInputItemOptions,
  TreeInputItemOptions,
  StringInputItemOptions
}) => {

  return (
    <DrawerWrapper
      width='838px'
      open={drawerOpen}
      onClose={onClose}
    >
      <div className="campaign-products-list">
        <CustomHeader
          left={['heading']}
          right={['search', 'filter', 'break', 'pagination']}
          heading={{ text: 'Select Customers', fontSize: 14 }}
          pagination={{
            startRecord: customersListResponse?.data?.startRecord || 0,
            endRecord: customersListResponse?.data?.endRecord || 0,
            totalRecords: customersListResponse?.data?.totalCount || 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              (customersListResponse?.data?.totalCount || 0) / pageSize
            ),
            setPageSize: setPageSize,
            pageSize: pageSize,
          }}
          // SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
          search={{
            searchActiveScreen: 'campaignAddCustomers',
            placeholderText: 'Search by Firm Name',
          }}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.divisions,
              // ListInputItemOptions.groups,
              ListInputItemOptions.customerStatus,
              ListInputItemOptions.onboardingStatus,
            ],
            treeInputItemOptions: [
              TreeInputItemOptions.threadRoutes,
              TreeInputItemOptions.threadSegments,
            ],
            stringInputItemOptions: [
              StringInputItemOptions.customerCode,
              StringInputItemOptions.mobileNumber,
            ],
          }}
        />
        <AppliedSmartFilterView />
        {customersListResponse.isLoading ? (
          <div style={{ flex: 1, display: 'flex' }}>
            <TableSkeleton columnCount={3} />
          </div>
        ) : customersListResponse.data?.customers?.length === 0 ? (
          <EmptyView header={'Customer not found'} image={''} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={data || []}
            overrideCellWidth={true}
            customStyles={{
              borderTop: '1px solid #EEEFF2',
              borderBottom: '1px solid #EEEFF2',
            }}
          />
        )}
      </div>
    </DrawerWrapper>
  )
}