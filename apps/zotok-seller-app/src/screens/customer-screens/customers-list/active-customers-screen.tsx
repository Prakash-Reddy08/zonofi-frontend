import React, { useEffect, useState } from 'react';
import './active-customers-screen.scss';
import {
  View,
  SVGS,
  Header,
  CommonModal,
  DateRangeSelector,
  CommonButton,
  SELLER_WEBAPP_ROUTES,
  ScreenWrapper,
  CustomerCard,
  SpinnerLoader,
  getTextFromRange,
  usePaginatedList,
  EmptyStateView,
} from '@zonofi/zotok-app';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import {
  ActiveCustomer,
  clearSelectedItemIds,
  dispatch,
  ErrorVariants,
  getSelectedItemIds,
  showToast,
  updateSelectedItemIds,
  useAppSelector,
  useExludeActiveCustomerMutation,
  useLazyGetActiveCustomersQuery,
} from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';

const today = moment().startOf('day');

const defaultDateRangeValue = {
  startDate: today.toDate(),
  endDate: today.toDate(),
  key: 'selection',
};
const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

export const ActiveCustomersScreen: React.FC = () => {
  const navigate = useNavigate();
  const excludedCustomerIds = useAppSelector(getSelectedItemIds);

  useEffect(() => {
    return () => {
      dispatch(clearSelectedItemIds());
    };
  }, []);

  const [showCalender, setShowCalender] = useState(false);
  const [appliedDateRange, setAppliedDateRange] = useState([
    defaultDateRangeValue,
  ]);
  const [pendingDateRangeSelection, setPendingDateRangeSelection] = useState([
    defaultDateRangeValue,
  ]);

  const [getActiveCustomersApi, activeCustomersApiResponse] =
    useLazyGetActiveCustomersQuery();
  const [updateExcludeCustomers, updateExcludeCustomersResponse] =
    useExludeActiveCustomerMutation();

  useEffect(() => {
    if (updateExcludeCustomersResponse.isSuccess) {
      dispatch(
        showToast({
          message: `${excludedCustomerIds.length} Customer Excluded`,
          type: ErrorVariants.SUCCESS,
          canDisplay: false,
          responseStatus: 'Success',
        })
      );
      fetchActiveCustomers({
        pageNo: 1,
        pageSize: 20,
      });
      dispatch(clearSelectedItemIds());
    } else if (updateExcludeCustomersResponse.isError) {
      dispatch(
        showToast({
          message: 'Error Occurred',
          type: ErrorVariants.DANGER,
          canDisplay: false,
          responseStatus: 'Danger',
        })
      );
    }
  }, [updateExcludeCustomersResponse]);

  const fetchActiveCustomers = (params: {
    pageNo: number;
    pageSize: number;
  }) => {
    getActiveCustomersApi({
      sellerWorkspaceId,
      startDate: moment(appliedDateRange[0].startDate)
        .startOf('day')
        .format('YYYY-MM-DD'),
      endDate: moment(appliedDateRange[0].endDate)
        .add(1, 'days')
        .startOf('day')
        .format('YYYY-MM-DD'),
      ...params,
    });
  };

  const {
    data: activeCustomer,
    pageNo,
    lastItemRef,
    onScroll,
    resetAll,
    isPageLoading,
  } = usePaginatedList<ActiveCustomer>({
    fetchDataApiCall: fetchActiveCustomers,
    apiResponseData: activeCustomersApiResponse?.data?.activeUsers ?? [],
    isLoading: activeCustomersApiResponse.isLoading,
    uniqueKey: 'inviteId',
    dependencies: [appliedDateRange[0].startDate, appliedDateRange[0].endDate],
  });

  const onCustomerCheckBox = (customer: ActiveCustomer) => {
    dispatch(updateSelectedItemIds(customer.inviteId));
  };

  const onCustomerItemPress = (customer: ActiveCustomer) => {
    navigate(`${SELLER_WEBAPP_ROUTES.CUSTOMER_DETAILS}/${customer.inviteId}`);
  };

  const handleSelect = (ranges: any) => {
    setPendingDateRangeSelection([
      {
        startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
        endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
        key: 'selection',
      },
    ]);
  };

  const applyNewDateRange = () => {
    setAppliedDateRange(pendingDateRangeSelection);
    resetAll();
    setShowCalender(false);
  };

  const onExcludedCustomerPress = () => {
    updateExcludeCustomers({
      sellerWorkspaceId: sellerWorkspaceId,
      exclude: true,
      inviteIds: excludedCustomerIds,
    });
  };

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
          {pageNo > 1 &&
            (activeCustomersApiResponse?.isFetching || isPageLoading) && (
              <SpinnerLoader />
            )}
        </View>

        {excludedCustomerIds?.length > 0 && (
          <View className="active-customers-button-view">
            <CommonButton
              text="Exclude Customer"
              onPress={onExcludedCustomerPress}
              spinnerStyle="active-customers-button-view-spinner"
              loading={updateExcludeCustomersResponse.isLoading}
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
