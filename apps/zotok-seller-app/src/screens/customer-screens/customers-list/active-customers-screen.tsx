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
} from '@zonofi/zotok-app';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import { useLazyGetActiveCustomersQuery } from '@zonofi/zono-money-store';

interface ActiveCustomer {
  id: number;
  name: string;
  mobile: string;
}

const demoUsers: ActiveCustomer[] = [
  { id: 1, name: 'Aarav Mehta', mobile: '9876543210' },
  { id: 2, name: 'Sanya Kapoor', mobile: '9123456780' },
  { id: 3, name: 'Rohan Verma', mobile: '9988776655' },
  { id: 4, name: 'Priya Nair', mobile: '9012345678' },
  { id: 5, name: 'Kunal Sharma', mobile: '9345678901' },
  { id: 6, name: 'Ishita Malhotra', mobile: '9765432109' },
  { id: 7, name: 'Aditya Joshi', mobile: '9456123789' },
  { id: 8, name: 'Neha Saxena', mobile: '9871203456' },
  { id: 9, name: 'Rahul Deshmukh', mobile: '9642357810' },
  { id: 10, name: 'Tanya Bansal', mobile: '9345612870' },
  { id: 11, name: 'Vikram Reddy', mobile: '9500032167' },
  { id: 12, name: 'Anjali Menon', mobile: '9786541230' },
  { id: 13, name: 'Yash Thakur', mobile: '9112345690' },
  { id: 14, name: 'Sneha Kulkarni', mobile: '9991234560' },
  { id: 15, name: 'Arjun Bhatt', mobile: '9623789451' },
  { id: 16, name: 'Meera Iyer', mobile: '9876512340' },
  { id: 17, name: 'Karan Khanna', mobile: '9898674532' },
  { id: 18, name: 'Divya Rao', mobile: '9123098754' },
  { id: 19, name: 'Siddharth Jain', mobile: '9345098712' },
  { id: 20, name: 'Ritika Kapoor', mobile: '9810023489' },
  { id: 21, name: 'Aman Choudhary', mobile: '9001234789' },
  { id: 22, name: 'Lavanya Pillai', mobile: '9912345807' },
  { id: 23, name: 'Harsh Vora', mobile: '9534127890' },
  { id: 24, name: 'Nikita Sinha', mobile: '9887098123' },
  { id: 25, name: 'Devansh Rana', mobile: '9091234765' },
  { id: 26, name: 'Pooja Sehgal', mobile: '9801234567' },
  { id: 27, name: 'Raghav Singh', mobile: '9980123456' },
  { id: 28, name: 'Juhi Mishra', mobile: '9678234561' },
  { id: 29, name: 'Manav Kaul', mobile: '9345567890' },
  { id: 30, name: 'Simran Lamba', mobile: '9977001234' },
];

export const ActiveCustomersScreen: React.FC = () => {
  const navigate = useNavigate();
  const pageNo = 1;

  const [showCalender, setShowCalender] = useState<boolean>(false);
  const [customerIds, setCustomerIds] = useState<number[]>([]);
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
  }, []);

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

  const onCustomerCheckBox = (customer: ActiveCustomer) => {
    setCustomerIds((prevIds) => {
      if (prevIds.includes(customer.id)) {
        return prevIds.filter((id) => id !== customer.id);
      } else {
        return [...prevIds, customer.id];
      }
    });
  };

  const onCustomerItemPress = (customer: ActiveCustomer) => {
    navigate(`${SELLER_WEBAPP_ROUTES.CUSTOMER_DETAILS}/${customer.id}`);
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
          className={`active-customers-content ${
            customerIds.length > 0 ? 'with-padding-bottom' : 'no-padding-bottom'
          }`}
        >
          {demoUsers.map((customer, index) => {
            return (
              <CustomerCard
                customer={customer}
                onCheckboxToggle={onCustomerCheckBox}
                selectedIds={customerIds}
                onCustomerSelect={onCustomerItemPress}
                isFirst={index === 0}
                isLast={index === demoUsers.length - 1}
              />
            );
          })}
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
