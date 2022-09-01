import React, {Component} from 'react';
import {Text, View} from 'react-native';
import LedgerGrid from './LedgerGrid.web';
import _orderBy from 'lodash/orderBy';
import _groupBy from 'lodash/groupBy';
import moment from 'moment';

const ClearingTransactionView = (props) => {
  const {
    ledgerItems,
    isFilterOpen,
    setIsShowTransaction,
    isShowTransaction,
    setClearingTransactionData,
  } = props;
  const descLedgerItems = _orderBy(ledgerItems, ['postingDate'], ['desc']);
  const groupedLedgerItems = _groupBy(descLedgerItems, (i) => {
    return moment(i.postingDate).format('MMMM Do YYYY');
  });
  let data = [];
  Object.entries(groupedLedgerItems).map(([key, value]) => {
    value.map((value, index) => {
      if (index === 0) {
        data.push({
          ...value,
          isDisabled: false,
        });
      } else {
        data.push({
          ...value,
          isDisabled: true,
        });
      }
    });
  });
  console.log(data, 'DATTTTAA');
  return (
    <View style={{flex: 1}}>
      <LedgerGrid
        data={data}
        isFilterOpen={isFilterOpen}
        setIsShowTransaction={setIsShowTransaction}
        setClearingTransactionData={setClearingTransactionData}
        isShowTransaction={isShowTransaction}
      />
    </View>
  );
};

export default ClearingTransactionView;
