import { combineReducers } from '@reduxjs/toolkit';
import {eInvoicesSlice} from './invoices/slice'
import {progressInvoiceSlice} from './progressInvoices/slice'

export const invoicesReducer = combineReducers({
    [eInvoicesSlice.name]: eInvoicesSlice.reducer,
    [progressInvoiceSlice.name]: progressInvoiceSlice.reducer
})

export * from './invoices'
export * from './progressInvoices'