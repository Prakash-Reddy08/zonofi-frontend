import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { DashboardColors } from '../../colors';
import Popup from 'reactjs-popup';
import DayPicker from '../DayPicker/DayPicker';
import { DaybookDayFilterPickerModal as DayFilterPickerModal } from '../../../DayBook';
import { HomeDayFilterOption } from '../../../Home';

const Header = ({ getDateSelectedId, selectedId, selectedDay }) => {
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        backgroundColor: DashboardColors.zonoPrimaryDark,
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
              width: '25%',
              marginRight: 20,
            }}
          >
            {selectedId === HomeDayFilterOption.Select_Date ? (
              <DayPicker
                placeholder={selectedDay}
                selectedId={HomeDayFilterOption.Select_Date}
                getDateSelectedId={(dateSelectedId) => {
                  getDateSelectedId(dateSelectedId);
                }}
              />
            ) : (
              <DayPicker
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
        <DayFilterPickerModal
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
