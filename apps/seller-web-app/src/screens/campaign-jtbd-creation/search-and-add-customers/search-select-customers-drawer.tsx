import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import React, { useEffect } from 'react';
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
  getCampaignData,
  useAppSelector,
  onChangeCampaignData,
  dispatch,
} from '@zonofi/seller-rtk-store';
import { CustomerSearchFooter } from './customer-search-footer';
import './search-select-customers-drawer.scss';
import { useSearchSelectCustomers } from './hooks/useSearchSelectCustomers';
import { customerTrialData } from './customers-trial-data';
interface SearchSelectCustomersDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  assignedCustomerIds?: string[];
  showTrialCustomers?: boolean;
  setSuccessModal: React.Dispatch<React.SetStateAction<boolean>>;
  onClickPublish: (
    sendAll: boolean,
    campaignId: string,
    customerIds?: string[]
  ) => void;
}

export const SearchSelectCustomersDrawer: React.FC<
  SearchSelectCustomersDrawerProps
> = ({
  drawerOpen,
  onClose,
  assignedCustomerIds,
  showTrialCustomers,
  setSuccessModal,
}) => {
  const campaignData = useAppSelector(getCampaignData);

  const onChange = (key: string, val: any) => {
    dispatch(
      onChangeCampaignData({
        key,
        val,
      })
    );
  };

  const {
    columns,
    customersListResponse,
    setPageNo,
    pageNo,
    pageSize,
    setPageSize,
    getStatus,
    searchAddCustomers,
    isMappingLoading,
    onSearchSelectEnter,
    handleSearchSelectCancelSearch,
    isSearchAddCustomersLoading,
  } = useSearchSelectCustomers({
    campaignData,
    onChange,
    drawerOpen,
    onClose,
    setSuccessModal,
    showTrialCustomers,
  });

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
                text={`${item.name} | ${item.phone ? item.phone.slice(3) : ''}`}
                fontColor="#8C8C8C"
                fontSize="12px"
              />
            </div>
          </div>
        ),
        image: (
          <img
            src={
              assignedCustomerIds?.includes(item.id)
                ? SHARED_SVGS.ChechBoxGreySVG
                : item?.isActive === 0
                ? SHARED_SVGS.NeutralGrey
                : campaignData?.customersIds?.includes(item.id)
                ? SHARED_SVGS.CheckBoxBlueSVG
                : SHARED_SVGS.UncheckedBox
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
                campaignData?.customersIds?.some((id) => item.id === id)
                  ? onChange(
                      'customersIds',
                      campaignData?.customersIds?.filter((x) => x !== item?.id)
                    )
                  : onChange('customersIds', [
                      ...campaignData?.customersIds,
                      item?.id,
                    ]);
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
      <SHARED_SVGS.CloseCross
        onClick={() => onClose()}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
      />
    </div>
  );
  const trialCustomersIds = customerTrialData?.map((x) => x?.id);

  const listData = showTrialCustomers
    ? customerTrialData
    : customersListResponse?.data?.customers?.filter(
        (x) => !trialCustomersIds?.includes(x?.id)
      );
  useEffect(() => {
    if (
      customersListResponse?.data?.customers?.length !== 0 &&
      customersListResponse?.data?.customers?.filter(
        (x) => !trialCustomersIds?.includes(x?.id)
      )?.length === 0 &&
      customersListResponse?.isSuccess
    ) {
      setPageNo(pageNo + 1);
    }
  }, [customersListResponse]);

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
            right={
              showTrialCustomers
                ? []
                : ['search', 'filter', 'break', 'pagination']
            }
            heading={{
              text: 'Select Customers to Publish on WhatsApp',
              fontSize: 16,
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
          {isSearchAddCustomersLoading ? (
            <div style={{ flex: 1, display: 'flex', minHeight: '100%' }}>
              <TableSkeleton columnCount={3} />
            </div>
          ) : customersListResponse?.data?.customers?.length === 0 ? (
            <EmptyView header={'Customer not found'} image={''} />
          ) : (
            <AllInclusiveTable
              columns={columns}
              //@ts-ignore
              data={getCustomerData(listData ?? [])}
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
          selectedIds={campaignData?.customersIds ?? []}
          setSelectedIds={(ids) => {
            onChange('customersIds', ids);
          }}
          searchAddCustomers={searchAddCustomers}
          isMappingLoading={isMappingLoading}
          assignedCustomerIds={assignedCustomerIds ?? []}
        />
      </div>
    </DrawerWrapperNew>
  );
};
