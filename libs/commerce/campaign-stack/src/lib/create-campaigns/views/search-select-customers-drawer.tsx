import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
  SelectItemTag,
} from '@zonofi/seller-design-system';
import React from 'react';
import {
  AllInclusiveTable,
  Avatar,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import { DrawerWrapperNew, GetStatus, GetString } from '@zonofi/zo-components';
import {
  CustomerData,
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { CustomerSearchFooter } from '../sections/customer-search-footer';
import { SVGS } from '@zonofi/commerce-design-system';
import './search-select-customers-drawer.scss';
interface SearchSelectCustomeersDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  columns: any;
  selectedAllCustomers?: boolean;
  customersListResponse: any;
  setPageNo: React.Dispatch<React.SetStateAction<number>>;
  pageNo: number;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  assignedCustomerIds?: string[];
  getStatus: (status: number | undefined) => {
    text: string;
    bgColor: string;
    fontColor: string;
  };
  onChange: (key: string, val: any) => void;
  customersIds: string[];
  searchAddCustomers: () => void;
  isMappingLoading: boolean;
  onSearchSelectEnter: () => void;
  handleSearchSelectCancelSearch: () => void;
  isSearchAddCustomersLoading: boolean;
  onClearSelection?: (onClearSelection: boolean) => void;
  updateIntoSelectedPage?: (id: string) => void;
}

export const SearchSelectCustomersDrawer: React.FC<
  SearchSelectCustomeersDrawerProps
> = ({
  drawerOpen,
  onClose,
  columns,
  customersListResponse,
  updateIntoSelectedPage,
  setPageNo,
  pageNo,
  pageSize,
  setPageSize,
  assignedCustomerIds,
  getStatus,
  onChange,
  customersIds,
  searchAddCustomers,
  isMappingLoading,
  onSearchSelectEnter,
  handleSearchSelectCancelSearch,
  isSearchAddCustomersLoading,
  selectedAllCustomers,
  onClearSelection,
}) => {
  const newCustomerIds = customersIds;

  const getCustomerData = (customerList: CustomerData[]) => {
    return customerList?.map((item) => ({
      firmName: {
        title: (
          <div className="campaign-customer-list-avatar-name">
            <Avatar size={32} title={item.companyName} cfa={true} />
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
            >
              <GetString text={item.companyName || 'NA'} fontColor="#000" />
              <GetString
                text={`${item.name} | ${item.phone ? `+${item.phone}` : ''}`}
                fontColor="#8C8C8C"
                fontSize="12px"
              />
            </div>
          </div>
        ),
        image: (
          <img
            src={
              selectedAllCustomers
                ? SVGS.Checked
                : assignedCustomerIds?.includes(item.id)
                  ? SHARED_SVGS.ChechBoxGreySVG
                  : item?.isActive === 0
                    ? SHARED_SVGS.NeutralGrey
                    : customersIds?.includes(item.id)
                      ? SVGS.Checked
                      : SVGS.DefaultCheck
            }
            width={'15px'}
            height={'15px'}
            style={{
              paddingLeft: '4px',
              paddingRight: '12px',
              cursor:
                assignedCustomerIds?.includes(item.id) || item?.isActive === 0
                  ? 'default'
                  : 'pointer',
            }}
            onClick={() => {
              if (selectedAllCustomers) {
                updateIntoSelectedPage && updateIntoSelectedPage(item.id);
              } else {
                if (
                  !assignedCustomerIds?.includes(item.id) &&
                  item?.isActive === 1
                ) {
                  customersIds?.some((id) => item.id === id)
                    ? onChange(
                        'draftCustomerIds',
                        customersIds?.filter((x) => x !== item?.id)
                      )
                    : onChange('draftCustomerIds', [...customersIds, item?.id]);
                }
              }
            }}
          />
        ),
      },
      status: (
        <GetStatus
          text={getStatus(item.isActive).text}
          bgColor={getStatus(item.isActive).bgColor}
          fontColor={getStatus(item.isActive).fontColor}
        />
      ),
      city: item?.cityName || '-',
      pincode: item?.postalCode || '-',
    }));

    return [];
  };

  const renderColseIcon = () => (
    <div
      className="create-campaign-drawer-header-coin-close-btn"
      style={{ ...globalStyles.mR14 }}
    >
      <img
        src={SHARED_SVGS?.CloseCrossIcon}
        onClick={() => onClose()}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
      />
    </div>
  );

  return (
    <DrawerWrapperNew
      width="auto"
      open={drawerOpen}
      onClose={onClose}
      variant="default"
    >
      <div className="search-select-customer-drawer">
        <div
          style={{
            height: 60,
            backgroundColor: '#fff',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 16,
            paddingRight: 16,
          }}
        >
          <CustomHeader
            left={['action', 'heading']}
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
            actionJsxElement={renderColseIcon()}
            // SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
            search={{
              searchActiveScreen: 'campaignAddCustomers',
              placeholderText: 'Search by Firm Name',
              handleKeyEnter: onSearchSelectEnter,
              showEnterIcon: true,
              onCancelSearch: handleSearchSelectCancelSearch,
            }}
            SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.cfa,
                ListInputItemOptions.divisions,
                // ListInputItemOptions.groups,
                ListInputItemOptions.customerStatus,
              ],
              treeInputItemOptions: [
                TreeInputItemOptions.threadRoutes,
                TreeInputItemOptions.threadSegments,
                TreeInputItemOptions.threadCustomerLifeCycleGroups,
                TreeInputItemOptions.threadDynamicSegments,
              ],
              stringInputItemOptions: [
                StringInputItemOptions.customerCode,
                StringInputItemOptions.mobileNumber,
              ],
            }}
          />
        </div>

        <AppliedSmartFilterView />
        {((newCustomerIds?.length ?? 0) > 0 || selectedAllCustomers) && (
          <SelectItemTag
            totalCount={customersListResponse?.data?.totalCount}
            count={newCustomerIds?.length ?? 0}
            text={
              selectedAllCustomers
                ? 'customers are selected.'
                : 'customer on this page are selected.'
            }
            variant={'customers'}
            isSelectedAll={selectedAllCustomers}
            onClearAction={() => {
              if (selectedAllCustomers) {
                onClearSelection && onClearSelection(true);
              } else {
                onClearSelection && onClearSelection(false);
              }
            }}
          />
        )}

        <div
          style={{
            margin: '12px 16px',
            flex: 1,
            ...globalStyles.displayFlex,
            ...globalStyles.flexColumn,
            overflow: 'hidden',
            backgroundColor: '#FFF',
          }}
        >
          {isSearchAddCustomersLoading ? (
            <div style={{ flex: 1, display: 'flex', minHeight: '100%' }}>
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
              wrapperClassName={'fixActionColumn custom-table'}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
              }}
            />
          )}
        </div>
        <CustomerSearchFooter
          selectedIds={customersIds ?? []}
          setSelectedIds={(ids) => {
            onChange('draftCustomerIds', ids);
          }}
          selectedAllCustomers={selectedAllCustomers}
          searchAddCustomers={searchAddCustomers}
          isMappingLoading={isMappingLoading}
          onClearSelection={onClearSelection}
          assignedCustomerIds={assignedCustomerIds ?? []}
        />
      </div>
    </DrawerWrapperNew>
  );
};
