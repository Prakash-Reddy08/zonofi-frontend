import React from 'react';
import { Pressable, View } from 'react-native';
import Popup from 'reactjs-popup';
import DateRangePicker from '../Home/DateFilter/DateRangePicker/index';
import DateFilterPickerModal from '../Home/DateFilter/DateFilterPickerModal/index';
import { HomeDateFilterOption } from '../Home/types/enum';
const SalesInvoiceDateFilter = ({
  getDateSelectedId,
  selectedId,
  selectedDay,
}) => {
  const [showDropdown, setShowDropdown] = React.useState(false);
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'column',
        alignItems: 'flex-end',
        justifyContent: 'center',
        width: '55%',
        zIndex: 9999,
      }}
    >
      <Pressable
        style={{
          height: 40,
          width: selectedId === HomeDateFilterOption.Date_Range ? '35%' : '25%',
          marginRight: 20,
          position: 'relative',
        }}
        onPress={() => {
          setShowDropdown(!showDropdown);
        }}
      >
        {selectedId === HomeDateFilterOption.Date_Range ? (
          <DateRangePicker
            placeholder={selectedDay}
            selectedId={HomeDateFilterOption.Date_Range}
            getDateSelectedId={(dateSelectedId) => {
              getDateSelectedId(dateSelectedId);
            }}
          />
        ) : (
          <DateRangePicker
            placeholder={selectedId}
            selectedId={selectedId}
            getDateSelectedId={(dateSelectedId) => {
              getDateSelectedId(dateSelectedId);
            }}
          />
        )}
      </Pressable>
      {showDropdown && (
        <DateFilterPickerModal
          getDateSelectedId={(dateSelectedId) => {
            getDateSelectedId(dateSelectedId);
          }}
          selectedId={selectedId}
        />
      )}
    </View>
  );
};

export default SalesInvoiceDateFilter;
