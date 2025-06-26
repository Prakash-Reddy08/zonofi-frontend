import React from 'react';
import './active-customers-screen.scss';
import {
  View,
  SVGS,
  Header,
  CommonModal,
  DateRangeSelector,
  CommonButton,
  ScreenWrapper,
  CustomerCard,
  SpinnerLoader,
  getTextFromRange,
  EmptyStateView,
  useActiveCustomersList,
  useExcludeCustomers,
  defaultDateRangeValue,
} from '@zonofi/zotok-app';
import { isEmpty } from 'lodash';
import {
  clearSelectedItemIds,
  dispatch,
  getSelectedItemIds,
  updateAppliedDateRange,
  useAppSelector,
} from '@zonofi/zono-money-store';

const DEFAULT_PAGE_SIZE = 20;
export const ActiveCustomersScreen: React.FC = () => {
  const excludedCustomerIds = useAppSelector(getSelectedItemIds);

  const {
    showCalender,
    setShowCalender,
    pendingDateRangeSelection,
    handleSelect,
    applyNewDateRange,
    activeCustomer,
    pageNo,
    lastItemRef,
    onScroll,
    isPageLoading,
    fetchActiveCustomers,
    setPendingDateRangeSelection,
    appliedDateRange,
  } = useActiveCustomersList();

  const {
    onExcludedCustomerPress,
    isExcludeLoading,
    onCustomerCheckBox,
    onCustomerItemPress,
  } = useExcludeCustomers({
    inviteIds: excludedCustomerIds,
    exclude: true,
    successMessage: `${excludedCustomerIds.length} Customers Excluded`,
    refetchCustomers: () =>
      fetchActiveCustomers({ pageNo: 1, pageSize: DEFAULT_PAGE_SIZE }),
    onSuccessCall: () => dispatch(clearSelectedItemIds()),
  });

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Active Customers',
          subtitle: getTextFromRange(appliedDateRange),
          onLeftPress: () => {},
          rightIcons: [SVGS.CalenderIcon],
          onRightPress: (index) => {
            if (index === 0) setShowCalender(true);
          },
        }}
      >
        <View
          onScroll={onScroll}
          className={`active-customers-content 
            ${
              excludedCustomerIds?.length > 0
                ? 'with-padding-bottom'
                : 'no-padding-bottom'
            }`}
        >
          {isEmpty(activeCustomer) && (
            <EmptyStateView
              imageSrc={SVGS.NoCustomer}
              message="No Active Customers Found"
            />
          )}
          {activeCustomer.map((customer, index) => (
            <CustomerCard
              key={customer.inviteId}
              customer={customer}
              onCheckboxToggle={onCustomerCheckBox}
              onCustomerSelect={onCustomerItemPress}
              isFirst={index === 0}
              isLast={index === activeCustomer.length - 1}
            />
          ))}
          <View ref={lastItemRef} className="last-item-ref" />
          {pageNo > 1 && isPageLoading && <SpinnerLoader />}
        </View>

        {excludedCustomerIds?.length > 0 && (
          <View className="active-customers-button-view">
            <CommonButton
              text="Exclude Customer"
              onPress={onExcludedCustomerPress}
              spinnerStyle="active-customers-button-view-spinner"
              loading={isExcludeLoading}
              spinnerColor={'white'}
            />
          </View>
        )}
      </ScreenWrapper>

      {showCalender && (
        <CommonModal
          title="Date Selection"
          leftText="Close"
          onLeftAction={() => setShowCalender(false)}
          rightText="Reset"
          onRightAction={() => {
            setPendingDateRangeSelection(defaultDateRangeValue);
            dispatch(updateAppliedDateRange(defaultDateRangeValue));
          }}
          children={
            <DateRangeSelector
              dateState={[pendingDateRangeSelection]}
              onDateChange={handleSelect}
            />
          }
          showDivider
          bottomButton="Apply"
          onBottomAction={applyNewDateRange}
        />
      )}
    </>
  );
};
