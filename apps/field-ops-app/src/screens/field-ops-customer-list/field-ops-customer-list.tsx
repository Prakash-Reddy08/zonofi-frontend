import React from 'react';
import './field-ops-customer-list.scss';
import {
  SVGS,
  BottomModal,
  DateRangeSelector,
  CommonButton,
  SpinnerLoader,
  EmptyStateView,
  useUrlDateRange,
  CustomerSkeleton,
  EndListView,
  useFieldOpsCustomers,
  CustomerListCard,
  ChipFilterItem,
  RouteListCard,
  NetworkStatus,
} from '@zonofi/seller-hub';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getAllCustomersCart,
  getSelectedItemIds,
  getWorkspace,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../layout';
import moment from 'moment';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { ReactComponent as CartIcon } from '@zonofi/svg-icons/cart.svg';
import { ReactComponent as ArrowRightIcon } from '@zonofi/svg-icons/arrow_right.svg';

export const FieldOpsCustomerListScreen: React.FC = () => {
  const selectedCustomerIds = useAppSelector(getSelectedItemIds);
  const workspace = useAppSelector(getWorkspace);
  const selectedActiveCustomers = useAppSelector(getSelectedItemIds);
  const cartData = useAppSelector(getAllCustomersCart);

  const {
    showCalender,
    setShowCalender,
    dateRangeSelection,
    handleSelect,
    applyNewDateRange,
    fieldOpsCustomer,
    lastItemRef,
    onScroll,
    fetchFieldOpsCustomerList,
    setDateRangeSelection,
    isLoading,
    isEndOfList,
    selectedTab,
    setSelectedTab,
    showCheckboxes,
    setShowCheckboxes,
    tabs,
    onSelectItem,
    onClickCustomer,
    isEmptyData,
    routeData,
    lastItemRefRoute,
    resetAllRoute,
    pageNoRoute,
    onScrollRoute,
    isPageLoadingRoute,
    isEndOfListRoute,
    onClickRoute,
    onCartClick,
  } = useFieldOpsCustomers();

  const { dateRangeFromUrl: appliedDateRange, resetRange } = useUrlDateRange();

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
          onScroll,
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
              <>
                {fieldOpsCustomer.map((customer, index) => (
                  <CustomerListCard
                    key={customer.id}
                    customer={{
                      id: customer?.id,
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
                  />
                ))}
                <div ref={lastItemRef} className="customer-last-item" />
                {!isEndOfList && <SpinnerLoader />}
                {isEndOfList && <EndListView />}
              </>
            ) : (
              <>
                {routeData?.map((i, index) => (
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
                ))}
                <div ref={lastItemRefRoute} className="customer-last-item" />
                {!isEndOfListRoute && <SpinnerLoader />}
                {isEndOfListRoute && <EndListView />}
              </>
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
      </BaseLayout>

      <BottomModal
        isVisible={showCalender}
        title="Date Selection"
        leftText="Close"
        onLeftAction={() => setShowCalender(false)}
        rightText="Reset"
        onRightAction={() => {
          resetRange();
          setDateRangeSelection(null);
          setShowCalender(false);
        }}
        children={
          <DateRangeSelector
            dateState={[
              {
                key: 'selection',
                startDate: moment(dateRangeSelection.startDate).toDate(),
                endDate: moment(dateRangeSelection.endDate).toDate(),
              },
            ]}
            onDateChange={handleSelect}
          />
        }
        showDivider
        bottomButton="Apply"
        onBottomAction={applyNewDateRange}
      />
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
