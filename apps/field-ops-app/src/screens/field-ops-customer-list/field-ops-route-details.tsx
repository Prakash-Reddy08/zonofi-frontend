import React from 'react';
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
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';
import { SVGS } from '../../assets';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  CustomerGroupMember,
  clearExtraDetails,
  clearSelectedItemIds,
  dispatch,
  getCustomerProfileSyncStatusForCustomer,
  getExtraDetails,
  getSelectedItemIds,
  getWorkspace,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const FieldOpsRouteDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedTab = searchParams.get('selectedTab');

  const customerData = useAppSelector(getExtraDetails);
  const workspace = useAppSelector(getWorkspace);
  const selectedCustomerIds = useAppSelector(getSelectedItemIds);
  const customerProfileDownloadStatus = useAppSelector(
    getCustomerProfileSyncStatusForCustomer
  );

  const {
    setShowCheckboxes,
    showCheckboxes,
    isPageLoading,
    fieldOpsCustomer,
    onSelectItem,
    onClickCustomer,
  } = useCustomerRouteDetails();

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
              // setIsSearchOpen((prev) => !prev);
            },
          },
          {
            icon: <DownloadIcon color="#ffffff" />,
            onPress: () => {
              setShowCheckboxes(!showCheckboxes);
              dispatch(clearSelectedItemIds());
            },
          },
        ],
        search: {
          enabled: false,
          onSearchAction: () => {
            // setIsSearchOpen((prev) => !prev);
          },
        },
      }}
      childrenClassName="field-ops-customers-list"
    >
      {isPageLoading ? (
        <CustomerSkeleton />
      ) : (
        <div className={`field-ops-customers-content`}>
          {fieldOpsCustomer?.length === 0 ? (
            <EmptyStateView
              imageSrc={HubSVGS.NoCustomer}
              message="No Active Customers Found"
            />
          ) : (
            <VirtualizedList<CustomerGroupMember>
              data={fieldOpsCustomer}
              getItemKey={(customer) => customer.customerId}
              renderItem={(customer, index, customerCardRef) => (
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
                  customerCardRef={customerCardRef}
                />
              )}
            />
          )}
        </div>
      )}
      {selectedCustomerIds?.length > 0 && (
        <div className="field-ops-customers-button">
          <CommonButton
            text="Download Products"
            onPress={() => {}}
            spinnerStyle="field-ops-customers-button-view-spinner"
            loading={false}
            spinnerColor={'white'}
          />
        </div>
      )}
    </ScreenWrapper>
  );
};
