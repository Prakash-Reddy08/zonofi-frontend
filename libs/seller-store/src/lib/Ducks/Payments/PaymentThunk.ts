import { AlertMessage } from '../../../Common/Components/AlertMessage';
import { bugsnagService } from '../../../Bugsnag/BugsnagService';
import {
  PaymentsTransactionDetailPayloadProps,
  PaymentsTransactionsAggregatedResponse,
  PaymentsTransactionsEntity,
  PaymentsTransactionsPayloadProps,
  PaymentsTransactionsResponse,
  RecordDetails
} from './interfaces';
import { AxiosResponse } from 'axios';
import { getPaymentsTransactionsSuccess } from './Operations';
// import { Api } from '../../State/Middlewares';
import _pickBy from 'lodash/pickBy';
import { Api } from '../../Middlewares';
import _identity from 'lodash/identity';

export const getPaymentsTransactionsDataRecords =
  (payload: PaymentsTransactionsPayloadProps) => async (dispatch) => {
    const { ...paramObject } = payload;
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
        }
        return `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`;
      })
      .join('&');
    try {
      const response: AxiosResponse<PaymentsTransactionsResponse> =
        await Api.get(`invoiceservice/payments?${queryParams}`);

      await dispatch(
        getPaymentsTransactionsSuccess({
          payments: response.data.payments,
          pageNo: response.data.pageNo,
          endRecord: response.data.endRecord,
          startRecord: response.data.startRecord,
          total: response.data.total
        })
      );

      return response;
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        console.log(err);
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({
          error: 'Error in getting payment invoice record'
        });
      }
    }
  };

export const getPaymentsTransactionsAggregatedData =
  (payload: PaymentsTransactionsPayloadProps) => async (dispatch) => {
    const { ...paramObject } = payload;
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
        }
        return `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`;
      })
      .join('&');
    try {
      const response: AxiosResponse<PaymentsTransactionsAggregatedResponse> =
        await Api.get(`invoiceservice/payments/aggregated?${queryParams}`);
      return response;
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        console.log(err);
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({
          error: 'Error in getting payment invoice record'
        });
      }
    }
  };

export const recordPaymentOffline =
  (payload: RecordDetails) => async (dispatch) => {
    try {
      const response: AxiosResponse<PaymentsTransactionsResponse> =
        await Api.post('invoiceservice/payments', payload);

      return response;
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        console.log(err);
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({
          error: 'Error in getting payment invoice record'
        });
      }
    }
  };

export const updatePayment = (payload: RecordDetails) => async (dispatch) => {
  try {
    const response: AxiosResponse<PaymentsTransactionsResponse> = await Api.put(
      'invoiceservice/payments/edit',
      payload
    );

    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in updating payment invoice record'
      });
    }
  }
};

export const cancelPayment = (payload: any) => async (dispatch) => {
  try {
    const response: AxiosResponse<PaymentsTransactionsResponse> =
      await Api.post('invoiceservice/payments/cancel', payload);

    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in cancelling payment invoice record'
      });
    }
  }
};

export const getPaymentsTransactionsDataRecordById =
  (payload: PaymentsTransactionDetailPayloadProps) => async (dispatch) => {
    const { ...paramObject } = payload;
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
        }
        return `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`;
      })
      .join('&');
    try {
      const response: AxiosResponse<PaymentsTransactionsEntity> = await Api.get(
        `invoiceservice/payments/find?${queryParams}`
      );
      return response;
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        console.log(err);
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({
          error: 'Error in getting payment invoice record'
        });
      }
    }
  };

export const downloadPaymentDetailsPdf = (payload) => async () => {
  const { ...paramObject } = payload;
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
      }
      return `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`;
    })
    .join('&');
  try {
    const response = await Api.get(
      `invoiceservice/payments/download-payment-details?${queryParams}`,
      { responseType: 'arraybuffer' }
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in downloading pdf'
      });
    }
  }
};

export const downloadPaymentCSV = (payload) => async () => {
  const { ...paramObject } = payload;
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
      }
      return `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`;
    })
    .join('&');
  try {
    const response = await Api.get(
      `invoiceservice/payments/download?${queryParams}`
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in downloading csv'
      });
    }
  }
};

export const getPaymentsChartData = (payload) => async (dispatch) => {
  try {
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get(
      `api/reports/get-daily-transanctions-by-customer?${queryParams}`,
      {
        headers: {
          module: 'integration'
        }
      }
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting payments chart data'
      });
    }
  }
};

export const getPaymentModeChartData = (payload) => async (dispatch) => {
  try {
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get(
      `api/reports/get-daily-transanctions-by-paymentmode?${queryParams}`,
      {
        headers: {
          module: 'integration'
        }
      }
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting payments mode chart data'
      });
    }
  }
};

export const getPaymentsDaybookData = (payload) => async (dispatch) => {
  try {
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get(
      `invoiceservice/reports/payments?${queryParams}`
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting payments daybook data'
      });
    }
  }
};

export const getTodayPaymentsCustomerData = (payload) => async (dispatch) => {
  try {
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get(
      `invoiceservice/payments/aggregate?${queryParams}`
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting payments and customer data'
      });
    }
  }
};

export const getPaymentsDaybookPDF = (payload) => async (dispatch) => {
  try {
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get(
      `invoiceservice/payments/download?${queryParams}`,
      { responseType: 'arraybuffer' }
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting download payments daybook pdf'
      });
    }
  }
};
