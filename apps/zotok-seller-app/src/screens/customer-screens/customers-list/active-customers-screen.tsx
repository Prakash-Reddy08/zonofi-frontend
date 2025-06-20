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

export const ActiveCustomersScreen: React.FC = () => {
  const {
    showCalender,
    setShowCalender,
    appliedDateRange,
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
  } = useActiveCustomersList();

  const {
    excludedCustomerIds,
    onExcludedCustomerPress,
    isExcludeLoading,
    onCustomerCheckBox,
    onCustomerItemPress,
  } = useExcludeCustomers(() =>
    fetchActiveCustomers({ pageNo: 1, pageSize: 20 })
  );

  return (
    <>
      <ScreenWrapper>
        <Header
          title="Active Customers"
          subtitle={getTextFromRange(appliedDateRange[0])}
          onLeftPress={() => {}}
          rightIcons={[SVGS.CalenderIcon]}
          onRightPress={(index) => {
            if (index === 0) setShowCalender(true);
          }}
        />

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
              color={'white'}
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
            setPendingDateRangeSelection([defaultDateRangeValue]);
          }}
          children={
            <DateRangeSelector
              dateState={pendingDateRangeSelection}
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
