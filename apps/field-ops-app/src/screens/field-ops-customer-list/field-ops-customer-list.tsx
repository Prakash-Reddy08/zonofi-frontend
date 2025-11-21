import React from 'react';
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

export const FieldOpsCustomerListScreen: React.FC = () => {
  const selectedCustomerIds = useAppSelector(getSelectedItemIds);
  const workspace = useAppSelector(getWorkspace);
  const selectedActiveCustomers = useAppSelector(getSelectedItemIds);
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
    isEmptyData,
    routeData,
    onClickRoute,
    onCartClick,
  } = useFieldOpsCustomers();

  const { downloadCatalogForCustomers } = useCatalogDownlaodForCustomer();

  return (
    <>
      <BaseLayout
        headerProps={{
          title:
            selectedCustomerIds?.length > 0
              ? `${selectedCustomerIds.length} Selected`
              : 'Beat Plan',
          ...(selectedActiveCustomers?.length > 0 && {
            leftIcon: {
              icon: <BackArrow color="#ffffff" />,
              onPress: () => {
                setShowCheckboxes(false);
                dispatch(clearSelectedItemIds());
                dispatch(clearSelectedItemsMap());
              },
            },
            layout: {
              usingBaseLayout: selectedActiveCustomers?.length === 0,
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
          childrenClassName: 'field-ops-customers-list',
        }}
      >
        <div className="field-ops-customer-tabs">
          {tabs?.map((i, idx) => {
            return (
              <ChipFilterItem
                id={i.name}
                onPress={() => {
                  setSelectedTab(i?.id);
                  setShowCheckboxes(false);
                  dispatch(clearSelectedItemIds());
                }}
                selected={selectedTab === i?.id}
                value={i?.name}
                key={idx}
              />
            );
          })}
        </div>
        {isLoading ? (
          <CustomerSkeleton />
        ) : (
          <div className={`field-ops-customers-content`}>
            {isEmptyData ? (
              <EmptyStateView
                imageSrc={SVGS.NoCustomer}
                message="No Active Customers Found"
              />
            ) : selectedTab === 0 ? (
              fieldOpsCustomer.map((customer, index) => (
                <CustomerListCard
                  key={customer.id}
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
                  downloadStatus={customerProfileDownloadStatus(customer?.id)}
                />
              ))
            ) : (
              routeData?.map((i, index) => (
                <RouteListCard
                  route={{
                    id: i?.routeId,
                    name: i?.route?.name,
                    numberOfCustomers: 0,
                  }}
                  isFirst={index === 0}
                  isLast={index === routeData?.length - 1}
                  selectionMode={showCheckboxes}
                  onClick={onClickRoute}
                  onCheckboxToggle={onSelectItem}
                />
              ))
            )}
          </div>
        )}
        {selectedCustomerIds?.length > 0 && (
          <div className="field-ops-customers-button">
            <CommonButton
              text="Download Products"
              onPress={() => {
                downloadCatalogForCustomers(
                  selectedCustomerIds,
                  setShowCheckboxes,
                  selectedTab
                );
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
