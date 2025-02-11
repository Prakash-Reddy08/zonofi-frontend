import {
  AppliedSmartFilterView,
  CustomHeader,
  MultiToast,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  Avatar,
  CustomSvg,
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
  updateActionToastDataVisibility,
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
  openCustomerUploadDrawer: boolean;
  setOpenCustomersDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  addCustomerSuccess: () => void;
}

export const CustomersList: React.FC<CustomersListProps> = ({
  campaignData,
  onChange,
  setOpenCustomerUploadDrawer,
  openCustomerUploadDrawer,
  setOpenCustomersDrawer,
  openCustomersDrawer,
  addCustomerSuccess,
}) => {
  const { customersIds, draftCustomerIds, assignedCustomerIds } = campaignData;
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
    customersData,
    campaignCustomersResponse,
    handleKeyEnter,
    removeCustomer,
    searchAddPageSize,
    setSearchAddPageSize,
    searchAddPageNo,
    setSearchAddPageNo,
    actionToastData,
  } = useCustomersList({
    campaignData,
    onChange,
    addCustomerSuccess,
    setOpenCustomersDrawer,
    openCustomersDrawer,
    openCustomerUploadDrawer,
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
      action: (
        <div
          style={{ cursor: 'pointer' }}
          onClick={() => {
            removeCustomer([item?.inviteId]);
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

  return (
    <div className="campaign-products-list">
      <CustomHeader
        left={['heading']}
        right={
          _.isEmpty(customersData)
            ? []
            : ['search', 'other', 'break', 'pagination']
        }
        heading={{ text: 'Customers', fontSize: 16 }}
        subHeading={{
          text: 'Below selected customers will receive the campaign',
          fontSize: 12,
        }}
        customHeight={64}
        pagination={{
          startRecord: campaignCustomersResponse?.data?.data?.startRecord ?? 0,
          endRecord: campaignCustomersResponse?.data?.data?.endRecord ?? 0,
          totalRecords: campaignCustomersResponse?.data?.data?.totalItems ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(
            (campaignCustomersResponse?.data?.data?.totalItems || 0) / pageSize
          ),
          setPageSize: setPageSize,
          pageSize: pageSize,
        }}
        SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
        search={{
          handleKeyEnter: handleKeyEnter,
          searchData: campaignCustomersResponse?.data?.data?.customers ?? [],
          searchActiveScreen: 'campaignCustomers',
          placeholderText: 'Search by Firm Name',
          showEnterIcon: true,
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
      {campaignCustomersResponse?.isLoading ? (
        <div style={{ flex: 1, display: 'flex' }}>
          <TableSkeleton columnCount={3} />
        </div>
      ) : _.isEmpty(customersData) ? (
        <CreateCampaignEmptyCustomers
          setOpenCustomerUploadDrawer={setOpenCustomerUploadDrawer}
          selectAndSearchCustomersClick={setOpenCustomersDrawer}
        />
      ) : (
        <AllInclusiveTable
          columns={parsedColumns}
          data={getCustomerData(customersData ?? []) || []}
          overrideCellWidth={true}
          customStyles={{
            borderTop: '1px solid #EEEFF2',
            borderBottom: '1px solid #EEEFF2',
          }}
        />
      )}

      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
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
        setPageNo={setSearchAddPageNo}
        pageNo={searchAddPageNo}
        pageSize={searchAddPageSize}
        setPageSize={setSearchAddPageSize}
        searchAddCustomers={searchAddCustomers}
        isMappingLoading={isMappingLoading}
      />
    </div>
  );
};
