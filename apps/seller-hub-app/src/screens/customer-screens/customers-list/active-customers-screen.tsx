import React from 'react';
import './active-customers-screen.scss';
import {
  View,
  SVGS,
  BottomModal,
  DateRangeSelector,
  CommonButton,
  CustomerCard,
  SpinnerLoader,
  getTextFromRange,
  EmptyStateView,
  useActiveCustomersList,
  useExcludeCustomers,
  useUrlDateRange,
  CustomerSkeleton,
  EndListView,
} from '@zonofi/seller-hub';
import { isEmpty } from 'lodash';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getSelectedItemIds,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../../layout';
import moment from 'moment';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';

const DEFAULT_PAGE_SIZE = 20;
export const ActiveCustomersScreen: React.FC<{ sendLedger?: boolean }> = ({
  sendLedger = false,
}) => {
  console.log('sendLedger : ', sendLedger);
  const excludedCustomerIds = useAppSelector(getSelectedItemIds);

  const {
    showCalender,
    setShowCalender,
    dateRangeSelection,
    handleSelect,
    applyNewDateRange,
    activeCustomer,
    lastItemRef,
    isPageLoading,
    onScroll,
    fetchActiveCustomers,
    setDateRangeSelection,
    isLoading,
    isEndOfList,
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
    sendLedger,
  });

  const selectedActiveCustomers = useAppSelector(getSelectedItemIds);
  const { dateRangeFromUrl: appliedDateRange, resetRange } = useUrlDateRange();

  return (
    <>
      <BaseLayout
        headerProps={{
          title:
            excludedCustomerIds?.length > 0
              ? `${excludedCustomerIds.length} Selected`
              : sendLedger
                ? 'Send Ledger'
                : 'Active Customers',
          ...(selectedActiveCustomers?.length > 0 && {
            leftIcon: {
              icon: <BackArrow color="#ffffff" />,
              onPress: () => {
                dispatch(clearSelectedItemIds());
                dispatch(clearSelectedItemsMap());
              },
            },
            layout: {
              usingBaseLayout: selectedActiveCustomers?.length === 0,
            },
          }),
          subtitle:
            excludedCustomerIds?.length > 0
              ? ''
              : getTextFromRange(appliedDateRange),
          rightIcons: [
            { icon: SVGS.CalenderIcon, onPress: () => setShowCalender(true) },
          ],
        }}
        screenProps={{ onScroll }}
      >
        {isLoading ? (
          <CustomerSkeleton />
        ) : (
          <View
            className={`active-customers-content
            ${excludedCustomerIds?.length > 0 && 'with-padding-bottom'}`}
          >
            {isEmpty(activeCustomer) ? (
              <EmptyStateView
                imageSrc={SVGS.NoCustomer}
                message="No Active Customers Found"
              />
            ) : (
              <>
                {activeCustomer.map((customer, index) => (
                  <CustomerCard
                    key={customer.inviteId}
                    customer={customer}
                    onCheckboxToggle={onCustomerCheckBox}
                    onCustomerSelect={onCustomerItemPress}
                    isFirst={index === 0}
                    isLast={index === activeCustomer.length - 1}
                    selectionMode={sendLedger ? 'null' : 'multiple'}
                    titleKey="customerName"
                    fallbackKeys={['companyName']}
                  />
                ))}
                <div ref={lastItemRef} className="customer-last-item" />
                {!isEndOfList && <SpinnerLoader />}
                {isEndOfList && <EndListView />}
              </>
            )}
          </View>
        )}
      </BaseLayout>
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
    </>
  );
};
