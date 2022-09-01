import { useAppSelector } from '../../../../Hooks/useReduxHook';
import _ from 'lodash';
import React from 'react';
import { View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getCustomerState } from '../../../../State/Ducks/Customers/customersSlice';
import { Colors } from '../../colors';
import Summaryinfo from './summaryInfo';

const TransationSummary = (props) => {
  const { selectedFilter, searchKey } = props;

  let filterTxt =
    selectedFilter && selectedFilter !== 'All' && selectedFilter !== 'null';
  let searchTxt = searchKey.length > 3 ? true : false;
  let openBalanceShow = filterTxt || searchTxt;
  // console.log(filterTxt, searchTxt, filterTxt || searchTxt, '123455666');
  const customerState = useAppSelector(getCustomerState);
  const selectedId = customerState?.inviteId;
  const partyAccount = customerState.data[selectedId]?.partyAccountBook;

  const textLabel = {
    height: 14,
    color: '#A1A3B4',
    fontFamily: 'Fira Sans',
    fontSize: 14,
  };

  const openingBalanceVal = {
    height: 22,
    font: 'normal normal 600 18px/22px Fira Sans',
    color: '#FFFFFF',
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
    <View style={styles.summarView}>
      {!openBalanceShow && (
        <>
          <Summaryinfo
            label={'Opening Balance'}
            amount={
              partyAccount?.openingBalance
                ? `₹ ${partyAccount?.openingBalance}`
                : '-'
            }
            textLabel={textLabel}
            balance={openingBalanceVal}
          />
          <View style={styles.summaryCardView} />
        </>
      )}

      <Summaryinfo
        label={'Credited'}
        amount={
          partyAccount?.totalCredit ? `₹ ${partyAccount?.totalCredit}` : '-'
        }
        textLabel={textLabel}
        balance={creditedVal}
      />
      <View style={styles.summaryCardView} />

      <Summaryinfo
        label={'Debited'}
        amount={
          partyAccount?.totalDebit ? `₹ ${partyAccount?.totalDebit}` : '-'
        }
        textLabel={textLabel}
        balance={debitedVal}
      />
      <View style={styles.summaryCardView} />

      <Summaryinfo
        label={'To Pay'}
        amount={
          partyAccount?.outStandingBalance
            ? `₹ ${partyAccount?.outStandingBalance}`
            : '-'
        }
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
    backgroundColor: Colors.zonoPrimaryDark,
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
