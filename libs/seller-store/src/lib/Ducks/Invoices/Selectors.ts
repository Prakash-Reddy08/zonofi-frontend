import React from "react";
import { adapter } from './InvoiceSlice';
import { store } from '../../../App';
import _orderBy from 'lodash/orderBy';
import _groupBy from 'lodash/groupBy';
import moment from 'moment';
import { InvoicesEntity, PaymentInvoices } from "./interfaces";
import { EntityAdapter } from "@reduxjs/toolkit";

type RootState = ReturnType<typeof store.getState>;

export const selectors = adapter.getSelectors<RootState>(
  (state) => state.paymentInvoices,
);

export const nativeSelectors = adapter.getSelectors();

const getStore = () => store.getState().paymentInvoicesData.paymentInvoices;
// .paymentInvoiceData.invoices;

export const getInvoiceRecords = (state = getStore()) =>
  nativeSelectors.selectAll(state);

export const getInvoiceRecordIds = (state = getStore()) =>
  nativeSelectors.selectIds(state);

export const getInvoiceRecordById = (id, state = getStore()) =>
  nativeSelectors.selectById(state, id);

export const getInvoiceRecordsCount = (state = getStore()) =>
  nativeSelectors.selectTotal(state);

export const isLoading = (state = getStore()) => state.isLoading;

// export const getChequeBookGroupBy = ({cheque = getStore()}) => {
//   const chequeItems = getChequeBookItems(cheque);
//   return chequeItems;
// };
