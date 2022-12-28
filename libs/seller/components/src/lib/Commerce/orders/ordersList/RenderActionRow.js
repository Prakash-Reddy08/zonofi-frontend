import React from 'react';
import moment from 'moment';
import Calendar from '../common/Calender.web';
import { View, Text, TouchableOpacity } from 'react-native';
import { OSVGS } from '../common/svg';
// import Calendar from "./Calendar";

const RenderActionRow = (props) => {
  const {
    isSearchActive,
    searchString,
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    setSortValue,
    pageSize,
    skip,
    ordersData,
    totalRecords,
    startRecord,
    endRecord,
    onPreviousPage,
    onNextPage,
    isFilterSelected,
    isDateRange,
    setIsDateRange,
  } = props;
  console.log('isDateRange', isDateRange);
  let isNextPage = ordersData?.length === pageSize;
  let isPreviousPage = skip !== 0;
  const startDateString = new Date(
    moment(startDate, 'YYYY-MM-DD').startOf('day').toISOString()
  );
  const endDateString = new Date(
    moment(endDate, 'YYYY-MM-DD').endOf('day').toISOString()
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
        <Calendar
          startDate={startDate}
          endDate={endDate}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
          setSortValue={setSortValue}
          setIsDateRange={setIsDateRange}
        />
      </View>
    );
  };

  const renderPagination = () => {
    return (
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'end',
          alignItems: 'center',
        }}
      >
        {totalRecords && (
          <>
            <Text
              style={{
                color: 'white',
                marginRight: '10px',
                fontSize: '14px',
                textAlign: 'left',
              }}
            >
              {Number(startRecord) + 1}-
              {totalRecords < endRecord ? totalRecords : endRecord} of{'  '}
              {totalRecords}
            </Text>

            <TouchableOpacity
              onClick={isPreviousPage ? onPreviousPage : null}
              style={{
                fontSize: '16px',
                color: isPreviousPage ? '#9295a5' : '#4a4c58',
                backgroundColor: 'none',
                cursor: isPreviousPage ? 'pointer' : 'default',
                marginRight: '10px',
              }}
            >
              <img
                src={
                  !isPreviousPage
                    ? OSVGS.LeftArrowCircleIcon
                    : OSVGS.LeftArrowCircleIconActive
                }
                alt=""
              />
            </TouchableOpacity>

            <TouchableOpacity
              onClick={isNextPage ? onNextPage : null}
              style={{
                fontSize: '16px',
                color: isNextPage ? '#9295a5' : '#4a4c58',
                backgroundColor: 'none',
                cursor: isNextPage ? 'pointer' : 'default',
              }}
            >
              <img
                src={
                  !isNextPage
                    ? OSVGS.RightArrowCircleIcon
                    : OSVGS.rightArrowCircleIconActive
                }
                alt=""
              />
            </TouchableOpacity>
          </>
        )}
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
                ? `Last ${difference} Days`
                : `${moment(props.startDate).format('Do MMMM')} - ${moment(
                    props.endDate
                  ).format('Do MMMM')}`}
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
          {!isSearchActive && renderCalendar()}
          {totalRecords && renderPagination()}
        </View>
      </View>
    </View>
  );
};

export default RenderActionRow;
