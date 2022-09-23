import React from 'react';
import { View } from 'react-native';
import Popup from 'reactjs-popup';
import DateRangePicker from './DateFilter/DateRangePicker/index';
import DateFilterPickerModal from './DateFilter/DateFilterPickerModal/index';
import { HomeDateFilterOption } from './types/enum';
const Header = ({ getDateSelectedId, selectedId, selectedDay }) => {
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: '55%',
      }}
    >
      <Popup
        trigger={
          <View
            style={{
              height: '56%',
              width:
                selectedId === HomeDateFilterOption.Date_Range ? '35%' : '25%',
              marginRight: 20,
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
          </View>
        }
      >
        <DateFilterPickerModal
          getDateSelectedId={(dateSelectedId) => {
            getDateSelectedId(dateSelectedId);
          }}
          selectedId={selectedId}
        />
      </Popup>
    </View>
  );
};

export default Header;
