import React from 'react';
import moment from 'moment';
import { View, Text, TouchableOpacity } from 'react-native';
import ReactCalendar from '../react-calender/react-calender';
import { colors, fontConfig } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

//TOD: REVSIT
export const RenderActionRow = (props) => {
  const {
    isSearchActive,
    searchString,
    setDateSelectionRange,
    dateSelectionRange,
    setSortValue,
    isFilterSelected = false,
    setIsDateRange,
    isDateRange,
    pageNo,
    setPageNo,
    startRecord,
    endRecord,
    totalRecords,
    lastPage,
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

  const renderPagination = () => {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text
          style={{
            fontSize: 14,
            color: colors.white.color,
          }}
        >
          {`${startRecord} - ${endRecord} of ${totalRecords}`}
        </Text>
        <TouchableOpacity
          onPress={() => setPageNo(pageNo - 1)}
          disabled={pageNo === 1}
        >
          <Icon
            type="entypo"
            name="chevron-left"
            color={pageNo === 1 ? colors.quartz.color : colors.manatee.color}
            size={25}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setPageNo(pageNo + 1)}
          disabled={pageNo === lastPage}
        >
          <Icon
            type="entypo"
            name="chevron-right"
            color={
              pageNo === lastPage ? colors.quartz.color : colors.manatee.color
            }
            size={25}
          />
        </TouchableOpacity>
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
        ) : searchString.length ? (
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
        ) : (
          <View />
        )}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            display: 'flex',
          }}
        >
          {!isSearchActive && renderCalendar()}
          {totalRecords !== 0 && renderPagination()}
        </View>
      </View>
    </View>
  );
};

export default RenderActionRow;
