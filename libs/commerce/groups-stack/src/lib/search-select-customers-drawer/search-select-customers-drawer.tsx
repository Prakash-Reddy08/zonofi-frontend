import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import React, { useEffect } from 'react';
import {
  AllInclusiveTable,
  Avatar,
  Chips,
  ChipsListItem,
  CustomSvg,
  Hoverable,
  SHARED_SVGS,
  TableSkeleton,
  Tooltip,
  globalStyles,
} from '@zonofi/shared';
import {
  DrawerWrapperNew,
  GetStatus,
  GetString,
  ZoCustomerDetails,
} from '@zonofi/zo-components';
import {
  CustomerData,
  CustomerGroupType,
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { CustomerSearchFooter } from './customer-search-footer';
import './search-select-customers-drawer.scss';
import { titleTruncate } from '@zonofi/common';
import { Button } from '@mui/material';
import { height } from '@mui/system';
interface SearchSelectCustomeersDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  columns: any;
  customersListResponse: any;
  setPageNo: React.Dispatch<React.SetStateAction<number>>;
  pageNo: number;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  customerIds?: string[];
  customersIds: string[];
  searchAddCustomers: () => void;
  isMappingLoading: boolean;
  onSearchSelectEnter: () => void;
  handleSearchSelectCancelSearch: () => void;
  isSearchAddCustomersLoading: boolean;
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  onAddGroupMember: (payload: { customerIds: string[] }) => void;
  selectedCustomerGroupType: CustomerGroupType;
  selectedMember: {
    id: string;
    emojiId: string;
    name: string;
  };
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
  customerIds,
  setSelectedIds,
  customersIds,
  searchAddCustomers,
  isMappingLoading,
  onSearchSelectEnter,
  handleSearchSelectCancelSearch,
  isSearchAddCustomersLoading,
  selectedCustomerGroupType,
  onAddGroupMember,
  selectedMember,
}) => {
  useEffect(() => {
    if (drawerOpen) {
      setSelectedIds([]);
    }
  }, [drawerOpen]);

  const formatAddress = (obj: any) => {
    let addr: any = {};
    try {
      addr = JSON.parse(obj.physicalAddress || '{}');
    } catch (e) {
      console.warn('Invalid physicalAddress JSON:', e);
    }

    const parts = [];
    if (addr?.address1) parts.push(addr?.address1);
    if (addr?.address2) parts.push(addr?.address2);
    if (obj?.cityName) parts.push(obj?.cityName);
    if (obj?.postalCode) {
      // take first 5 chars of postalCode
      parts?.push(obj?.postalCode?.toString().substring(0, 5));
    }

    return parts?.join(', ');
  };
  const getCustomerData = (customerList: CustomerData[]) => {
    return customerList?.map((item, index) => {
      const segmentsChips: ChipsListItem[] =
        item?.customer_segment && item?.customer_segment.length > 0
          ? item.customer_segment.map((segment) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: segment.name,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];

      const routeChips: ChipsListItem[] =
        item?.routes && item?.routes.length > 0
          ? item.routes.map((segment) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: segment.name,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];
      const groupChips: ChipsListItem[] =
        item?.customerLifeCycleGroups &&
        item?.customerLifeCycleGroups?.length > 0
          ? item.customerLifeCycleGroups?.map((group) => ({
              emoji: group?.emojiId,
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: group?.name,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];
      const address = formatAddress({
        physicalAddress: item?.physicalAddress,
        postalCode: item?.postalCode,
        cityName: item?.cityName,
      });

      return {
        customerName: {
          title: (
            <div className="campaign-customer-list-avatar-name">
              <Avatar size={32} title={item.companyName} cfa={true} />
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
              >
                <GetString text={item.companyName || 'NA'} fontColor="#000" />
                <GetString
                  text={`${item.name} | ${
                    item.phone ? item.phone.slice(3) : ''
                  }`}
                  fontColor="#8C8C8C"
                  fontSize="12px"
                />
              </div>
            </div>
          ),
          image: (
            <img
              src={
                customerIds?.includes(item.id) ||
                (selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' &&
                  item?.customerLifeCycleGroups?.length > 0)
                  ? SHARED_SVGS.ChechBoxGreySVG
                  : item?.isActive === 0
                  ? SHARED_SVGS.NeutralGrey
                  : customersIds?.includes(item.id)
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.UncheckedBox
              }
              alt=""
              width={'15px'}
              height={'15px'}
              style={{
                paddingRight: '12px',
                cursor:
                  customerIds?.includes(item.id) ||
                  item?.isActive === 0 ||
                  (selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' &&
                    item?.customerLifeCycleGroups?.length > 0)
                    ? 'default'
                    : 'pointer',
              }}
              onClick={() => {
                if (
                  !customerIds?.includes(item.id) &&
                  item?.isActive === 1 &&
                  !(
                    selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' &&
                    item?.customerLifeCycleGroups?.length > 0
                  )
                ) {
                  customersIds?.some((id) => item.id === id)
                    ? setSelectedIds(
                        customersIds?.filter((x) => x !== item?.id)
                      )
                    : setSelectedIds([...customersIds, item?.id]);
                }
              }}
            />
          ),
        },
        customerCode: (
          <Tooltip
            title={item?.distributorCode}
            componentsProps={{
              tooltip: {
                sx: {
                  fontSize: '12px',
                  padding: '5px 10px',
                },
              },
            }}
          >
            <GetString text={titleTruncate(item?.distributorCode ?? '', 24)} />
          </Tooltip>
        ),
        routes: <Chips tags={routeChips} limit={2} />,
        segments: (
          <div
            style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}
          >
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
                gap: 4,
              }}
            >
              <GetString text={'S:'} fontColor="#8C8C8C" fontSize="8px" />
              <Chips tags={segmentsChips} limit={2} />
            </div>
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
                gap: 4,
              }}
            >
              <GetString text={'LC:'} fontColor="#8C8C8C" fontSize="8px" />
              <Chips tags={groupChips} limit={2} />
            </div>
          </div>
        ),
        address:
          address?.length > 39 ? (
            <Tooltip
              title={address}
              componentsProps={{
                tooltip: {
                  sx: {
                    fontSize: '12px',
                    padding: '5px 10px',
                  },
                },
              }}
            >
              <GetString text={titleTruncate(address ?? '', 40)} />
            </Tooltip>
          ) : (
            <GetString text={address} />
          ),
        actions: (
          <Button
            variant="outlined"
            startIcon={
              <SHARED_SVGS.AddCircleUnfilled
                color={
                  item?.isActive === 0 ||
                  customersIds?.includes(item?.id) ||
                  (selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' &&
                    item?.customerLifeCycleGroups?.length > 0)
                    ? '#8C8C8C'
                    : '#33a7e8'
                }
                width={20}
                height={20}
              />
            }
            disabled={
              item?.isActive === 0 ||
              customersIds?.includes(item?.id) ||
              (selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' &&
                item?.customerLifeCycleGroups?.length > 0)
            }
            onClick={() => [
              onAddGroupMember({
                customerIds: [item?.id],
              }),
            ]}
            endIcon={null}
            sx={{
              color:
                item?.isActive === 0 ||
                customersIds?.includes(item?.id) ||
                (selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' &&
                  item?.customerLifeCycleGroups?.length > 0)
                  ? '#8C8C8C'
                  : '#33A7E8',
              textTransform: 'none',
              backgroundColor: 'transparent',
              borderColor: 'transparent',
              '&:hover': {
                backgroundColor:
                  item?.isActive === 0 ||
                  customersIds?.includes(item?.id) ||
                  (selectedCustomerGroupType === 'CUSTOMER_LIFE_CYCLE' &&
                    item?.customerLifeCycleGroups?.length > 0)
                    ? 'transparent'
                    : '#e0f2fe',
                borderColor: '#33A7E8',
              },
              fontSize: {
                xs: 14,
                sm: 14,
                md: 14,
                lg: 14,
                xl: 16,
              },
            }}
          >
            <span className="primary-font-semibold">Add</span>
          </Button>
        ),
      };
    });
  };

  const renderColseIcon = () => (
    <Hoverable>
      {(isHovered) => (
        <div
          className="search-assign-customer-drawer-close-icon"
          style={{ backgroundColor: isHovered ? '#ebf6fd' : 'transparent' }}
          onClick={() => {
            onClose && onClose();
          }}
        >
          <CustomSvg
            svg={SHARED_SVGS.CrossIconComponent}
            colors={{ fill: isHovered ? '#32A7E8' : '#000000' }}
          />
        </div>
      )}
    </Hoverable>
  );

  return (
    <DrawerWrapperNew
      width="auto"
      open={drawerOpen}
      onClose={onClose}
      variant="default"
    >
      <div className="search-assign-customer-drawer">
        <div
          style={{
            height: 52,
            borderBottom: '1px solid #d9d9d9',

            backgroundColor: '#fff',
            padding: '8px 16px',
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
          }}
        >
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <GetString text="Assign Customers to" />

            <div className="MuiListItemIcon__emoji">
              {selectedMember?.emojiId}
            </div>
            <GetString text={selectedMember?.name} />
          </div>
          {renderColseIcon()}
        </div>
        <AppliedSmartFilterView />

        <div
          style={{
            margin: '12px 16px',
            height: '84%',
            backgroundColor: '#FFF',
          }}
        >
          <div
            style={{
              paddingLeft: 16,
              paddingRight: 16,
              ...globalStyles.displayFlex,
              ...globalStyles.alignItemsCenter,
              height: 58,
            }}
          >
            <CustomHeader
              left={['heading']}
              right={['search', 'filter', 'break', 'pagination']}
              heading={{
                text: 'Customers',
                fontSize: 14,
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
              wrapperClassName={'fixActionColumn customer-data-table'}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
              }}
              tableContainerStyles={{
                height: '94%',
              }}
            />
          )}
        </div>
        <CustomerSearchFooter
          selectedIds={customersIds ?? []}
          setSelectedIds={(ids) => {
            setSelectedIds(ids);
          }}
          searchAddCustomers={searchAddCustomers}
          isMappingLoading={isMappingLoading}
          assignedCustomerIds={customerIds ?? []}
        />
      </div>
    </DrawerWrapperNew>
  );
};
