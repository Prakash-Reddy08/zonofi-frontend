import React, { useState } from 'react';
import './active-customers-screen.scss';
import {
  View,
  SVGS,
  Header,
  CommonModal,
  DateRangeSelector,
} from '@zonofi/zotok-app';
import moment from 'moment';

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

      {showCalender && (
        <CommonModal
          title={'Date Selection'}
          leftText={'Close'}
          onLeftAction={() => setShowCalender(false)}
          rightText={'Reset'}
          onRightAction={() => {
            setShowFullRange(true);
            setShowCalender(false);
          }}
          children={
            <DateRangeSelector
              dateState={dateState}
              onDateChange={handleSelect}
            />
          }
          showDivider
        />
      )}
    </View>
  );
};
