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
} from '@zonofi/seller-hub';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getAllCustomersCart,
  getCustomerProfileSyncStatusForCustomer,
  getSelectedItemIds,
  getWorkspace,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../layout';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { ReactComponent as CartIcon } from '@zonofi/svg-icons/cart.svg';
import { ReactComponent as ArrowRightIcon } from '@zonofi/svg-icons/arrow_right.svg';
import { useSearchParams } from 'react-router-dom';
import { useVirtualizer } from '@tanstack/react-virtual';

export const FieldOpsCustomerListScreen: React.FC = () => {
  const [_, setSearchParams] = useSearchParams();

  const selectedCustomerIds = useAppSelector(getSelectedItemIds);
  const workspace = useAppSelector(getWorkspace);
  const cartData = useAppSelector(getAllCustomersCart);
  const customerProfileDownloadStatus = useAppSelector(
    getCustomerProfileSyncStatusForCustomer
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
  } = useFieldOpsCustomers();

  const { downloadCatalogForCustomers } = useCatalogDownlaodForCustomer();

  const parentRef = useRef<HTMLDivElement | null>(null);
  const customerCardRef = useRef<HTMLDivElement | null>(null);
  const data = selectedTab === 0 ? fieldOpsCustomer : (routeData ?? []);

  const virtualizer = useVirtualizer({
    count: data.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () =>
      customerCardRef.current?.getBoundingClientRect().height || 58,
    overscan: 8,
  });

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

  console.log('isEmpty : ', isEmptyData, ' routesData : ', routeData);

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
            // { icon: SVGS.CalenderIcon, onPress: () => setShowCalender(true) },
            {
              icon: <DownloadIcon color="#ffffff" />,
              onPress: () => {
                setShowCheckboxes(!showCheckboxes);
                dispatch(clearSelectedItemIds());
              },
            },
          ],
        }}
        screenProps={{
          childrenClassName: 'field-ops-customers-list bottom-padding',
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
        <div className="field-ops-customer-tabs">
          {tabs?.map((i, idx) => {
            return (
              <ChipFilterItem
                key={idx}
                id={i.name}
                onPress={() => {
                  setSearchParams({ tab: i?.id.toString() });
                  setSelectedTab(i?.id);
                  setShowCheckboxes(false);
                  dispatch(clearSelectedItemIds());
                }}
                selected={selectedTab === i?.id}
                value={i?.name}
              />
            );
          })}
        </div>
        {isEmptyData ? (
          <EmptyStateView
            key={`${selectedTab}`}
            imageSrc={SVGS.NoCustomer}
            message="No Active Customers Found"
          />
        ) : (
          <div ref={parentRef} className="field-ops-customers-content">
            <div
              style={{
                height: virtualizer.getTotalSize(),
                width: '100%',
                position: 'relative',
              }}
            >
              {virtualizer.getVirtualItems().map((virtualRow) => {
                const index = virtualRow.index;

                if (selectedTab === 0) {
                  const customer = fieldOpsCustomer[index];
                  return (
                    <div
                      key={customer.id}
                      ref={virtualizer.measureElement}
                      className="field-ops-customer-list-card"
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        transform: `translateY(${virtualRow.start}px)`,
                      }}
                    >
                      <CustomerListCard
                        customer={{
                          id: customer?.id,
                          customerName: customer?.name,
                          companyName: customer?.companyName,
                          phone: customer?.phone,
                          activity: customer?.activity,
                        }}
                        onCheckboxToggle={onSelectItem}
                        onCustomerSelect={onClickCustomer}
                        isFirst={index === 0}
                        isLast={index === fieldOpsCustomer.length - 1}
                        titleKey="customerName"
                        fallbackKeys={['companyName']}
                        selectionMode={showCheckboxes}
                        downloadStatus={customerProfileDownloadStatus(
                          customer?.id
                        )}
                        customerCardRef={customerCardRef}
                      />
                    </div>
                  );
                }

                const route = routeData[index];
                return (
                  <div
                    key={route.routeId}
                    ref={virtualizer.measureElement}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      transform: `translateY(${virtualRow.start}px)`,
                    }}
                  >
                    <RouteListCard
                      route={{
                        id: route?.routeId,
                        name: route?.route?.name,
                        numberOfCustomers: 0,
                      }}
                      isFirst={index === 0}
                      isLast={index === routeData?.length - 1}
                      selectionMode={showCheckboxes}
                      onClick={onClickRoute}
                      onCheckboxToggle={onSelectItem}
                    />
                  </div>
                );
              })}
            </div>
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
                  selectedTab,
                  totalCustomers: selectedCustomerIds.length,
                });
              }}
              spinnerStyle="field-ops-customers-button-view-spinner"
              loading={false}
              spinnerColor={'white'}
            />
          </div>
        )}
      </BaseLayout>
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
    </>
  );
};
