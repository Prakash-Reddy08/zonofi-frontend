import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  Avatar,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import React, { useEffect } from 'react';
import { useCustomersList } from '../hooks/useCustomersList';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { GetStatus, GetString } from '@zonofi/zo-components';
import { EmptyView } from '@zonofi/commerce-design-system';
import {
  clearAppliedFilter,
  dispatch,
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  TreeInputItemOptions,
  updateAppliedFilters,
} from '@zonofi/seller-rtk-store';
import { CreateCampaignDropdown } from './create-campaign-dropdown';
import { CreateCampaignEmptyCustomers } from './create-campaign-empty-customers';
import { SearchSelectCustomersDrawer } from './search-select-customers-drawer';

interface CustomersListProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
}

export const CustomersList: React.FC<CustomersListProps> = ({
  campaignData,
  onChange,
}) => {
  const { customersIds, assignedCustomerIds } = campaignData;
  const {
    columns,
    customersListResponse,
    customersAdded,
    setCustomersAdded,
    pageNo,
    pageSize,
    getStatus,
    setPageNo,
    setPageSize,
    onClose,
    onOpen,
    openCustomersDrawer,
    setOpenCustomersDrawer,
    searchAndSelectCustomersClick,
    uploadFileClick,
    dropdownOpen,
    setDropdownOpen
  } = useCustomersList({ campaignData, onChange, assignedCustomerIds });

  React.useEffect(() => {
    dispatch(clearAppliedFilter());
  }, []);

  const getCustomerData = () => {
    if (customersListResponse.isSuccess) {
      return customersListResponse?.data?.customers?.map((item) => ({
        firmName: {
          title: (
            <div className="campaign-customer-list-avatar-name">
              <Avatar size={32} title={item.companyName} cfa={true} />
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
              >
                <GetString
                  text={item.companyName || 'NA'}
                  fontColor="#32A7E8"
                  style={{ cursor: 'pointer' }}
                />
                <GetString
                  text={`${item.name} | ${item.phone ? item.phone.slice(3) : ''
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
                assignedCustomerIds?.includes(item.id) ? (
                  SHARED_SVGS.ChechBoxGreySVG
                ) : item?.isActive === 0 ? (
                  SHARED_SVGS.NeutralGrey
                ) : customersIds?.includes(item.id) ? (
                  SHARED_SVGS.CheckBoxBlueSVG
                ) : (
                  SHARED_SVGS.UncheckedBox
                )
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
                if (
                  !assignedCustomerIds?.includes(item.id) &&
                  item?.isActive === 1
                ) {
                  customersIds?.some((id) => item.id === id)
                    ? onChange(
                      'customersIds',
                      customersIds?.filter((x) => x !== item?.id)
                    )
                    : onChange('customersIds', [...customersIds, item?.id]);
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
    }
    return [];
  };
  return (
    <>
      <div className="campaign-products-list">
        <CustomHeader
          left={['heading']}
          right={['other', 'break', 'pagination']}
          heading={{ text: 'Customers', fontSize: 16, }}
          subHeading={{
            text: 'Below selected customers will receive the campaign',
            fontSize: 12,
          }}
          customHeight={64}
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
          SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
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
          extraJSXElements={[
            <CreateCampaignDropdown
              dropdownOpen={dropdownOpen}
              setDropdownOpen={setDropdownOpen}
              selectAndSearchClick={searchAndSelectCustomersClick}
              uploadFileClick={uploadFileClick}
            />]}

        />
        <AppliedSmartFilterView />
        {customersListResponse.isLoading ? (
          <div style={{ flex: 1, display: 'flex' }}>
            <TableSkeleton columnCount={3} />
          </div>
        ) : customersListResponse.data?.customers?.length === 0 ? (
          <CreateCampaignEmptyCustomers
            dropdownOpen={dropdownOpen}
            setDropdownOpen={setDropdownOpen}
            selectAndSearchCustomersClick={searchAndSelectCustomersClick}
            uploadFileClick={uploadFileClick}
          />
        ) : (
          <SearchSelectCustomersDrawer
            columns={columns}
            data={getCustomerData() || []}
            drawerOpen={openCustomersDrawer}
            onOpen={onOpen}
            onClose={onClose}
            customersListResponse={customersListResponse}
            setPageNo={setPageNo}
            pageNo={pageNo}
            pageSize={pageSize}
            setPageSize={setPageSize}
            ListInputItemOptions={ListInputItemOptions}
            TreeInputItemOptions={TreeInputItemOptions}
            StringInputItemOptions={StringInputItemOptions}


          />
          // <AllInclusiveTable
          //   columns={columns}
          //   data={getCustomerData() || []}
          //   overrideCellWidth={true}
          //   customStyles={{
          //     borderTop: '1px solid #EEEFF2',
          //     borderBottom: '1px solid #EEEFF2',
          //   }}
          // />
        )}
      </div>
      <SearchSelectCustomersDrawer
        columns={columns}
        data={getCustomerData() || []}
        drawerOpen={openCustomersDrawer}
        onOpen={onOpen}
        onClose={onClose}
        customersListResponse={customersListResponse}
        setPageNo={setPageNo}
        pageNo={pageNo}
        pageSize={pageSize}
        setPageSize={setPageSize}
        ListInputItemOptions={ListInputItemOptions}
        TreeInputItemOptions={TreeInputItemOptions}
        StringInputItemOptions={StringInputItemOptions}


      />
    </>
  );
};
