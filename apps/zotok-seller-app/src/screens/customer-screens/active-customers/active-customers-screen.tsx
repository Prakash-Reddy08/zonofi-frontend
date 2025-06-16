import './active-customers-screen.scss';
import React, { useState } from 'react';
import { View, SVGS, Header, CommonModal, Text } from '@zonofi/zotok-app';
import moment from 'moment';
import { DateRange } from 'react-date-range';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

const addDays = (date: moment.Moment) => {
  return date.clone().add(1, 'day');
};

export const ActiveCustomersScreen: React.FC = () => {
  const [showCalender, setShowCalender] = useState<boolean>(false);
  const defaultInitialDates = {
    startDate: moment().subtract(7, 'days'),
    endDate: addDays(moment()),
  };

  const [state, setState] = useState([
    {
      startDate: defaultInitialDates.startDate.toDate(),
      endDate: defaultInitialDates.endDate.toDate(),
      key: 'selection',
    },
  ]);

  const handleSelect = (ranges: any) => {
    console.log('Raw Selected Dates:', ranges.selection);
    setState([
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
        subtitle={moment().format('DD MMM YYYY')}
        onDrawerPress={() => {}}
        rightIcons={[SVGS.CalenderIcon]}
        onRightPress={(index) => {
          if (index === 0) {
            setShowCalender(true);
          }
        }}
      />

      {showCalender && (
        <CommonModal
          title={'Date Selection'}
          leftText={'Close'}
          onLeftAction={() => setShowCalender(false)}
          rightText={'Reset'}
          onRightAction={() => {}}
          children={
            <>
              <View className="date-range-container" flexDirection="row">
                {[
                  moment(state[0].startDate).format('MMMM DD, YYYY'),
                  '-',
                  moment(state[0].endDate).format('MMMM DD, YYYY'),
                ].map((item, index) => (
                  <Text
                    key={index}
                    className="date-range-container-text font-medium"
                  >
                    {item}
                  </Text>
                ))}
              </View>

              <DateRange
                editableDateInputs={true}
                onChange={handleSelect}
                moveRangeOnFirstSelection={false}
                ranges={state}
                direction={'vertical'}
                scroll={{ enabled: true }}
                showMonthArrow={false}
                showMonthAndYearPickers={false}
                rangeColors={['#000000', '#DCDFE4']}
                showDateDisplay={false}
              />
            </>
          }
          showDivider
        />
      )}
    </View>
  );
};
