import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  AllInclusiveTable,
  Avatar,
  SHARED_SVGS,
  TableSkeleton,
  Tooltip,
  globalStyles,
} from '@zonofi/shared';
import {
  AvatarSizeVariants,
  DrawerWrapperNew,
  GetStatus,
  GetString,
  ZoAvatar,
} from '@zonofi/zo-components';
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
  getActiveCustomerContactDetails,
} from '@zonofi/seller-rtk-store';
import './search-select-customers-drawer.scss';
import { useSearchSelectCustomers } from './hooks/useSearchSelectCustomers';
import { CustomerSearchFooter } from './customer-search-footer';
import { customerTrialData } from './customer-trial-data';
import { CustomerContactDrawer } from '../customer-contact-drawer/customer-contact-drawer';
interface SearchSelectCustomersDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  assignedCustomerIds?: string[];
  showTrialCustomers?: boolean;
  setSuccessModal: React.Dispatch<React.SetStateAction<boolean>>;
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
  const onChange = (key: string, val: any) => {
    dispatch(
      onChangeCampaignData({
        key,
        val,
      })
    );
  };
  const activecustomerContactDetails = useAppSelector(
    getActiveCustomerContactDetails
  );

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
    selectedCustomer,
    setSelectedCustomer,
    customerContactDrawer,
    setCustomerContactDrawer,
  } = useSearchSelectCustomers({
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
            {/* <Avatar size={32} title={item.companyName} cfa={true} /> */}
            <ZoAvatar
              title={item.companyName}
              variant={AvatarSizeVariants.LARGE}
              shape="round"
            />
            <div
              style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}
            >
              <GetString text={item.companyName || 'NA'} fontColor="#000" />
              <GetString
                text={`${item.name} | ${item.phone ? item.phone : ''}`}
                fontColor="#8C8C8C"
                fontSize="12px"
              />
            </div>
          </div>
        ),
        image: (
          <img
            src={
              activecustomerContactDetails?.id === item?.id
                ? SHARED_SVGS.InactiveRadio
                : selectedCustomer?.id === item?.id
                  ? SHARED_SVGS?.RadioSelected
                  : SHARED_SVGS.RadioUnselected
            }
            width={'20px'}
            height={'20px'}
            style={{
              paddingLeft: '4px',
              paddingRight: '12px',
              cursor: 'pointer',
            }}
            onClick={() => {
              if (activecustomerContactDetails?.id !== item?.id) {
                setSelectedCustomer({
                  id: item?.id,
                  name:
                    item?.name ?? item?.spaceName ?? item?.companyName ?? '',
                  companyName: item?.companyName ?? '',
                  mobile: item?.mobile ?? '',
                });
              }
            }}
            alt=""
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
    <Tooltip title="Close" arrow>
      <div
        className="create-campaign-drawer-header-coin-close-btn"
        style={{ marginRight: 8 }}
      >
        <SHARED_SVGS.CloseIconNewComp
          onClick={() => onClose()}
          style={{ width: '20px', height: '20px', cursor: 'pointer' }}
        />
      </div>
    </Tooltip>
  );
  const trialCustomersIds = customerTrialData?.map((x) => x?.id);

  const listData = showTrialCustomers
    ? customerTrialData
    : customersListResponse?.data?.customers?.filter(
        (x) => !trialCustomersIds?.includes(x?.id)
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
            right={
              showTrialCustomers
                ? []
                : ['search', 'filter', 'break', 'pagination']
            }
            heading={{
              text: 'Make as a Contact',
              fontSize: 16,
            }}
            subHeading={{
              text: activecustomerContactDetails?.name ?? '',
              fontSize: 12,
              textColor: '#8c8c8c8c',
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
        {selectedCustomer?.id && (
          <CustomerSearchFooter
            setSelectedCustomer={setSelectedCustomer}
            selectedCustomer={selectedCustomer}
            onClose={onClose}
            setCustomerContactDrawer={setCustomerContactDrawer}
          />
        )}
        {customerContactDrawer.isOpen &&
          createPortal(
            <CustomerContactDrawer
              module="CustomerasContact"
              open={customerContactDrawer}
              onClose={() => {
                setCustomerContactDrawer({
                  isOpen: false,
                  status: 'new',
                });
                onClose();
              }}
            />,
            document.body
          )}
      </div>
    </DrawerWrapperNew>
  );
};
