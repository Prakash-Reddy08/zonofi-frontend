import React from 'react';
import { Pressable, View } from 'react-native';
import Popup from 'reactjs-popup';
import DateRangePicker from '../DateFilter/DateRangePicker/index';
import DateFilterPickerModal from '../DateFilter/DateFilterPickerModal/index';
import { HomeDateFilterOption } from '../types/enum';
const Header = ({ getDateSelectedId, selectedId, selectedDay }) => {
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
          width: 228,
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
        <View
          style={{
            position: 'absolute',
            top: '95%',
            zIndex: 9999,
          }}
        >
          <DateFilterPickerModal
            getDateSelectedId={(dateSelectedId) => {
              setShowDropdown(!showDropdown);
              getDateSelectedId(dateSelectedId);
            }}
            selectedId={selectedId}
          />
        </View>
      )}
    </View>
  );
};

export default Header;
