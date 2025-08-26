import React, { useState } from 'react';
import { Text } from 'react-native';
import { DatePicker, DatePickerInput } from 'rc-datepicker';
// import 'rc-datepicker/lib/style.css';
import { useTheme } from 'react-native-paper';

const DateInput = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { fonts, fontSize, colors } = theme;
  const { startDate, onStartDateChange, endDate, onEndDateChange } = props;
  return (
    <div style={{ marginTop: 20, display: 'flex', alignItems: 'center' }}>
      <Text
        style={[
          // fonts.regular,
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
          defaultValue={startDate}
          placeholder="Select Date"
        />
      </div>
      <Text
        style={[
          // fonts.regular,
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
          defaultValue={endDate}
          placeholder="Select Date"
        />
      </div>
    </div>
  );
};

export default DateInput;
