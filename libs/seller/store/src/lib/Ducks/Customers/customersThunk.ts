import { createAsyncThunk } from '@reduxjs/toolkit';
import { Api } from '../../Middlewares';
import {
  CustomerListResponse,
  CustomerPartyAccount,
  LedgerListResponse,
  PartyAccountBook,
  Visits,
  AccountDetails,
  CustomerPaymentInvoices,
  PaymentTransactions,
  UpdateMobile,
  InvitedCustomer,
  MessageHistory,
  ReminderPayload,
  ReminderRecord,
  CustomerSummaryResponse,
} from './customerModel';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import {
  addAccountDetails,
  updateInviteId,
  updateLedger,
  updatePatyAccountBook,
  updateVisits,
  updateInvoices,
  updatePayments,
  updateMessageHistory,
  addOutstandingCustomerList,
  addRemindersData,
} from './customersSlice';
import {
  addCustomerList,
  addFilterCustomerList,
  filterSearchedList,
} from './customersSlice';
import { AlertMessage } from '@zonofi/shared';
import _isEmpty from 'lodash/isEmpty';
import _ from 'lodash';

interface Payload {
  workspaceId: string;
  pageNo?: number;
  pageSize?: number;
  searchKey?: string;
  inviteId?: string;
}

export const getCustomerList = (payload: any) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const params = _pickBy(paramObject, _identity);
  const queryParams = Object.keys(params)
    .map((key) => {
      const qString: string[] = [];
      if (Array.isArray(params[key])) {
        for (let index = 0; index < params[key].length; index++) {
          const value = params[key][index];
          qString.push(
            `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
          );
        }
        return qString.join('&');
      } else {
        return `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`;
      }
    })
    .join('&');

  const response = await Api.get<CustomerListResponse>(
    `customers/${workspaceId}?includeWorkspaceMembers=1&includeCustomerGroupAssignments=1&${queryParams}`
  );
  response?.data && dispatch(addCustomerList(response.data));
  return response.data;
};

export const getFilterCustomerList = (payload: Payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const response = await Api.get<CustomerListResponse>(
    `customers/${workspaceId}?includeWorkspaceMembers=1&includeCustomerGroupAssignments=1&${getParams(
      paramObject
    )}`
  );
  response?.data && dispatch(addFilterCustomerList(response.data));
  return response.data;
};

export const getFilterCustomerSearchList =
  (payload: Payload) => async (dispatch) => {
    const { workspaceId, ...paramObject } = payload;
    const params = _pickBy(paramObject, _identity);
    const queryParams = Object.keys(params)
      .map((key) => {
        const qString: string[] = [];
        if (Array.isArray(params[key])) {
          //@ts-ignore
          for (let index = 0; index < params[key].length; index++) {
            const value = params[key][index];
            qString.push(
              `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
            );
          }
          return qString.join('&');
        }
        return `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`;
      })
      .join('&');
    const response = await Api.get<CustomerListResponse>(
      `customers/${workspaceId}?includeWorkspaceMembers=1&includeCustomerGroupAssignments=1&${queryParams}`
    );
    response?.data && dispatch(filterSearchedList(response.data));
    return response.data;
  };

export const getOutstandingCustomerList = (payload) => async (dispatch) => {
  const { ...paramObject } = payload;
  const params = _pickBy(paramObject, _identity);
  const queryParams = Object.keys(params)
    .map((key) => {
      const qString: string[] = [];
      if (Array.isArray(params[key])) {
        //@ts-ignore
        for (let index = 0; index < params[key].length; index++) {
          const value = params[key][index];
          qString.push(
            `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
          );
        }
        return qString.join('&');
      }
      return `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`;
    })
    .join('&');
  const response = await Api.get<CustomerPartyAccount>(
    `invoiceservice/partyAccountBook/balanceBySeller?${queryParams}`
  );
  response?.data && dispatch(addOutstandingCustomerList(response.data));
  return response.data;
};

export const createCustomerReminder =
  (payload: ReminderPayload) => async () => {
    const response = await Api.post(`communication/reminder`, payload);
    if (response?.data?.statusCode === 422 && response?.data?.message) {
      AlertMessage('ERROR', response?.data?.message);
    }
    return response.data;
  };

export const removeCustomerReminder = (payload) => async () => {
  const params = _pickBy(payload, _identity);
  const queryParams = Object.keys(params)
    .map((key) => {
      const qString: string[] = [];
      if (Array.isArray(params[key])) {
        //@ts-ignore
        for (let index = 0; index < params[key].length; index++) {
          const value = params[key][index];
          qString.push(
            `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
          );
        }
        return qString.join('&');
      }
      return `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`;
    })
    .join('&');
  const response = await Api.get(
    `communication/reminder/delete?${queryParams}`
  );
  if (response?.data?.statusCode === 422 && response?.data?.message) {
    AlertMessage('ERROR', response?.data?.message);
  }
  return response.data;
};

export const getReminders = (payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const response = await Api.get(
    `communication/reminder?workspaceId=${workspaceId}`
  );
  response?.data &&
    dispatch(addRemindersData(response.data?.reminderRecords ?? []));
  return response.data;
};

export const sendSMSToCustomers = (payload) => async () => {
  const response = await Api.post(
    `invoiceservice/communication/invites`,
    payload
  );
  if (response?.data?.statusCode === 422 && response?.data?.message) {
    AlertMessage('ERROR', response?.data?.message);
  }
  return response.data;
};

export const getCustomerSMSTemplate = (payload) => async () => {
  const response = await Api.get(
    `invoiceservice/communication/invites/template?${getParams(payload)}`
  );
  if (response?.data?.statusCode === 422 && response?.data?.message) {
    AlertMessage('ERROR', response?.data?.message);
  }
  return response.data;
};

