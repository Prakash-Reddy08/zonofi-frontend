import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  Avatar,
  SHARED_SVGS,
  TableSkeleton,
  TexWithTruncate,
} from '@zonofi/shared';
import React from 'react';
import { useCustomersList } from '../hooks/useCustomersList';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import { GetString } from '@zonofi/zo-components';
import {
  clearAppliedFilter,
  dispatch,
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  TreeInputItemOptions,
  CampaignCustomer,
} from '@zonofi/seller-rtk-store';
import { CreateCampaignDropdown } from './create-campaign-dropdown';
import { CreateCampaignEmptyCustomers } from './create-campaign-empty-customers';
import { SearchSelectCustomersDrawer } from './search-select-customers-drawer';
import _ from 'lodash';

interface CustomersListProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  setOpenCustomerUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openCustomersDrawer: boolean;
  parsedCustomerData: CampaignCustomer[];
  setOpenCustomersDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  setParsedCustomerData: React.Dispatch<React.SetStateAction<CampaignCustomer[]>>
}

export const CustomersList: React.FC<CustomersListProps> = ({
  campaignData,
  onChange,
  setOpenCustomerUploadDrawer,
  setOpenCustomersDrawer,
  openCustomersDrawer,
  parsedCustomerData,
  setParsedCustomerData
}) => {
  const { customersIds, draftCustomerIds, assignedCustomerIds, } =
    campaignData;
  const {
    columns,
    parsedColumns,
    customersListResponse,
    pageNo,
    pageSize,
    getStatus,
    setPageNo,
    setPageSize,
    searchAddCustomers,
    isMappingLoading,
  } = useCustomersList({
    campaignData,
    onChange,
    parsedCustomerData,
    setParsedCustomerData,
    setOpenCustomersDrawer
  });

  React.useEffect(() => {
    dispatch(clearAppliedFilter());
  }, []);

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
    }));
  };

  return (
    <div className="campaign-products-list">
      <CustomHeader
        left={['heading']}
        right={['other', 'break', 'pagination']}
        heading={{ text: 'Customers', fontSize: 16 }}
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
            setOpenCustomerUploadDrawer={setOpenCustomerUploadDrawer}
            selectAndSearchClick={setOpenCustomersDrawer}
          />,
        ]}
      />
      <AppliedSmartFilterView />
      {customersListResponse?.isLoading ? (
        <div style={{ flex: 1, display: 'flex' }}>
          <TableSkeleton columnCount={3} />
        </div>
      ) : _.isEmpty(parsedCustomerData) ? (
        <CreateCampaignEmptyCustomers
          setOpenCustomerUploadDrawer={setOpenCustomerUploadDrawer}
          selectAndSearchCustomersClick={setOpenCustomersDrawer}
        />
      ) : (
        <AllInclusiveTable
          columns={parsedColumns}
          data={getCustomerData(parsedCustomerData ?? []) || []}
          overrideCellWidth={true}
          customStyles={{
            borderTop: '1px solid #EEEFF2',
            borderBottom: '1px solid #EEEFF2',
          }}
        />
      )}

      <SearchSelectCustomersDrawer
        drawerOpen={openCustomersDrawer}
        onClose={() => {
          setOpenCustomersDrawer(false);
        }}
        
        columns={columns}
        assignedCustomerIds={assignedCustomerIds}
        getStatus={getStatus}
        customersIds={draftCustomerIds}
        onChange={onChange}
        customersListResponse={customersListResponse}
        setPageNo={setPageNo}
        pageNo={pageNo}
        pageSize={pageSize}
        setPageSize={setPageSize}
        searchAddCustomers={searchAddCustomers}
        isMappingLoading={isMappingLoading}
        ListInputItemOptions={[
          ListInputItemOptions.divisions,
          ListInputItemOptions.customerStatus,
          ListInputItemOptions.onboardingStatus,
        ]}
        TreeInputItemOptions={[
          TreeInputItemOptions.threadRoutes,
          TreeInputItemOptions.threadSegments,
        ]}
        StringInputItemOptions={[
          StringInputItemOptions.customerCode,
          StringInputItemOptions.mobileNumber,
        ]}
      />
    </div>
  );
};
