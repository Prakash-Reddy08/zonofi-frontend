import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import dropdownIcon from '../../../../Assets/dropdownIcon.svg';
import EStyleSheet from 'react-native-extended-stylesheet';
import circleIcon from '../../../../Assets/circleIcon.svg';
import checkCircleIcon from '../../../../Assets/checkCircleIcon.svg';
import Popup from 'reactjs-popup';
import { DashboardColors } from '../../colors';
import { isWeb } from '@zonofi/seller-helpers';
import moment from 'moment-timezone';

const LABEL_FONT_SIZE = isWeb() ? 18 : 16;

const SelectDropDown = (props) => {
  const {
    data,
    selectedValue,
    setSelectedValue,
    setDate,
    currentFiscalYear,
    getDateSelectedId,
  } = props;

  const handleFinancialYear = (label) => {
    setSelectedValue(label?.year);
    label?.year === currentFiscalYear
      ? getDateSelectedId('This Week')
      : setDate({
          endDate: `${moment(label.yearEnd).format('DD/MM/YYYY')}`,
          startDate: `${moment(label.yearStart).format('DD/MM/YYYY')}`,
        });
  };

  return (
    <Popup
      trigger={
        <View style={styles.dropDownContainer}>
          <Text
            style={{
              fontFamily: 'Fira Sans',
              fontSize: 14,
              color: DashboardColors.zonoWhite,
            }}
          >
            {selectedValue} FY
          </Text>
          <img src={dropdownIcon} />
        </View>
      }
    >
      {data.length > 0 && (
        <View style={styles.dropDownList}>
          {data.map((label, index) => {
            return (
              <TouchableOpacity
                key={index}
                style={[styles.dropDownListStyle]}
                onPress={() => {
                  handleFinancialYear(label);
                }}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    flex: 1,
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Text
                    style={{
                      fontFamily: 'Fira Sans',
                      fontSize: 14,
                      color: DashboardColors.zonoWhite,
                    }}
                  >
                    {label.year}
                  </Text>
                  {selectedValue === label.year ? (
                    <View
                      style={{
                        backgroundColor: DashboardColors.zonoWhite,
                        borderRadius: 100,
                      }}
                    >
                      <img src={checkCircleIcon} />
                    </View>
                  ) : (
                    <img src={circleIcon} />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </Popup>
  );
};

const styles = EStyleSheet.create({
  dropDownContainer: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: '40%',
    minHeight: 33,
    borderRadius: '6rem',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    marginTop: '3rem',
    padding: 12,
  },
  iconStyle: {
    color: '#9295a5',
    fontSize: '30rem',
    alignItems: 'center',
    marginRight: '10rem',
  },
  dropDownTextInputStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
    color: '#9295a5',
    paddingLeft: '15rem',
  },
  dropDownList: {
    flex: 1,
    flexDirection: 'column',
    width: '11vw',
    backgroundColor: DashboardColors.zonoMidnightSkyBackground,
    padding: 12,
    borderRadius: 10,
  },
  dropDown: {
    borderColor: '#34353e',
    backgroundColor: '#131419',
    borderWidth: 1,
    maxHeight: '200rem',
    borderRadius: '6rem',
    paddingTop: '15rem',
    position: 'absolute',
    width: '100%',
  },
  dropDownListStyle: {
    marginTop: 16,
  },
  textStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
  },
  selectedStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
    marginLeft: '15rem',
    marginTop: '3rem',
  },
});

export default SelectDropDown;
