import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { DashboardColors } from '../../colors';
import SelectDropDown from '../FYDropdown/selectDropDown';
const Header = ({
  yearData,
  financialYear,
  setFinancialYear,
  setDate,
  currentFiscalYear,
  getDateSelectedId,
}) => {
  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        backgroundColor: DashboardColors.zonoPrimaryDark,
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: '55%',
        borderRadius:4,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'flex-end',
          height: '100%',
          width: '23%',
          marginRight: 20,
        }}
      >
        <SelectDropDown
          data={yearData}
          selectedValue={financialYear}
          setSelectedValue={setFinancialYear}
          setDate={setDate}
          currentFiscalYear={currentFiscalYear}
          getDateSelectedId={getDateSelectedId}
        />
      </View>
    </View>
  );
};

export default Header;
