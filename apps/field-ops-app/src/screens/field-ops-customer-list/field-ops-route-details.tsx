import React, { useState } from 'react';
import './field-ops-customer-list.scss';
import {
  SVGS as HubSVGS,
  EmptyStateView,
  CustomerSkeleton,
  CustomerListCard,
  CommonButton,
  NetworkStatus,
  useCustomerRouteDetails,
  VirtualizedList,
  FIELD_OPS_ROUTES,
  useNetworkContext,
  useCatalogDownlaodForCustomer,
  SelectAllToggleInHeader,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';
import { SVGS } from '../../assets';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  CustomerGroupMember,
  allCustomerCatalogDownloadStatus,
  clearExtraDetails,
  clearSelectedItemIds,
  dispatch,
  getCustomerProfileSyncStatusForCustomer,
  getExtraDetails,
  getSelectedItemIds,
  getWorkspace,
  removeSearchKey,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const FieldOpsRouteDetailsScreen: React.FC = () => {
  const navigate = useNavigate();

  const { networkStatus } = useNetworkContext();

  const customerData = useAppSelector(getExtraDetails);
  const selectedCustomerIds = useAppSelector(getSelectedItemIds);
  const customerProfileDownloadStatus = useAppSelector(
    getCustomerProfileSyncStatusForCustomer
  );
  const allCatalogsDownloaded = useAppSelector(
    allCustomerCatalogDownloadStatus
  );

  const {
    setShowCheckboxes,
    showCheckboxes,
    isPageLoading,
    fieldOpsCustomer,
    onSelectItem,
    onClickCustomer,
    showSearch,
    setShowSearch,
    resetAll,
    handleToggleSelectAll,
    handleClearSelection,
  } = useCustomerRouteDetails();

  const { downloadCatalogForCustomers } = useCatalogDownlaodForCustomer();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Route',
        subtitle: customerData?.routeName || '',
        leftIcon: {
          icon: SVGS.BackIcon,
          onPress: () => {
            setShowCheckboxes(false);
            dispatch(clearSelectedItemIds());
            dispatch(clearExtraDetails());
            navigate(`${FIELD_OPS_ROUTES.CUSTOMER_LIST}?tab=1`);
            // navigate(FIELD_OPS_ROUTES.CUSTOMER_LIST);
          },
        },
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
          {
            icon: SVGS.SearchWhite,
            onPress: () => {
              setShowSearch(true);
            },
          },
          {
            icon: <DownloadIcon color="#ffffff" />,
            onPress: () => {
              setShowCheckboxes(!showCheckboxes);
              if (networkStatus && !allCatalogsDownloaded) {
                setShowCheckboxes(!showCheckboxes);
                dispatch(clearSelectedItemIds());
              }
            },
          },
        ],
        search: {
          enabled: showSearch,
          onSearchAction: () => {
            dispatch(removeSearchKey());
            setShowSearch((prev) => !prev);
          },
        },
      }}
      childrenClassName={`field-ops-customers-list`}
      {...(showCheckboxes && {
        selectCheckbox: (
          <SelectAllToggleInHeader
            handleToggleSelectAll={handleToggleSelectAll}
            handleClearSelection={handleClearSelection}
          />
        ),
      })}
    >
      {isPageLoading ? (
        <CustomerSkeleton />
      ) : fieldOpsCustomer?.length === 0 ? (
        <EmptyStateView
          imageSrc={HubSVGS.NoCustomer}
          message="No Active Customers Found"
        />
      ) : (
        <div className="field-ops-customers-content">
          {fieldOpsCustomer?.map((customer, index) => (
            <CustomerListCard
              customer={{
                id: customer?.customerId,
                customerName: customer?.name,
                companyName: customer?.companyName,
                phone: customer?.phone,
              }}
              onCheckboxToggle={onSelectItem}
              onCustomerSelect={onClickCustomer}
              isFirst={index === 0}
              isLast={index === fieldOpsCustomer.length - 1}
              titleKey="customerName"
              fallbackKeys={['companyName']}
              selectionMode={showCheckboxes}
              downloadStatus={customerProfileDownloadStatus(
                customer.customerId
              )}
            />
          ))}
        </div>
      )}
      {selectedCustomerIds?.length > 0 && (
        <div className="field-ops-customers-button">
          <CommonButton
            text="Download Products"
            onPress={() => {
              downloadCatalogForCustomers({
                customerIds: selectedCustomerIds,
                setShowCheckboxes,
                totalCustomers: selectedCustomerIds.length,
              });
            }}
            spinnerStyle="field-ops-customers-button-view-spinner"
            loading={false}
            spinnerColor={'white'}
          />
        </div>
      )}
    </ScreenWrapper>
  );
};
