import React, { useContext } from 'react';
import { useAppSelector, getCustomerState } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { Colors } from '../../colors';
import Summaryinfo from './summaryInfo';
import { ThemeContext } from '@zonofi/shared';

const TransationSummary = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { selectedFilter, searchKey } = props;

  const filterTxt =
    selectedFilter && selectedFilter !== 'All' && selectedFilter !== 'null';
  const searchTxt = searchKey.length > 3 ? true : false;
  const openBalanceShow = filterTxt || searchTxt;
  // console.log(filterTxt, searchTxt, filterTxt || searchTxt, '123455666');
  const customerState = useAppSelector(getCustomerState);
  const selectedId = customerState?.inviteId;
  const partyAccount = customerState.customers[selectedId]?.partyAccountBook;

  const textLabel = {
    height: 14,
    color: theme.header.secondary,
    fontFamily: 'Fira Sans',
    fontSize: 14,
  };

  const openingBalanceVal = {
    height: 22,
    font: 'normal normal 600 18px/22px Fira Sans',
    color: theme.text.primary,
  };

  const debitedVal = {
    height: 22,
    font: 'normal normal normal 18px/22px Fira Sans',
    color: '#1EC17F',
  };

  const creditedVal = {
    height: 22,
    font: 'normal normal normal 18px/22px Fira Sans',
    color: `#E85B49`,
  };

  return (
    <View style={[styles.summarView, {backgroundColor: theme.dropDown.background}]}>
      {!openBalanceShow && (
        <>
          <Summaryinfo
            label={'Opening Balance'}
            amount={partyAccount?.openingBalance}
            textLabel={textLabel}
            balance={openingBalanceVal}
          />
          <View style={styles.summaryCardView} />
        </>
      )}

      <Summaryinfo
        label={'Credited'}
        amount={partyAccount?.totalCredit}
        textLabel={textLabel}
        balance={creditedVal}
      />
      <View style={styles.summaryCardView} />

      <Summaryinfo
        label={'Debited'}
        amount={partyAccount?.totalDebit}
        textLabel={textLabel}
        balance={debitedVal}
      />
      <View style={styles.summaryCardView} />

      <Summaryinfo
        label={'To Pay'}
        amount={partyAccount?.outStandingBalance}
        textLabel={textLabel}
        balance={openingBalanceVal}
      />
    </View>
  );
};
const styles = EStyleSheet.create({
  text: {
    // width: 92,
    height: 14,
    color: '#A1A3B4',
    fontFamily: 'Fira Sans',
    fontSize: 14,
  },
  summarView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    borderRadius: 6,
    height: 63,
  },
  marginTopThree: { marginTop: 3 },
  summaryCardView: {
    height: 30,
    width: 0.2,
    backgroundColor: Colors.zonoDarkGrey,
    flexDirection: 'column',
    alignItems: 'center',
  },
  summaryCardView2: { flexDirection: 'column', alignItems: 'center' },
});
export default TransationSummary;
