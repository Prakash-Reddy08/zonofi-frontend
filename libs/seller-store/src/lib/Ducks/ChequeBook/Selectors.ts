import { adapter } from './ChequeBookSlice';
import { store } from '../../root/ReduxStore';
import _orderBy from 'lodash/orderBy';
import _groupBy from 'lodash/groupBy';

//@ts-ignore
export const selectors = adapter.getSelectors((state) => state.chequeBook);

export const nativeSelectors = adapter.getSelectors();

const getStore = () => store.getState().chequeBookData.chequeBook;

export const getChequeBookItems = (state = getStore()) =>
  nativeSelectors.selectAll(state);

export const getChequeBookItemIds = (state = getStore()) =>
  nativeSelectors.selectIds(state);

export const getChequeBookItemById = (id, state = getStore()) =>
  nativeSelectors.selectById(state, id);

export const getChequeBookItemsCount = (state = getStore()) =>
  nativeSelectors.selectTotal(state);

export const isLoading = (state = getStore()) => state.isLoading;

export const getChequeBookGroupBy = ({ cheque = getStore() }) => {
  const chequeItems = getChequeBookItems(cheque);
  return chequeItems;
};
