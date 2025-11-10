import React from 'react';
import './field-ops-customer-list.scss';
import {
  View,
  SVGS,
  BottomModal,
  DateRangeSelector,
  CommonButton,
  SpinnerLoader,
  EmptyStateView,
  useExcludeCustomers,
  useUrlDateRange,
  CustomerSkeleton,
  EndListView,
  useFieldOpsCustomers,
  CustomerListCard,
  FIELD_OPS_ROUTES,
} from '@zonofi/seller-hub';
import { isEmpty } from 'lodash';
import {
  clearSelectedItemIds,
  clearSelectedItemsMap,
  dispatch,
  getSelectedItemIds,
  getWorkspace,
  updateSelectedItemIds,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { BaseLayout } from '../layout';
import moment from 'moment';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';
import { useNavigate } from 'react-router-dom';

const DEFAULT_PAGE_SIZE = 20;
export const FieldOpsCustomerListScreen: React.FC = () => {
  const navigate = useNavigate();
  const excludedCustomerIds = useAppSelector(getSelectedItemIds);
  const workspace = useAppSelector(getWorkspace);

  const {
    showCalender,
    setShowCalender,
    dateRangeSelection,
    handleSelect,
    applyNewDateRange,
    fieldOpsCustomer,
    lastItemRef,
    isPageLoading,
    onScroll,
    fetchFieldOpsCustomerList,
    setDateRangeSelection,
    isLoading,
    isEndOfList,
  } = useFieldOpsCustomers();

  const { onExcludedCustomerPress, isExcludeLoading, onCustomerCheckBox } =
    useExcludeCustomers({
      inviteIds: excludedCustomerIds,
      exclude: true,
      successMessage: `${excludedCustomerIds.length} Customers Excluded`,
      refetchCustomers: () =>
        fetchFieldOpsCustomerList({ pageNo: 1, pageSize: DEFAULT_PAGE_SIZE }),
      onSuccessCall: () => dispatch(clearSelectedItemIds()),
    });

  const selectedActiveCustomers = useAppSelector(getSelectedItemIds);
  const { dateRangeFromUrl: appliedDateRange, resetRange } = useUrlDateRange();

  const onClickCustomer = (customerId: string) => {
    navigate(
      `${FIELD_OPS_ROUTES.CUSTOMER_PROFILE?.replace(':id', customerId)}`
    );
  };

  const onSelectCustomer = (customerId: string) => {
    dispatch(updateSelectedItemIds(customerId));
  };

  return (
    <>
      <BaseLayout
        headerProps={{
          title:
            excludedCustomerIds?.length > 0
              ? `${excludedCustomerIds.length} Selected`
              : 'Customers',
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
          subtitle: workspace?.user?.firstName || '',
          rightIcons: [
            { icon: SVGS.CalenderIcon, onPress: () => setShowCalender(true) },
          ],
        }}
        screenProps={{ onScroll }}
      >
        {isLoading ? (
          <CustomerSkeleton />
        ) : (
          <div
            className={`field-ops-customers-content ${
              excludedCustomerIds?.length > 0 && 'with-padding-bottom'
            }`}
          >
            {isEmpty(fieldOpsCustomer) ? (
              <EmptyStateView
                imageSrc={SVGS.NoCustomer}
                message="No Active Customers Found"
              />
            ) : (
              <>
                {fieldOpsCustomer.map((customer, index) => (
                  <CustomerListCard
                    key={customer.id}
                    customer={customer}
                    onCheckboxToggle={onSelectCustomer}
                    onCustomerSelect={onClickCustomer}
                    isFirst={index === 0}
                    isLast={index === fieldOpsCustomer.length - 1}
                    titleKey="customerName"
                    fallbackKeys={['companyName']}
                  />
                ))}
                <div ref={lastItemRef} className="customer-last-item" />
                {!isEndOfList && <SpinnerLoader />}
                {isEndOfList && <EndListView />}
              </>
            )}
          </div>
        )}
      </BaseLayout>
      {excludedCustomerIds?.length > 0 && (
        <View className="field-ops-customers-button-view">
          <CommonButton
            text="Exclude Customer"
            onPress={onExcludedCustomerPress}
            spinnerStyle="field-ops-customers-button-view-spinner"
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
