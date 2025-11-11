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
  FIELD_OPS_ROUTES,
  ChipFilterItem,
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
import { ReactComponent as DownloadIcon } from '@zonofi/svg-icons/download.svg';
import { useNavigate } from 'react-router-dom';

const DEFAULT_PAGE_SIZE = 20;
export const FieldOpsCustomerListScreen: React.FC = () => {
  const navigate = useNavigate();
  const selectedCustomerIds = useAppSelector(getSelectedItemIds);
  const workspace = useAppSelector(getWorkspace);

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
  } = useFieldOpsCustomers();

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
            selectedCustomerIds?.length > 0
              ? `${selectedCustomerIds.length} Selected`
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
            // { icon: SVGS.CalenderIcon, onPress: () => setShowCalender(true) },
            {
              icon: <DownloadIcon color="#ffffff" />,
              onPress: () => setShowCheckboxes(!showCheckboxes),
            },
          ],
        }}
        screenProps={{ onScroll }}
      >
        <div className="field-ops-customer-tabs">
          {tabs?.map((i, idx) => {
            return (
              <ChipFilterItem
                id={i.name}
                onPress={() => {
                  setSelectedTab(i?.id);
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
          <div
            className={`field-ops-customers-content ${
              selectedCustomerIds?.length > 0 && 'with-padding-bottom'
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
                    selectionMode={showCheckboxes}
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
      {selectedCustomerIds?.length > 0 && (
        <div className="field-ops-customers-button-view">
          <CommonButton
            text="Download"
            onPress={() => {}}
            spinnerStyle="field-ops-customers-button-view-spinner"
            loading={false}
            spinnerColor={'white'}
          />
        </div>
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
