import React from 'react';
import { Text, View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import LedgerGrid from './LedgerGrid.web';

const LedgerDetailsListView = (props) => {
  const {
    balanceData,
    ledgerItems,
    isFilterOpen,
    setIsShowTransaction,
    setClearingTransactionData,
    isShowTransaction,
    flatListRef,
  } = props;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  return (
    <View style={{ zIndex: -1, flex: 1 }}>
      {ledgerItems?.length ? (
        <LedgerGrid
          data={ledgerItems}
          isFilterOpen={isFilterOpen}
          setIsShowTransaction={setIsShowTransaction}
          setClearingTransactionData={setClearingTransactionData}
          isShowTransaction={isShowTransaction}
          flatListRef={flatListRef}
        />
      ) : (
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
            marginTop: 150,
          }}
        >
          <Text style={[fonts.regular, { color: colors.white }]}>
            There are no transactions in the given dates.
          </Text>
        </View>
      )}
    </View>
  );
};

export default LedgerDetailsListView;
