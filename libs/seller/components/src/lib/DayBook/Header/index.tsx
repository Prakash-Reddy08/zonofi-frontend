import React, { useContext } from 'react';
import { View } from 'react-native';
import Popup from 'reactjs-popup';
import DayPicker from '../DateFilter/DayPicker/DayPicker';
import DayFilterPickerModal from '../DateFilter/DayFilterPickerModal/DayFilterPickerModal';
import { DayFilterOption } from '../types/enum';
import { ThemeContext } from '@zonofi/shared';

const Header = ({ getDateSelectedId, selectedId, selectedDay }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        backgroundColor: theme.header.primary,
        zIndex: -1,
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: '55%',
        borderRadius:4,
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
            {selectedId === DayFilterOption.Select_Date ? (
              <DayPicker
                placeholder={selectedDay}
                selectedId={DayFilterOption.Select_Date}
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