export const getLedgerTableList = (payload) => async (dispatch) => {
  const response = await Api.get<LedgerListResponse>(
    `invoiceservice/partyAccountBook/list?${getParams(payload)}`
  );
  if (response) {
    dispatch(
      updateLedger({
        ledgerListResponse: response?.data,
        id: payload.inviteId,
      })
    );
  }
  return response?.data;
};

export const getInvoicesTableList = (payload) => async (dispatch) => {
  const { workspaceId, ...payloadObj } = payload;
  const response = await Api.get<CustomerPaymentInvoices>(
    `invoiceservice/invoices/${workspaceId}?${getParams(payloadObj)}`
  );
  if (response) {
    dispatch(
      updateInvoices({
        invoicesListResponse: response?.data,
        id: payload.inviteId,
      })
    );
  }
  return response;
};

export const getPaymentsTableList = (payload) => async (dispatch) => {
  const { workspaceId, ...payloadObj } = payload;
  const response = await Api.get<PaymentTransactions>(
    `invoiceservice/payments?${getParams(payloadObj)}`
  );
  if (response) {
    dispatch(
      updatePayments({
        paymentsListResponse: response?.data,
        id: payload.inviteId,
      })
    );
  }
  return response;
};

export const getCustomerPartyAccount = (payload) => async (dispatch) => {
  const { workspaceId, inviteId, dates } = payload;

  dispatch(updateInviteId(inviteId));
  try {
    const response = await Api.get<CustomerPartyAccount>(
      `invoiceservice/partyAccountBook/balanceBySeller?sellerWorkspaceId=${workspaceId}&includeLastPayment=true&inviteId=${inviteId}&pageNo=1&pageSize=20&includeDueInvoice=true&startDate=${dates.startDate} 00:00:00&endDate=${dates.endDate} 23:59:59&includeOpeningBalance=true`
    );

    if (response) {
      const customer = _.first(response.data?.customers);
      const patyAccount: PartyAccountBook = {
        openingBalance: customer?.openingBalance,
        outStandingBalance: customer?.outStandingBalance,
        overdueAmount: customer?.overdueAmount,
        totalCredit: customer?.totalCredit,
        totalDebit: customer?.totalDebit,
        lastPayment: customer?.lastPayment,
        dueInvoice: customer?.dueInvoice,
      };
      dispatch(
        updatePatyAccountBook({ partyAccountBook: patyAccount, id: inviteId })
      );
    }
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
    }
  }
  return null;
};
export const getCheckinDetails = (userId) => async (dispatch) => {
  const response = await Api.get<Visits[]>(`visit?customerId=${userId}`);
  if (response?.status === 200) {
    dispatch(updateVisits({ visitResponse: response?.data, id: userId }));
  }
  return response?.data;
};

export const getMessageHistory = (payload) => async (dispatch) => {
  const { workspaceId, inviteId } = payload;
  const url = `reports/sms/summary?workspaceId=${workspaceId}&inviteId=${inviteId}`;
  const response = await Api.get<MessageHistory>(url, {
    headers: {
      module: 'integration',
    },
  });
  if (response?.status === 200) {
    dispatch(
      updateMessageHistory({ messageHistory: response?.data, id: inviteId })
    );
  }
  return response?.data;
};

export const getCustomerSearchList = createAsyncThunk(
  'customers/search',
  async (payload: Payload) => {
    const { workspaceId, ...paramObject } = payload;
    const params = _pickBy(paramObject, _identity);
    const queryParams = Object.keys(params)
      .map((key) => {
        const qString: string[] = [];
        if (Array.isArray(params[key])) {
          //@ts-ignore
          for (let index = 0; index < params[key].length; index++) {
            const value = params[key][index];
            qString.push(
              `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
            );
          }
          return qString.join('&');
        }
        return `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`;
      })
      .join('&');
    const response = await Api.get<CustomerListResponse>(
      `customers/${workspaceId}?includeWorkspaceMembers=1&includeCustomerGroupAssignments=1&${queryParams}`
    );
    return response.data;
  }
);

export const downloadLedger = (payload) => async () => {
  const params = _pickBy(payload, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');

  const response = await Api.get(
    `invoiceservice/partyaccountbook/list/download?${queryParams}`,
    { responseType: 'arraybuffer' }
  );
  return response;
};

const getParams = (payload: any) => {
  const params = _pickBy(payload, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');

  return queryParams;
};
export const getAccountDetails = (inviteId) => async (dispatch) => {
  const response = await Api.get<AccountDetails>(
    `invoiceservice/party/vaccount?inviteId=${inviteId}`
  );
  if (response?.data) {
    dispatch(
      addAccountDetails({ accountDetails: response?.data, id: inviteId })
    );
  }
  return response.data;
};

export const updateMobileNumber = (payload: UpdateMobile) => async () => {
  const { inviteId, senderWorkspaceId, phone } = payload;
  const response = await Api.put(`customers/edit/${inviteId}`, {
    senderWorkspaceId: senderWorkspaceId,
    phone: phone,
  });
  //@ts-ignore
  if (response?.data?.statusCode === 422 && response?.data?.message) {
    //@ts-ignore
    AlertMessage('ERROR', response?.data?.message);
  }
  return response;
};

export const getCustomerById =
  (inviteId: string, workspaceId: string) => async () => {
    const response = await Api.get<InvitedCustomer>(
      `customers/${workspaceId}?inviteId=${inviteId}`
    );
    if (response?.data) {
      return response.data;
    }
    return null;
  };

export const getCustomerSummary = (workspaceId: string) => async () => {
  const response = await Api.get<CustomerSummaryResponse>(
    `commerce-v2/customer/summary/${workspaceId}`
  );
  if (response?.data) {
    return response?.data;
  }
  return null;
};
