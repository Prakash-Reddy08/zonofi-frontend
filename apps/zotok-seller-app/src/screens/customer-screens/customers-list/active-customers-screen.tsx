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
} from '@zonofi/zotok-app';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import {
  ActiveCustomer,
  useLazyGetActiveCustomersQuery,
} from '@zonofi/zono-money-store';
import { uniqBy } from 'lodash';
import CircularProgress from '@mui/material/CircularProgress';

export const ActiveCustomersScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isPageLoading, setIsPageLoading] = useState(false);
  const [pageNo, setPageNo] = useState(1);

  const [showCalender, setShowCalender] = useState<boolean>(false);
  const [customerIds, setCustomerIds] = useState<string[]>([]);
  const [activeCustomer, setActiveCustomer] = useState<ActiveCustomer[]>([]);

  const [getActiveCustomersApi, activeCustomersApiResponse] =
    useLazyGetActiveCustomersQuery();

  const defaultInitialDates = {
    startDate: moment(),
    endDate: moment(),
  };
  const [dateState, setDateState] = useState([
    {
      startDate: defaultInitialDates.startDate.toDate(),
      endDate: defaultInitialDates.endDate.toDate(),
      key: 'selection',
    },
  ]);

  const handleSelect = (ranges: any) => {
    setDateState([
      {
        startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
        endDate: moment(ranges.selection.endDate).utc().endOf('day').toDate(),
        key: 'selection',
      },
    ]);
  };

  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

  useEffect(() => {
    getActiveCustomers();
  }, [pageNo]);

  const getActiveCustomers = () => {
    getActiveCustomersApi({
      sellerWorkspaceId: sellerWorkspaceId,
      pageNo: pageNo,
      pageSize: 20,
      startDate: moment(dateState[0].startDate?.toString())
        .subtract(7, 'days')
        .startOf('day')
        .format('YYYY-MM-DD'),
      endDate: dateState[0].endDate
        ? moment(dateState[0].endDate?.toString())
            .add(1, 'days')
            .startOf('day')
            .format('YYYY-MM-DD')
        : moment(dateState[0].startDate?.toString())
            .add(1, 'days')
            .startOf('day')
            .format('YYYY-MM-DD'),
    });
  };

  useEffect(() => {
    if (
      !activeCustomersApiResponse.isLoading &&
      activeCustomersApiResponse?.data
    ) {
      let activeCustomerData =
        activeCustomersApiResponse.data.activeUsers ?? [];

      setActiveCustomer((prevData) => {
        const mergedOrders =
          pageNo === 1
            ? activeCustomerData
            : [...prevData, ...activeCustomerData];
        return uniqBy(mergedOrders, 'inviteId');
      });
    }
    setIsPageLoading(false);
  }, [activeCustomersApiResponse, pageNo]);

  const onCustomerCheckBox = (customer: ActiveCustomer) => {
    setCustomerIds((prevIds) => {
      if (prevIds.includes(customer.inviteId)) {
        return prevIds.filter((inviteId) => inviteId !== customer.inviteId);
      } else {
        return [...prevIds, customer.inviteId];
      }
    });
  };

  const onCustomerItemPress = (customer: ActiveCustomer) => {
    navigate(`${SELLER_WEBAPP_ROUTES.CUSTOMER_DETAILS}/${customer.inviteId}`);
  };

  const lastItemRef = useRef<null | HTMLDivElement>(null);

  const onScroll = () => {
    if (lastItemRef && lastItemRef?.current) {
      const elementInViewport = (element: HTMLDivElement) => {
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.bottom - 10 <= window.innerHeight;
      };

      const reachedBottom = elementInViewport(lastItemRef?.current);

      if (
        reachedBottom &&
        !activeCustomersApiResponse?.isLoading &&
        !isPageLoading
      ) {
        setPageNo(pageNo + 1);
        setIsPageLoading(true);
      }
    }
  };

  return (
    <React.Fragment>
      <ScreenWrapper>
        <Header
          title={'Active Customers'}
          subtitle={moment(dateState[0].startDate).format('DD MMM YYYY')}
          onLeftPress={() => {}}
          rightIcons={[SVGS.CalenderIcon]}
          onRightPress={(index) => {
            if (index === 0) {
              setShowCalender(true);
            }
          }}
        />

        <View
          onScroll={onScroll}
          className={`active-customers-content ${
            customerIds.length > 0 ? 'with-padding-bottom' : 'no-padding-bottom'
          }`}
        >
          {activeCustomer?.map((customer, index) => {
            return (
              <CustomerCard
                key={index}
                customer={customer}
                onCheckboxToggle={onCustomerCheckBox}
                selectedIds={customerIds}
                onCustomerSelect={onCustomerItemPress}
                isFirst={index === 0}
                isLast={index === activeCustomer?.length - 1}
              />
            );
          })}
          <View ref={lastItemRef} className="last-item-ref" />
          {activeCustomersApiResponse?.isLoading && pageNo !== 1 && (
            <View className="active-customer-list-loading">
              <CircularProgress color="inherit" size={24} />
            </View>
          )}
        </View>

        {customerIds.length > 0 && (
          <View className="active-customers-button-view">
            <CommonButton text={'Exclude Customer'} onPress={() => {}} />
          </View>
        )}
      </ScreenWrapper>

      {showCalender && (
        <CommonModal
          title={'Date Selection'}
          leftText={'Close'}
          onLeftAction={() => setShowCalender(false)}
          rightText={'Reset'}
          onRightAction={() => {}}
          children={
            <DateRangeSelector
              dateState={dateState}
              onDateChange={handleSelect}
            />
          }
          showDivider
          bottomButton={'Apply'}
          onBottomAction={() => setShowCalender(false)}
        />
      )}
    </React.Fragment>
  );
};
