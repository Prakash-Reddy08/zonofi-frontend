import React, { useEffect, useMemo, useState } from 'react';
import './field-ops-customer-list.scss';
import {
  SVGS,
  CommonButton,
  EmptyStateView,
  useFieldOpsCustomers,
  CustomerListCard,
  RouteListCard,
  NetworkStatus,
  useCatalogDownlaodForCustomer,
  SelectAllToggleInHeader,
  FIELD_OPS_ROUTES,
  ChipFilters,
  useNetworkContext,
  offlineQueue,
  CustomerSkeleton,
} from '@zonofi/seller-hub';
import {
  allCustomerCatalogDownloadStatus,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getCustomerProfileSyncStatusForCustomer,
  getSelectedItemIds,
  updateIsSelectedAll,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../layout';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { ReactComponent as CartIcon } from '@zonofi/svg-icons/cart.svg';
import { ReactComponent as ArrowRightIcon } from '@zonofi/svg-icons/arrow_right.svg';
import { useLocation } from 'react-router-dom';

export const FieldOpsCustomerListScreen: React.FC = () => {
  const path = useLocation().pathname;

  const { networkStatus } = useNetworkContext();

  const selectedCustomerIds = useAppSelector(getSelectedItemIds);
  const [activityCount, setActivityCount] = useState(0);

  const customerProfileDownloadStatus = useAppSelector(
    getCustomerProfileSyncStatusForCustomer
  );
  const allCatalogsDownloaded = useAppSelector(
    allCustomerCatalogDownloadStatus
  );

  useEffect(() => {
    setActivityCount(offlineQueue.getSize());
  }, []);

  useEffect(() => {
    let lastCount = offlineQueue.getSize();

    const id = setInterval(() => {
      const current = offlineQueue.getSize();
      if (current !== lastCount) {
        lastCount = current;
        setActivityCount(current);
      }
    }, 500);

    return () => clearInterval(id);
  }, []);

  const {
    fieldOpsCustomer,
    isLoading,
    selectedTab,
    showCheckboxes,
    setShowCheckboxes,
    tabs,
    onSelectItem,
    onClickCustomer,
    isPageLoading,
    isPageLoadingRoute,
    routeData,
    onClickRoute,
    onActivityClick,
    handleToggleSelectAll,
    handleClearSelection,
    showSearch,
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

  const showSelectAll = useMemo(() => {
    // Tab 1 → always show
    if (selectedTab === 1) return true;
    // Tab 0 → show only if not all catalogs are downloaded
    if (selectedTab === 0) return !allCatalogsDownloaded;
    return true;
  }, [selectedTab, allCatalogsDownloaded]);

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
                dispatch(updateIsSelectedAll(false));
              },
            },
            layout: {
              usingBaseLayout: selectedCustomerIds?.length === 0,
            },
          }),
          subtitle: 'Today',
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
            ...(selectedTab === 0
              ? [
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
                ]
              : []),
          ],
        }}
        screenProps={{
          childrenClassName: `field-ops-customers-list  ${path.includes(FIELD_OPS_ROUTES.ROUTE_DETAILS.replace(':routeId', '')) ? 'normal-padding' : 'bottom-padding'}`,
        }}
        filterProps={{
          ...(showCheckboxes && {
            selectCheckbox: (
              <SelectAllToggleInHeader
                handleToggleSelectAll={handleToggleSelectAll}
                handleClearSelection={handleClearSelection}
                showSelectAll={showSelectAll}
              />
            ),
          }),
        }}
      >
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

        {isLoading ? (
          <CustomerSkeleton />
        ) : isEmptyData ? (
          <EmptyStateView
            key={`${selectedTab}`}
            imageSrc={SVGS.NoCustomer}
            message="No Active Customers Found"
          />
        ) : selectedTab === 0 ? (
          <div className="field-ops-customers-content">
            {fieldOpsCustomer.map((customer, index) => (
              <CustomerListCard
                key={customer?.id}
                customer={{
                  id: customer?.id,
                  customerName: customer?.name,
                  companyName: customer?.companyName,
                  phone: customer?.phone,
                  activity: customer?.activity,
                }}
                onCheckboxToggle={onSelectItem}
                onCustomerSelect={() => onClickCustomer(customer)}
                isFirst={index === 0}
                isLast={index === fieldOpsCustomer.length - 1}
                titleKey="customerName"
                fallbackKeys={['companyName']}
                selectionMode={showCheckboxes}
                downloadStatus={customerProfileDownloadStatus(customer?.id)}
              />
            ))}
          </div>
        ) : (
          <div className="field-ops-route-list">
            {routeData?.map((route, index) => (
              <RouteListCard
                route={{
                  id: route?.routeId,
                  name: route?.route?.name,
                  numberOfCustomers: route?.route?.customerCount ?? 0,
                  beatPlanId: route?.beatPlanId ?? '',
                }}
                isFirst={index === 0}
                isLast={index === routeData?.length - 1}
                selectionMode={showCheckboxes}
                onClick={onClickRoute}
                onCheckboxToggle={onSelectItem}
              />
            ))}
          </div>
        )}
        {activityCount !== 0 ? (
          <div
            className="field-ops-customers-list-cart-button font-semibold"
            onClick={onActivityClick}
          >
            <div className="field-ops-customers-list-cart-button-main">
              <CartIcon />
              <span>{activityCount} Pending Activities</span>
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
