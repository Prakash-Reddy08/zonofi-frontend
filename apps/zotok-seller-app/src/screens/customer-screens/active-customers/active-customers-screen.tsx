import React, { useState } from 'react';
import './active-customers-screen.scss';
import {
  View,
  SVGS,
  Header,
  CommonModal,
  DateRangeSelector,
  Text,
  Avatar,
  Divider,
  TouchableOpacity,
} from '@zonofi/zotok-app';
import moment from 'moment';

const demoUsers = [
  { name: 'Aarav Mehta', mobile: '9876543210' },
  { name: 'Sanya Kapoor', mobile: '9123456780' },
  { name: 'Rohan Verma', mobile: '9988776655' },
  { name: 'Priya Nair', mobile: '9012345678' },
  { name: 'Kunal Sharma', mobile: '9345678901' },
  { name: 'Ishita Malhotra', mobile: '9765432109' },
  { name: 'Aditya Joshi', mobile: '9456123789' },
  { name: 'Neha Saxena', mobile: '9871203456' },
  { name: 'Rahul Deshmukh', mobile: '9642357810' },
  { name: 'Tanya Bansal', mobile: '9345612870' },
  { name: 'Vikram Reddy', mobile: '9500032167' },
  { name: 'Anjali Menon', mobile: '9786541230' },
  { name: 'Yash Thakur', mobile: '9112345690' },
  { name: 'Sneha Kulkarni', mobile: '9991234560' },
  { name: 'Arjun Bhatt', mobile: '9623789451' },
  { name: 'Meera Iyer', mobile: '9876512340' },
  { name: 'Karan Khanna', mobile: '9898674532' },
  { name: 'Divya Rao', mobile: '9123098754' },
  { name: 'Siddharth Jain', mobile: '9345098712' },
  { name: 'Ritika Kapoor', mobile: '9810023489' },
  { name: 'Aman Choudhary', mobile: '9001234789' },
  { name: 'Lavanya Pillai', mobile: '9912345807' },
  { name: 'Harsh Vora', mobile: '9534127890' },
  { name: 'Nikita Sinha', mobile: '9887098123' },
  { name: 'Devansh Rana', mobile: '9091234765' },
  { name: 'Pooja Sehgal', mobile: '9801234567' },
  { name: 'Raghav Singh', mobile: '9980123456' },
  { name: 'Juhi Mishra', mobile: '9678234561' },
  { name: 'Manav Kaul', mobile: '9345567890' },
  { name: 'Simran Lamba', mobile: '9977001234' },
];

export const ActiveCustomersScreen: React.FC = () => {
  const [showCalender, setShowCalender] = useState<boolean>(false);
  const [showFullRange, setShowFullRange] = useState<boolean>(false);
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

  return (
    <View className="active-customers-container">
      <Header
        title={'Active Customers'}
        subtitle={
          moment(dateState[0].startDate).isSame(dateState[0].endDate, 'day')
            ? moment(dateState[0].startDate).format('DD MMM YYYY')
            : showFullRange
            ? `${moment(dateState[0].startDate).format(
                'DD MMM YYYY'
              )} - ${moment(dateState[0].endDate).format('DD MMM YYYY')}`
            : moment(dateState[0].startDate).format('DD MMM YYYY')
        }
        onDrawerPress={() => {}}
        rightIcons={[SVGS.CalenderIcon]}
        onRightPress={(index) => {
          if (index === 0) {
            setShowCalender(true);
          }
        }}
      />

      <View className="customer-list-container">
        {demoUsers.map((item, index) => (
          <View key={index}>
            <View
              className="customer-card"
              style={{
                borderTopLeftRadius: index === 0 ? '12px' : 0,
                borderTopRightRadius: index === 0 ? '12px' : 0,
                borderBottomLeftRadius:
                  index === demoUsers.length - 1 ? '12px' : 0,
                borderBottomRightRadius:
                  index === demoUsers.length - 1 ? '12px' : 0,
              }}
            >
              <View className="card-left" flexDirection="row">
                <TouchableOpacity className="card-left">
                  <img src={SVGS.CircleUnselected} width={28} height={28} />
                  <Avatar
                    profileUrl=""
                    title={item.name}
                    size={36}
                    style={{ marginLeft: '12px', marginRight: '12px' }}
                  />
                </TouchableOpacity>

                <TouchableOpacity className="card-row">
                  <View>
                    <Text className="customer-name font-medium">
                      {item.name}
                    </Text>
                    <Text className="customer-phone font-regular">
                      {item.mobile}
                    </Text>
                  </View>
                  <img src={SVGS.ArrowLeft} width={20} height={20} />
                </TouchableOpacity>
              </View>
              <Divider
                style={{
                  width: '70vw',
                  alignSelf: 'flex-end',
                  marginTop: '12px',
                }}
                dividerColor="#F0F0F0"
              />
            </View>
          </View>
        ))}
      </View>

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
          onBottomAction={() => {
            setShowCalender(false);
            setShowFullRange(true);
          }}
        />
      )}
    </View>
  );
};
