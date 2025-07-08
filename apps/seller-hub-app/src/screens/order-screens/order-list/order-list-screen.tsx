import React, { useState } from 'react';
import './order-list-screen.scss';
import {
  CommonModal,
  DateRangeSelector,
  SVGS,
  View,
  OrderCard,
  SpinnerLoader,
  getTextFromRange,
  EmptyStateView,
  useOrderList,
  StatusFilters,
  SearchWithFilter,
  SearchByCriteria,
  SearchCriteriaItems,
  useUrlDateRange,
  FilterModal,
  DateRangeFilter,
} from '@zonofi/seller-hub';
import { isEmpty } from 'lodash';
import { OrderDataResponse } from '@zonofi/zono-money-store';
import { BaseLayout } from '../../../layout';
import moment from 'moment';
import { ReactComponent as FilterIcon } from '@zonofi/svg-icons/filter-icon.svg';

export const OrderListScreen: React.FC = () => {
  const {
    showCalender,
    setShowCalender,
    dateRangeSelection,
    setDateRangeSelection,
    handleSelect,
    applyNewDateRange,
    ordersData,
    pageNo,
    lastItemRef,
    isPageLoading,
    lastPath,
    onOrderItemPress,
    titleMap,
    emptyStateMap,
    statusFilters,
    updateStatusFilter,
    onScroll,
    onSearchCancel,
  } = useOrderList();

  const [showFilter, setShowFilter] = useState(false);

  const searchCriterias: SearchCriteriaItems[] = [
    {
      id: 'searchKeyword',
      name: 'Order Number',
      placeholder: 'Search by Order Number',
      searchResults: [],
      onSearch: () => {},
    },
    {
      id: 'customerId',
      name: 'Customer',
      placeholder: 'Search by customer',
      searchResults: [],
      onSearch: () => {},
    },
    {
      id: 'userId',
      name: 'Team Member',
      placeholder: 'Search by team member',
      searchResults: [],
      onSearch: () => {},
    },
    {
      id: 'productVariantId',
      name: 'Product',
      placeholder: 'Search by product',
      searchResults: [],
      onSearch: () => {},
    },
  ];

  const [selectedCriteria, setSelectedCriteria] = useState(
    searchCriterias[0].id
  );

  const { dateRangeSelection: appliedDateRange, resetRange } =
    useUrlDateRange();

  return (
    <>
      <BaseLayout
        headerProps={{
          title: titleMap[lastPath as string],
          subtitle: getTextFromRange(appliedDateRange),

          rightIcons: [
            {
              icon: <FilterIcon color="#ffffff" />,
              onPress: () => setShowFilter(true),
            },
            {
              icon: (
                <DateRangeFilter
                  dateRange={dateRangeSelection}
                  setDateRange={(datesRange) => {
                    setDateRangeSelection(datesRange);
                    applyNewDateRange(datesRange);
                  }}
                  handleCustomRange={() => setShowCalender(true)}
                />
              ),
              allowCustomStyle: true,
            },
          ],
        }}
        screenProps={{ onScroll }}
      >
        <SearchWithFilter
          searchElement={(cancelBtn) => (
            <SearchByCriteria
              cancelButton={cancelBtn}
              criterias={searchCriterias}
              onSelectCriteria={setSelectedCriteria}
              selectedCriteria={selectedCriteria}
            />
          )}
          filterElement={
            <StatusFilters
              items={statusFilters}
              onItemPress={({ id }) => updateStatusFilter(id)}
            />
          }
          onSearchCancel={onSearchCancel}
        />
        <View className="order-list-content">
          {isEmpty(ordersData) && (
            <EmptyStateView
              imageSrc={emptyStateMap[lastPath as string]?.image}
              message={emptyStateMap[lastPath as string]?.message}
            />
          )}

          {ordersData.map((orderItem: OrderDataResponse) => (
            <OrderCard
              key={orderItem.id}
              orderItem={orderItem}
              onOrderItemPress={onOrderItemPress}
            />
          ))}

          <View ref={lastItemRef} />
          {pageNo > 1 && isPageLoading && <SpinnerLoader />}
        </View>
      </BaseLayout>

      {showCalender && (
        <CommonModal
          title={'Date Selection'}
          leftText={'Close'}
          onLeftAction={() => setShowCalender(false)}
          rightText={'Reset'}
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
          bottomButton={'Apply'}
          onBottomAction={applyNewDateRange}
        />
      )}

      <FilterModal onClose={() => setShowFilter(false)} open={showFilter} />
    </>
  );
};
