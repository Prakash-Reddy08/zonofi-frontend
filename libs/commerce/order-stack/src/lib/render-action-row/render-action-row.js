import React from 'react';
import moment from 'moment';
import { View, Text } from 'react-native';
import ReactCalendar from '../react-calender/react-calender';

//TOD: REVSIT
export const RenderActionRow = (props) => {
  const {
    isSearchActive = false,
    searchString = '',
    setDateSelectionRange,
    dateSelectionRange,
    setSortValue,
    isFilterSelected = false,
    setIsDateRange,
    isDateRange,
  } = props;

  const startDateString = new Date(
    moment(dateSelectionRange.startDate, 'YYYY-MM-DD')
      .startOf('day')
      .toISOString()
  );
  const endDateString = new Date(
    moment(dateSelectionRange.endDate, 'YYYY-MM-DD').endOf('day').toISOString()
  );
  const difference = Math.ceil(
    (endDateString - startDateString) / (60 * 60 * 24 * 1000)
  );

  const renderCalendar = () => {
    return (
      <View
        style={{
          marginRight: '2%',
        }}
      >
        <ReactCalendar
          startDate={dateSelectionRange.startDate}
          endDate={dateSelectionRange.endDate}
          setDateSelectionRange={setDateSelectionRange}
          setSortValue={setSortValue}
          setIsDateRange={setIsDateRange}
        />
      </View>
    );
  };

  return (
    <View
      className="actionRowWrapper"
      style={{
        paddingBottom: 12,
        paddingTop: !isFilterSelected ? '10px' : null,
        backgroundColor: '#21222b',
        zIndex: 9999,
      }}
    >
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginLeft: '15px',
          marginRight: '15px',
          alignItems: 'center',
          marginTop: '10px',
        }}
      >
        {!isSearchActive ? (
          <View
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <Text
              style={{
                color: '#a1a3b4',
                fontSize: 12,
                textAlign: 'left',
              }}
            >
              {!isDateRange ? moment().format('MMMM') : 'Selected dates'}
            </Text>
            <Text
              style={{
                color: '#ffffff',
                fontSize: 16,
                textAlign: 'right',
              }}
            >
              {!isDateRange
                ? 'Last 30 Days'
                : `${moment(dateSelectionRange.startDate).format(
                    'Do MMMM'
                  )} - ${moment(dateSelectionRange.endDate).format('Do MMMM')}`}
            </Text>
          </View>
        ) : (
          searchString.length && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  color: '#ffffff',
                  fontSize: '16px',
                  textAlign: 'center',
                }}
              >
                Search results for the {searchString}
              </span>
            </div>
          )
        )}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            display: 'flex',
          }}
        >
          {true && renderCalendar()}
        </View>
      </View>
    </View>
  );
};

export default RenderActionRow;
