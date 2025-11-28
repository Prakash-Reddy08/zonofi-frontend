import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import React from 'react';
import {
  AllInclusiveTable,
  LightTooltip,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import {
  DrawerWrapperNew,
  GetString,
  ZoCustomerDetails,
} from '@zonofi/zo-components';
import {
  CustomerData,
  ListInputItemOptions,
  PriceListState,
  SiftScreenEnum,
  StringInputItemOptions,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { CustomerSearchFooter } from './customer-search-footer';
import './search-select-customers-drawer.scss';
interface SearchSelectCustomersDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  columns: any;
  customerData: {
    data: CustomerData[];
    isLoading: boolean;
    isError: boolean;
  };
  setPageNo: (val: number) => void;
  pageNo: number;
  pageSize: number;
  setPageSize: (val: number) => void;
  onChange: (key: string, val: any) => void;
  searchAddCustomers: () => void;
  isMappingLoading: boolean;
  onSearchSelectEnter: () => void;
  handleSearchSelectCancelSearch: () => void;
  priceListData: PriceListState;
  startRecord: number;
  endRecord: number;
  totalCount: number;
}

export const SearchSelectCustomersDrawer: React.FC<
  SearchSelectCustomersDrawerProps
> = ({
  drawerOpen,
  onClose,
  columns,
  customerData,
  setPageNo,
  pageNo,
  pageSize,
  setPageSize,
  onChange,
  searchAddCustomers,
  isMappingLoading,
  onSearchSelectEnter,
  handleSearchSelectCancelSearch,
  priceListData,
  startRecord,
  endRecord,
  totalCount,
}) => {
  const getCustomerData = (customerList: CustomerData[]) => {
    return customerList?.map((item, index) => {
      const isLocked = item?.isActive === 0;
      return {
        firmName: {
          title: (
            <ZoCustomerDetails
              customer={{
                id: item?.id,
                companyName:
                  item?.companyName && item?.companyName?.length > 26 ? (
                    <LightTooltip
                      title={item?.companyName ?? '-'}
                      placement="bottom"
                    >
                      <GetString
                        text={
                          item?.companyName?.length > 26
                            ? `${item?.companyName?.slice(0, 26)}...`
                            : (item?.companyName ?? '-')
                        }
                        fontColor="#262626"
                      />
                    </LightTooltip>
                  ) : (
                    (item?.companyName ?? '-')
                  ),
                customerName: item?.name || 'N/A',
                mobileNumber: item?.phone || '+XXXXX XXXXX',
                address: '',
                invitationNotSent: item?.status === 'N',
                invitationSent: item?.status === 'P',
                newEntry: item?.status === 'M',
                isLocked: item?.isActive === 0,
              }}
              index={index}
              onClick={() => {}}
            />
          ),
          image: (
            <img
              src={
                isLocked
                  ? SHARED_SVGS.ChechBoxGreySVG
                  : priceListData?.customerIds?.some((id) => item.id === id)
                    ? SHARED_SVGS.CheckBoxBlueSVG
                    : SHARED_SVGS.UncheckedBox
              }
              width={'15px'}
              height={'15px'}
              style={{
                paddingLeft: '4px',
                paddingRight: '12px',
                cursor: isLocked ? 'default' : 'pointer',
              }}
              onClick={() => {
                if (!isLocked) {
                  if (
                    priceListData?.customerIds?.some((id) => item.id === id)
                  ) {
                    onChange(
                      'customerIds',
                      priceListData?.customerIds?.filter((x) => x !== item?.id)
                    );
                    onChange(
                      'draftCustomerData',
                      priceListData?.draftCustomerData?.filter(
                        (x) => x.id !== item?.id
                      )
                    );
                  } else {
                    onChange('customerIds', [
                      ...(priceListData?.customerIds
                        ? priceListData?.customerIds
                        : []),
                      item.id,
                    ]);
                    onChange('draftCustomerData', [
                      ...(priceListData?.draftCustomerData
                        ? priceListData?.draftCustomerData
                        : []),
                      {
                        id: item?.id,
                        customerName: item?.name ?? '',
                        customerCode: item?.customerCode ?? '',
                        firmName: item?.companyName ?? '',
                        phoneNumber: item?.phone ?? '',
                      },
                    ]);
                  }
                }
              }}
              alt=""
            />
          ),
        },
        customerCode:
          item?.distributorCode && item?.distributorCode?.length > 32 ? (
            <LightTooltip
              title={item?.distributorCode ?? '-'}
              placement="bottom"
            >
              <GetString
                text={
                  item?.distributorCode?.length > 26
                    ? `${item?.distributorCode?.slice(0, 26)}...`
                    : (item?.distributorCode ?? '-')
                }
                fontColor="#262626"
              />
            </LightTooltip>
          ) : (
            (item?.distributorCode ?? '-')
          ),
        action: null,
      };
    });
  };

  const renderColseIcon = () => (
    <div
      className="create-campaign-drawer-header-coin-close-btn"
      style={{ ...globalStyles.mR14 }}
    >
      <img
        src={SHARED_SVGS.CrossIcon}
        onClick={() => onClose()}
        style={{ width: '20px', height: '20px', cursor: 'pointer' }}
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
              text: 'Search customers and add to the priceList ',
              fontSize: 12,
            }}
            pagination={{
              startRecord: startRecord || 0,
              endRecord: endRecord || 0,
              totalRecords: totalCount || 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil((totalCount || 0) / pageSize),
              setPageSize: setPageSize,
              pageSize: pageSize,
            }}
            actionJsxElement={renderColseIcon()}
            // SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
            search={{
              searchActiveScreen: 'addPriceListCustomers',
              placeholderText: 'Search by Firm Name',
              handleKeyEnter: onSearchSelectEnter,
              showEnterIcon: true,
              onCancelSearch: handleSearchSelectCancelSearch,
            }}
            SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.divisions,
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
          {customerData?.isLoading ? (
            <div style={{ flex: 1, display: 'flex', minHeight: '100%' }}>
              <TableSkeleton columnCount={3} />
            </div>
          ) : customerData?.data?.length === 0 ? (
            <EmptyView header={'Customer not found'} image={''} />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getCustomerData(customerData?.data ?? [])}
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
          selectedIds={priceListData?.customerIds ?? []}
          setSelectedIds={(ids) => {
            onChange('customerIds', ids);
          }}
          searchAddCustomers={searchAddCustomers}
          isMappingLoading={isMappingLoading}
          assignedCustomerIds={[]}
        />
      </div>
    </DrawerWrapperNew>
  );
};
