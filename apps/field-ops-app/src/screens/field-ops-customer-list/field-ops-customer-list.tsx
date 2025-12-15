import React, { useMemo, useRef, useState } from 'react';
import './field-ops-customer-list.scss';
import {
  SVGS,
  CommonButton,
  EmptyStateView,
  CustomerSkeleton,
  useFieldOpsCustomers,
  CustomerListCard,
  ChipFilterItem,
  RouteListCard,
  NetworkStatus,
  useCatalogDownlaodForCustomer,
  SelectAllToggleInHeader,
  FIELD_OPS_ROUTES,
  VirtualizedList,
  ChipFilters,
  useNetworkContext,
} from '@zonofi/seller-hub';
import {
  allCustomerCatalogDownloadStatus,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  FieldOpsCustomerListData,
  getAllCustomersCart,
  getCustomerProfileSyncStatusForCustomer,
  getSelectedItemIds,
  getWorkspace,
  RouteScheduleResponse,
  updateBeatPlanScheduleIds,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../layout';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { ReactComponent as CartIcon } from '@zonofi/svg-icons/cart.svg';
import { ReactComponent as ArrowRightIcon } from '@zonofi/svg-icons/arrow_right.svg';
import { useLocation, useSearchParams } from 'react-router-dom';

export const FieldOpsCustomerListScreen: React.FC = () => {
  const [_, setSearchParams] = useSearchParams();
  const path = useLocation().pathname;

  const { networkStatus } = useNetworkContext();

  const selectedCustomerIds = useAppSelector(getSelectedItemIds);
  const workspace = useAppSelector(getWorkspace);
  const cartData = useAppSelector(getAllCustomersCart);
  const customerProfileDownloadStatus = useAppSelector(
    getCustomerProfileSyncStatusForCustomer
  );
  const allCatalogsDownloaded = useAppSelector(
    allCustomerCatalogDownloadStatus
  );

  const {
    fieldOpsCustomer,
    isLoading,
    selectedTab,
    setSelectedTab,
    showCheckboxes,
    setShowCheckboxes,
    tabs,
    onSelectItem,
    onClickCustomer,
    isPageLoading,
    isPageLoadingRoute,
    routeData,
    onClickRoute,
    onCartClick,
    handleToggleSelectAll,
    handleClearSelection,
    handleSearchCustomers,
    showSearch,
    setShowSearch,
    searchProp,
  } = useFieldOpsCustomers();

  const { downloadCatalogForCustomers } = useCatalogDownlaodForCustomer();

  const isEmptyData = useMemo(() => {
    if (isLoading || isPageLoading || isPageLoadingRoute) return false;

    if (selectedTab === 0) {
      return fieldOpsCustomer?.length === 0;
    }
    return routeData?.length === 0;
  }, [
    selectedTab,
    fieldOpsCustomer,
    routeData,
    isLoading,
    isPageLoading,
    isPageLoadingRoute,
  ]);

  console.log('allCatalogsDownloaded : ', allCatalogsDownloaded);

  return (
    <>
      <BaseLayout
        headerProps={{
          title:
            selectedCustomerIds?.length > 0
              ? `${selectedCustomerIds.length} Selected`
              : 'Beat Plan',
          ...(selectedCustomerIds?.length > 0 && {
            leftIcon: {
              icon: <BackArrow color="#ffffff" />,
              onPress: () => {
                setShowCheckboxes(false);
                dispatch(clearSelectedItemIds());
                dispatch(clearSelectedItemsMap());
              },
            },
            layout: {
              usingBaseLayout: selectedCustomerIds?.length === 0,
            },
          }),
          subtitle: workspace?.user?.firstName || '',
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
            {
              icon: (
                <DownloadIcon
                  color={`${networkStatus && !allCatalogsDownloaded ? '#ffffff' : '#f0f0f0'}`}
                />
              ),
              onPress: () => {
                if (networkStatus && !allCatalogsDownloaded) {
                  setShowCheckboxes(!showCheckboxes);
                  dispatch(clearSelectedItemIds());
                }
              },
            },
          ],
        }}
        screenProps={{
          childrenClassName: `field-ops-customers-list  ${path.includes(FIELD_OPS_ROUTES.ROUTE_DETAILS.replace(':routeId', '')) ? 'normal-padding' : 'bottom-padding'}`,
        }}
        filterProps={{
          ...(selectedTab === 0 &&
            showCheckboxes && {
              selectCheckbox: (
                <SelectAllToggleInHeader
                  handleToggleSelectAll={handleToggleSelectAll}
                  handleClearSelection={handleClearSelection}
                />
              ),
            }),
        }}
      >
        {tabs && (
          <ChipFilters
            sections={tabs}
            chipFilterStyles={{
              alignSelf: 'flex-start',
              position: 'sticky',
              width: '100%',
              boxSizing: 'border-box',
              ...(showSearch && { padding: 0 }),
            }}
            {...(searchProp && searchProp)}
          />
        )}
        {isEmptyData ? (
          <EmptyStateView
            key={`${selectedTab}`}
            imageSrc={SVGS.NoCustomer}
            message="No Active Customers Found"
          />
        ) : selectedTab === 0 ? (
          <VirtualizedList<FieldOpsCustomerListData>
            data={fieldOpsCustomer}
            getItemKey={(customer) => customer.id}
            itemClassName="field-ops-customer-list-card"
            renderItem={(customer, index, customerCardRef) => (
              <CustomerListCard
                customer={{
                  id: customer?.id,
                  customerName: customer?.name,
                  companyName: customer?.companyName,
                  phone: customer?.phone,
                  activity: customer?.activity,
                }}
                onCheckboxToggle={onSelectItem}
                onCustomerSelect={(
                  customerId,
                  customerName,
                  companyName,
                  mobile
                ) => {
                  onClickCustomer?.(
                    customerId,
                    customerName,
                    companyName,
                    mobile
                  );
                  dispatch(
                    updateBeatPlanScheduleIds({
                      beatPlanScheduleCustomerId:
                        customer.beatPlanScheduleCustomerId,
                      beatPlanScheduleRouteId: customer.beatPlanScheduleRouteId,
                    })
                  );
                }}
                isFirst={index === 0}
                isLast={index === fieldOpsCustomer.length - 1}
                titleKey="customerName"
                fallbackKeys={['companyName']}
                selectionMode={showCheckboxes}
                downloadStatus={customerProfileDownloadStatus(customer?.id)}
                customerCardRef={customerCardRef}
              />
            )}
          />
        ) : (
          <VirtualizedList<RouteScheduleResponse>
            data={routeData ?? []}
            getItemKey={(route) => route.routeId}
            renderItem={(route, index) => (
              <RouteListCard
                route={{
                  id: route?.routeId,
                  name: route?.route?.name,
                  numberOfCustomers: route?.route?.customerCount ?? 0,
                }}
                isFirst={index === 0}
                isLast={index === routeData?.length - 1}
                selectionMode={showCheckboxes}
                onClick={onClickRoute}
                onCheckboxToggle={onSelectItem}
              />
            )}
          />
        )}
        {cartData && Object?.keys(cartData)?.length !== 0 ? (
          <div
            className="field-ops-customers-list-cart-button font-semibold"
            onClick={onCartClick}
          >
            <div className="field-ops-customers-list-cart-button-main">
              <CartIcon />
              <span>{Object.keys(cartData)?.length} Pending Cart(s)</span>
              <ArrowRightIcon width={13} />
            </div>
          </div>
        ) : null}
        {selectedCustomerIds?.length > 0 && (
          <div className="field-ops-customers-button">
            <CommonButton
              text="Download Products"
              onPress={() => {
                downloadCatalogForCustomers({
                  customerIds: selectedCustomerIds,
                  setShowCheckboxes,
                  selectedTab,
                  totalCustomers: selectedCustomerIds.length,
                });
              }}
              spinnerStyle="field-ops-customers-button-view-spinner"
              loading={false}
              spinnerColor={'white'}
              disabled={!networkStatus}
            />
          </div>
        )}
      </BaseLayout>
    </>
  );
};
