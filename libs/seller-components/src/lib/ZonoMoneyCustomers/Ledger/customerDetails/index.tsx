import { useAppSelector } from '../../../../Hooks/useReduxHook';
import _ from 'lodash';
import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { getCustomerState } from '../../../../State/Ducks/Customers/customersSlice';
import CustomerLedgerTable from '../customerLedgerTable';
import TransationSummary from '../transactionSummary';
import WarningIcon from '../../../../Assets/warningSymbol.svg';
import { EmptyStateView } from 'Features/ZonoMoneyCustomers/common/EmptyStateView';

const LedgerDetails = (props) => {
  const { tableLoader, selectedFilter, searchKey } = props;
  const customerState = useAppSelector(getCustomerState);

  return (
    <View>
      <TransationSummary
        selectedFilter={selectedFilter}
        searchKey={searchKey}
      />
      <>
        {!tableLoader ? (
          !_.isEmpty(
            customerState.data[customerState.inviteId]?.Ledger
              ?.partyAccountBook,
          ) ? (
            <View>
              <CustomerLedgerTable
                data={
                  customerState.data[customerState.inviteId]?.Ledger
                    ?.partyAccountBook
                }
              />
            </View>
          ) : (
            <>
              <View style={{ marginTop: '7%' }}>
                <EmptyStateView
                  link={WarningIcon}
                  title={
                    'At the moment, there are no transactions in the customer ledger.'
                  }
                />
              </View>
            </>
          )
        ) : (
          <View style={{ marginTop: '21%' }}>
            <ActivityIndicator size="large" color="#fff" {...props} />
          </View>
        )}
      </>
    </View>
  );
};

export default LedgerDetails;
