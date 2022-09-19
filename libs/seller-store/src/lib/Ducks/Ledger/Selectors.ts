//@ts-nocheck
import moment from 'moment';

import { ledgerAdapter } from './LedgerSlice';
import { store } from '../../root/ReduxStore';
import _orderBy from 'lodash/orderBy';
import _groupBy from 'lodash/groupBy';

export const ledgerSelectors = ledgerAdapter.getSelectors(
  (state) => state.ledger
);

export const eventsNativeSelectors = ledgerAdapter.getSelectors();

const getLedgerStore = () => store.getState().ledgerData.ledger;

export const getLedgerItems = (ledger = getLedgerStore()) =>
  eventsNativeSelectors.selectAll(ledger);

export const getLedgerItemIds = (ledger = getLedgerStore()) =>
  eventsNativeSelectors.selectIds(ledger);

export const getLedgerItemById = (id, ledger = getLedgerStore()) =>
  eventsNativeSelectors.selectById(ledger, id);

export const getLedgerItemsCount = (ledger = getLedgerStore()) =>
  eventsNativeSelectors.selectTotal(ledger);

export const getLedgerItemsGroupBy = ({ ledger = getLedgerStore() }) => {
  const ledgerItems = getLedgerItems(ledger);
  const descLedgerItems = _orderBy(ledgerItems, ['postingDate'], ['desc']);
  const groupedLedgerItems = _groupBy(descLedgerItems, (item) => {
    return moment(item.postingDate).format('DD MMMM, YYYY');
  });
  const ledgerItemArray = [];
  Object.entries(groupedLedgerItems).map(([key, value]) => {
    ledgerItemArray.push({ title: key, data: value });
  });
  return ledgerItemArray;
};

export const isLoading = (ledger = getLedgerStore()) => ledger.isLoading;
