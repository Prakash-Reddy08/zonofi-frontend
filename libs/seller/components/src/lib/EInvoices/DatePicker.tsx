import React from 'react';
import { Text } from 'react-native';
import { DatePickerInput } from 'rc-datepicker';
// import 'rc-datepicker/lib/style.css';
import { useTheme } from 'react-native-paper';
import moment from 'moment-timezone';

const DateInput = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { fonts, fontSize, colors } = theme;

  const {
    path,
    startDate,
    onStartDateChange,
    endDate,
    onEndDateChange,
    setEndDate,
    setStartDate,
  } = props;

  return (
    <div
      style={
        path === 'imports'
          ? {
              display: 'flex',
              alignItems: 'center',
              paddingTop: 18,
            }
          : {
              display: 'flex',
              alignItems: 'center',
            }
      }
    >
      <Text
        style={[
          fonts.regular,
          fontSize.p2,
          //@ts-ignore
          { color: colors.white, marginHorizontal: 8 },
        ]}
      >
        From
      </Text>
      <div className="ui input" style={{ width: 180 }}>
        <DatePickerInput
          displayFormat="DD/MM/YYYY"
          // className="my-react-component"
          onChange={onStartDateChange}
          showOnInputClick
          value={startDate}
          placeholder="Select Date"
          maxDate={endDate ?? moment()}
        />
      </div>
      <Text
        style={[
          fonts.regular,
          fontSize.p2,
          //@ts-ignore
          { color: colors.white, marginHorizontal: 14 },
        ]}
      >
        To
      </Text>
      <div className="ui input" style={{ width: 180 }}>
        <DatePickerInput
          displayFormat="DD/MM/YYYY"
          // className="my-react-component"
          onChange={onEndDateChange}
          showOnInputClick
          placeholder="Select Date"
          value={endDate}
          minDate={startDate}
          maxDate={moment()}
        />
      </div>

      {path === 'imports' && (
        <Text
          style={{
            color: '#9295a5',
            fontSize: 19,
            position: 'relative',
            top: 1,
            left: '1%',
          }}
          onPress={() => {
            setEndDate(undefined);
            setStartDate(undefined);
          }}
        >
          x
        </Text>
      )}
    </div>
  );
};

export default DateInput;
