import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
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
  CampaignCustomer,
  CustomerData,
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { CustomerSearchFooter } from '../sections/search-footer';
import './search-select-customers-drawer.scss';
interface SearchSelectCustomeersDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  columns: any;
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
  customersIds?: string[];
  searchAddCustomers: () => void;
  isMappingLoading: boolean;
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
  assignedCustomerIds,
  getStatus,
  onChange,
  customersIds,
  searchAddCustomers,
  isMappingLoading,
}) => {
  const getCustomerData = (customerList: CampaignCustomer[]) => {
    return customerList?.map((item) => ({
      firmName: {
        title: (
          <div className="campaign-customer-list-avatar-name">
            <Avatar size={32} title={item.firmName} cfa={true} />
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
            >
              <GetString
                text={item.firmName || 'NA'}
                fontColor="#32A7E8"
                style={{ cursor: 'pointer' }}
              />
              <GetString
                text={`${item.firstName} | ${
                  item.phoneNumber ? item.phoneNumber.slice(3) : ''
                }`}
                fontColor="#595959"
                fontSize="12px"
              />
            </div>
          </div>
        ),
        image: (
          <img
            src={
              assignedCustomerIds?.includes(item.inviteId)
                ? SHARED_SVGS.ChechBoxGreySVG
                : customersIds?.includes(item.inviteId)
                ? SHARED_SVGS.CheckBoxBlueSVG
                : SHARED_SVGS.UncheckedBox
            }
            width={'15px'}
            height={'15px'}
            style={{
              paddingLeft: '4px',
              paddingRight: '12px',
              cursor: assignedCustomerIds?.includes(item.inviteId)
                ? 'default'
                : 'pointer',
            }}
            onClick={() => {
              if (!assignedCustomerIds?.includes(item?.inviteId)) {
                customersIds?.some((id) => item?.inviteId === id)
                  ? onChange(
                      'customersIds',
                      customersIds?.filter((x) => x !== item?.inviteId)
                    )
                  : onChange('customersIds', [...customersIds, item?.inviteId]);
              }
            }}
          />
        ),
      },
      segment: (
        <TexWithTruncate
          title={
            item?.customerChannels && !_.isEmpty(item?.customerChannels)
              ? item?.customerChannels?.map((x) => x?.channelName)?.join(',')
              : '-'
          }
          truncateValue={20}
        />
      ),
      routes: '-',
      action: (
        <div
          style={{ cursor: 'pointer' }}
          onClick={() => {
            onChange('customersIds', [
              ...customersIds?.filter((x) => x !== item?.inviteId),
            ]);
            removeCustomer([item?.inviteId])
          }}
        >
          <CustomSvg
            svg={SHARED_SVGS?.DeleteIconComponent}
            colors={{
              fill: '#DD360C',
            }}
            height={20}
            width={20}
          />
        </div>
      ),
    }));
  };
  const renderColseIcon = () => (
    <div
      className="create-campaign-drawer-header-coin-close-btn"
      style={{ ...globalStyles.mR14 }}
    >
      <SHARED_SVGS.CloseCross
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
            paddingLeft: 18,
            paddingRight: 18,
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
            }}
            SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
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
        <div style={{ margin: '12px 16px', height: '90%' }}>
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
      <CustomerSearchFooter
        selectedIds={customersIds ?? []}
        searchAddCustomers={searchAddCustomers}
        isMappingLoading={isMappingLoading}
      />
    </DrawerWrapperNew>
  );
};
