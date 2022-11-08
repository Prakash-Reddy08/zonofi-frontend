import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../root/ReduxStore';
import {
  ReceivePaymentsResponse,
  TeamMemberPaymentTransactions,
  SelectedTeamMemberForReceivePayments,
  EditedDetails,
  PaymentsAggrigatedResponse,
  ReceivedPaymentsDetailsResponse,
  ReceivedPaymentsDetails,
} from './receivePaymentsModel';

const RECEIVE_PAYMENTS_STATE_KEY = 'ReceivePayments';
export interface ReceivePaymentsState {
  data: ReceivePaymentsResponse;
  receivedPaymentsDetails: ReceivedPaymentsDetails;
  receivePaymentsDetails: {
    selectedTeamMemberForReceivePayments: SelectedTeamMemberForReceivePayments;
    editedDetails: EditedDetails;
  };
}

const initialState: ReceivePaymentsState = {
  data: {},
  receivedPaymentsDetails: {
    payments: null,
    summary: null,
  },
  receivePaymentsDetails: {
    selectedTeamMemberForReceivePayments: {
      teamMemberId: '',
      teamMemberName: '',
      selectedReceiveDate: '',
      cashierId: '',
      cashierName: '',
    },
    editedDetails: null,
  },
};

const receivePaymentsSlice = createSlice({
  name: RECEIVE_PAYMENTS_STATE_KEY,
  initialState,
  reducers: {
    addReceivePaymentsList(
      state,
      action: PayloadAction<ReceivePaymentsResponse>
    ) {
      state.data = action.payload;
    },
    addPaymentsList(
      state,
      action: PayloadAction<TeamMemberPaymentTransactions>
    ) {
      const payments = action.payload.payments;
      const data = payments.map((record) => {
        return {
          ...record,
          amount: record.amountPaid,
          noOfInvoices: record.invoices?.length,
          invoiceNumber:
            record?.invoices?.length > 0 ? record?.invoices[0].docNumber : '-',
          isSelected: true,
        };
      });
      state.receivedPaymentsDetails.payments = data;
    },
    updatePaymentsSummary(
      state,
      action: PayloadAction<PaymentsAggrigatedResponse>
    ) {
      const data = {
        totalAmountReceived: action.payload.successfulPaymentAmount,
        totalAmountByCash: action.payload.PaymentAmountByCash,
        totalAmountByCheque: action.payload.PaymentAmountByCheque,
        totalAmountByOthers: action.payload.PaymentAmountByOthers,
        narration: '',
      };
      state.receivedPaymentsDetails.summary = data;
    },
    updateSelectedTeamMemberForReceivePayments(
      state,
      action: PayloadAction<SelectedTeamMemberForReceivePayments>
    ) {
      state.receivePaymentsDetails.selectedTeamMemberForReceivePayments =
        action.payload;
    },
    updateEditedDetails(state, action: PayloadAction<EditedDetails>) {
      state.receivePaymentsDetails.editedDetails = action.payload;
    },
    updateReceivedPaymentsData(
      state,
      action: PayloadAction<ReceivedPaymentsDetailsResponse>
    ) {
      const payments = action.payload.payments;
      const data = payments.map((payment) => {
        return {
          ...payment,
          invoiceNumber: payment.invoiceNumber[0] ?? '-',
          isSelected: true,
        };
      });
      state.receivedPaymentsDetails.payments = data;
      state.receivedPaymentsDetails.summary = action.payload;
    },
    updatePaymentSelectionById(state, action) {
      const index = state.receivedPaymentsDetails.payments.findIndex(
        (x) => x.id === action.payload?.id
      );
      state.receivedPaymentsDetails.payments[index].isSelected =
        action.payload.selected;
    },
    updatePaymentSelectionForAll(state, action) {
      const data = state.receivedPaymentsDetails.payments.map((payment) => {
        return {
          ...payment,
          isSelected: action.payload?.isAllSelected,
        };
      });
      state.receivedPaymentsDetails.payments = data;
    },
    updatePaymentNarrationById(state, action) {
      const index = state.receivedPaymentsDetails.payments.findIndex(
        (x) => x.id === action.payload?.id
      );
      state.receivedPaymentsDetails.payments[index].narration =
        action.payload.value;
    },
  },
});

export const getReceivePaymentsState = createSelector(
  (state: RootState) => state.receivePaymentsData.receivePayments,
  (ReceivePaymentsState: ReceivePaymentsState) => {
    return ReceivePaymentsState;
  }
);

export const {
  addReceivePaymentsList,
  addPaymentsList,
  updateSelectedTeamMemberForReceivePayments,
  updateEditedDetails,
  updatePaymentsSummary,
  updateReceivedPaymentsData,
  updatePaymentSelectionById,
  updatePaymentNarrationById,
  updatePaymentSelectionForAll,
} = receivePaymentsSlice.actions;

export default receivePaymentsSlice.reducer;
