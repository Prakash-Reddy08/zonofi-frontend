import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import React from 'react';
import { AllInclusiveTable, TableSkeleton } from '@zonofi/shared';
import { DrawerWrapper } from 'libs/communication/chats-stack/src/lib/chat-action-drawer/drawer-wrapper';
import { DrawerWrapperNew } from '@zonofi/zo-components';
import { CampaignActionType, CustomerData } from '@zonofi/seller-rtk-store';
import { CampaignHeader } from '../sections/header';

interface SearchSelectCustomeersDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  columns: any;
  customersListResponse: any;
  setPageNo: React.Dispatch<React.SetStateAction<number>>;
  pageNo: number;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  ListInputItemOptions: any;
  TreeInputItemOptions: any;
  StringInputItemOptions: any;
  getCustomerData: (customerList: CustomerData[]) => any[];
}

export const SearchSelectCustomersDrawer: React.FC<
  SearchSelectCustomeersDrawerProps
> = ({
  drawerOpen,
  onClose,
  columns,
  customersListResponse,
  setPageNo,
  pageNo,
  pageSize,
  setPageSize,
  ListInputItemOptions,
  TreeInputItemOptions,
  StringInputItemOptions,
  getCustomerData,
}) => {
  return (
    <DrawerWrapperNew
      width="auto"
      open={drawerOpen}
      onClose={onClose}
      variant="default"
    >
      <div className="campaign-customer-upload-drawer campaign-customer-upload-drawer">
        <div
          style={{
            height: 60,
            backgroundColor: '#fff',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 18,
            paddingRight: 18,
          }}
        >
          <CustomHeader
            left={['heading']}
            right={['search', 'filter', 'break', 'pagination']}
            heading={{
              text: 'Search and select customers',
              fontSize: 14,
            }}
            subHeading={{
              text: 'Search customers and add to the campaign ',
              fontSize: 12,
            }}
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
        </div>

        <AppliedSmartFilterView />
        <div style={{ margin: '12px 16px', height: '90%'  }}>
          {customersListResponse?.isLoading ? (
            <div style={{ flex: 1, display: 'flex' }}>
              <TableSkeleton columnCount={3} />
            </div>
          ) : customersListResponse?.data?.customers?.length === 0 ? (
            <EmptyView header={'Customer not found'} image={''} />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getCustomerData(
                customersListResponse?.data?.customers ?? []
              )}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
              }}
            />
          )}
        </div>
      </div>
    </DrawerWrapperNew>
  );
};
