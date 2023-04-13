import { useAppSelector, getCustomerState } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SVGS } from '../../../Assets';
import CustomerLedgerTable from '../customerLedgerTable';
import { TransationSummary } from '../transactionSummary';
import { EmptyStateView } from '../../EmptyStateView';

const LedgerDetails = (props) => {
  const { tableLoader, selectedFilter, searchKey, data } = props;
  return (
    <View>
      <TransationSummary
        selectedFilter={selectedFilter}
        searchKey={searchKey}
      />
      {!tableLoader ? (
        !_.isEmpty(data) ? (
          <View>
            <CustomerLedgerTable data={data} />
          </View>
        ) : (
          <View style={{ marginTop: '7%' }}>
            <EmptyStateView
              link={SVGS.WarningSymbol}
              title={
                'At the moment, there are no transactions in the customer ledger.'
              }
            />
          </View>
        )
      ) : (
        <View style={{ marginTop: '21%' }}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}
    </View>
  );
};

export default LedgerDetails;
