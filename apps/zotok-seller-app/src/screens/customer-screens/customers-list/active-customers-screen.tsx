import React, { useEffect, useRef, useState } from 'react';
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
} from '@zonofi/zotok-app';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import {
  ActiveCustomer,
  useLazyGetActiveCustomersQuery,
} from '@zonofi/zono-money-store';
import { uniqBy } from 'lodash';

const today = moment().startOf('day');

const defaultDateRangeValue = {
  startDate: today.toDate(),
  endDate: today.toDate(),
  key: 'selection',
};

export const ActiveCustomersScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [pageNo, setPageNo] = useState(1);

  const [showCalender, setShowCalender] = useState(false);
  const [customerIds, setCustomerIds] = useState<string[]>([]);
  const [activeCustomer, setActiveCustomer] = useState<ActiveCustomer[]>([]);

  const [getActiveCustomersApi, activeCustomersApiResponse] =
    useLazyGetActiveCustomersQuery();

  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

  const [appliedDateRange, setAppliedDateRange] = useState([
    defaultDateRangeValue,
  ]);
  const [pendingDateRangeSelection, setPendingDateRangeSelection] = useState([
    defaultDateRangeValue,
  ]);

  const fetchedPagesRef = useRef<Set<number>>(new Set());
  const lastItemRef = useRef<HTMLDivElement | null>(null);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const hasMoreDataRef = useRef(true);

  const handleSelect = (ranges: any) => {
    setPendingDateRangeSelection([
      {
        startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
        endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
        key: 'selection',
      },
    ]);
  };

  const getActiveCustomers = async (currentPage: number) => {
    if (fetchedPagesRef.current.has(currentPage) || !hasMoreDataRef.current)
      return;

    fetchedPagesRef.current.add(currentPage);

    await getActiveCustomersApi({
      sellerWorkspaceId,
      pageNo: currentPage,
      pageSize: 20,
      startDate: moment(appliedDateRange[0].startDate)
        .startOf('day')
        .format('YYYY-MM-DD'),
      endDate: moment(appliedDateRange[0].endDate)
        .add(1, 'days')
        .startOf('day')
        .format('YYYY-MM-DD'),
    });
  };

  useEffect(() => {
    getActiveCustomers(pageNo);
  }, [pageNo, appliedDateRange[0].startDate, appliedDateRange[0].endDate]);

  useEffect(() => {
    if (
      !activeCustomersApiResponse.isLoading &&
      activeCustomersApiResponse?.data
    ) {
      const responseCustomers =
        activeCustomersApiResponse.data.activeUsers ?? [];

      setActiveCustomer((prevData) => {
        const merged =
          pageNo === 1
            ? responseCustomers
            : [...prevData, ...responseCustomers];
        return uniqBy(merged, 'inviteId');
      });

      if (responseCustomers.length < 20) {
        hasMoreDataRef.current = false;
      }
      setIsPageLoading(false);
    }
  }, [activeCustomersApiResponse.data]);

  const onCustomerCheckBox = (customer: ActiveCustomer) => {
    setCustomerIds((prevIds) =>
      prevIds.includes(customer.inviteId)
        ? prevIds.filter((id) => id !== customer.inviteId)
        : [...prevIds, customer.inviteId]
    );
  };

  const onCustomerItemPress = (customer: ActiveCustomer) => {
    navigate(`${SELLER_WEBAPP_ROUTES.CUSTOMER_DETAILS}/${customer.inviteId}`);
  };

  const onScroll = () => {
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

    scrollTimeout.current = setTimeout(() => {
      const node = lastItemRef.current;
      const justReset = pageNo === 1 && activeCustomer.length === 0;

      if (
        node &&
        !activeCustomersApiResponse?.isLoading &&
        !isPageLoading &&
        hasMoreDataRef.current &&
        !justReset
      ) {
        const rect = node.getBoundingClientRect();
        const reachedBottom = rect.bottom - 10 <= window.innerHeight;
        if (reachedBottom) {
          setPageNo((prev) => prev + 1);
          setIsPageLoading(true);
        }
      }
    }, 100);
  };

  console.log('isPageLoading--', isPageLoading);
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
              customerIds.length > 0
                ? 'with-padding-bottom'
                : 'no-padding-bottom'
            }
          `}
        >
          {activeCustomer.map((customer, index) => (
            <CustomerCard
              key={index}
              customer={customer}
              onCheckboxToggle={onCustomerCheckBox}
              selectedIds={customerIds}
              onCustomerSelect={onCustomerItemPress}
              isFirst={index === 0}
              isLast={index === activeCustomer.length - 1}
            />
          ))}
          <View ref={lastItemRef} className="last-item-ref" />
          {pageNo > 1 && activeCustomersApiResponse?.isFetching && (
            <SpinnerLoader />
          )}
        </View>

        {customerIds.length > 0 && (
          <View className="active-customers-button-view">
            <CommonButton text="Exclude Customer" onPress={() => {}} />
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
          onBottomAction={() => {
            setAppliedDateRange(pendingDateRangeSelection);
            setPageNo(1);
            setActiveCustomer([]);
            hasMoreDataRef.current = true;
            fetchedPagesRef.current?.clear();
            setShowCalender(false);
          }}
        />
      )}
    </>
  );
};
