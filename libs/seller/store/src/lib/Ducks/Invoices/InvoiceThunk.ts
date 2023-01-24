//@ts-nocheck
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { Api } from '../../Middlewares';
import { AlertMessage } from '@zonofi/shared';
import { bugsnagService, envConfig } from '@zonofi/seller-utilities';
import { getPaymentInvoiceSuccess } from './InvoiceSlice';
import {
  AggregationResultPayloadProps,
  AggregationResultResponse,
  InvoicesEntity,
  PaymentInvoiceByIdPayloadProps,
  PaymentInvoices,
  PaymentInvoicesPayloadProps,
} from './interfaces';
import { AxiosResponse } from 'axios';
import { userOperations } from '../User';
import { sessionOperations } from '../Session';

const API_ENDPOINT = envConfig.getConfigValue('API_ENDPOINT');

export const getPaymentInvoiceRecords =
  (payload: PaymentInvoicesPayloadProps) => async (dispatch) => {
    const { workspaceId, isNoNeedToDispatch, ...paramObject } = payload;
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
      // const response: AxiosResponse<PaymentInvoices> = await Api.get(
      //   `invoiceservice/invoices/${workspaceId}?${queryParams}`
      // );
      // if (!isNoNeedToDispatch) {
      //   await dispatch(
      //     getPaymentInvoiceSuccess({
      //       invoices: response.data.invoices,
      //       pageNo: payload.pageNo,
      //       endRecord: response.data.endRecord,
      //       startRecord: response.data.startRecord,
      //       totalInvoices: response.data.totalInvoices,
      //     })
      //   );
      // } else if (response.data.totalInvoices > 0) {
      //   await dispatch(
      //     sessionOperations.writeSessionData({
      //       param: 'isPaymentInvoicesAvailable',
      //       value: true,
      //     })
      //   );
      // }

      return new PaymentInvoices();
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        console.log(err);
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({
          error: 'Error in getting payment invoice record',
        });
      }
    }
  };

export const getPaymentInvoiceById =
  (payload: PaymentInvoiceByIdPayloadProps) => async (dispatch) => {
    const { invoiceId, ...paramObject } = payload;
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
      const response: AxiosResponse<InvoicesEntity> = await Api.get(
        `invoiceservice/invoice/${invoiceId}?${queryParams}`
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
          error: 'Error in getting payment invoice record',
        });
      }
    }
  };

export const getPaymentInvoiceAggregationResults =
  (payload: AggregationResultPayloadProps) => async () => {
    const { workspaceId, ...paramObject } = payload;
    const params = _pickBy(paramObject, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    try {
      const response: AxiosResponse<AggregationResultResponse> = await Api.get(
        `invoiceservice/invoices/aggregated/${workspaceId}?${queryParams}`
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
          error: 'Error in getting payment invoice record',
        });
      }
    }
  };

export const getUploadHistoryFromServer = (payload) => async (dispatch) => {
  try {
    const params = _pickBy(payload, _identity);
    const user = userOperations.getUser();
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get(`api/batches/list?${queryParams}`, {
      headers: {
        module: 'integration',
        workspaceId: user.workspaceId,
      },
    });
    return response.data.data;
  } catch (err) {
    console.log(err);
  }
};

export const uploadCSVFile = (payload, uploadType) => async (dispatch) => {
  const { files, onSuccess } = payload;
  const user = userOperations.getUser();
  const { workspaceId } = user;
  let url = '';
  switch (uploadType) {
    case 'Customer':
      url = 'upload/customers';

      break;
    case 'Invoice':
      url = 'upload/invoices';

      break;
    case 'Payment':
      url = 'upload/payments';

      break;
    default:
      break;
  }
  files.forEach(async (file) => {
    if (file.data) {
      try {
        await Api.post(
          url,
          {
            workspaceId: workspaceId,
            records: file.data,
            fileName: file.name,
          },
          {
            headers: {
              workspaceId: workspaceId,
              module: 'integration',
            },
          }
        );
        if (onSuccess) {
          onSuccess();
        }
      } catch (error) {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({ error: 'Error in uploading invoices' });
      }
    }
  });
};

export const getCommunicationTemplateData = (payload) => async () => {
  const { ...paramObject } = payload;
  try {
    const user = userOperations.getUser();
    const params = _pickBy(paramObject, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get(
      `invoiceservice/communication/invoices/template?${queryParams}`
    );
    return response;
  } catch (err) {
    if (err?.response?.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting template data' });
      console.log(err);
    }
  }
};

export const triggerShareEvent = (payload) => async () => {
  try {
    const user = userOperations.getUser();
    const { workspaceId } = user;
    const response = await Api.post(
      `invoiceservice/communication/invoices`,
      payload
    );
    return response;
  } catch (err) {
    if (err?.response?.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in sharing data' });
      console.log(err);
    }
  }
};

export const getInvoicesChartData = (payload) => async (dispatch) => {
  try {
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get(
      `api/reports/get-daily-invoice-reports?${queryParams}`,
      {
        headers: {
          module: 'integration',
        },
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
        error: 'Error in getting invoices chart data',
      });
    }
  }
};

export const getInvoiceAgingChartData = (payload) => async (dispatch) => {
  try {
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get(
      `api/reports/get-invoice-aging-report?${queryParams}`,
      {
        headers: {
          module: 'integration',
        },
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
        error: 'Error in getting invoice aging chart data',
      });
    }
  }
};

export const getLastRefreshToken = () => async () => {
  try {
    const response = await Api.get(`api/reports/get-refresh-time`, {
      headers: {
        module: 'integration',
      },
    });
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting last refreshing time token',
      });
    }
  }
};

export const downloadInvoiceDetailsPdf = (payload) => async () => {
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
      `invoiceservice/invoice/download-invoice-details?${queryParams}`,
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
        error: 'Error in downloading pdf',
      });
    }
  }
};

export const getInvoicesDaybookData = (payload) => async (dispatch) => {
  try {
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get(
      `invoiceservice/reports/invoices?${queryParams}`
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
        error: 'Error in getting invoices daybook data',
      });
    }
  }
};

export const getTodayInvoicesCustomerData = (payload) => async (dispatch) => {
  try {
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get(
      `invoiceservice/invoices/aggregate?${queryParams}`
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
        error: 'Error in getting invoices and customer data',
      });
    }
  }
};

export const cancelInvoice = (payload) => async () => {
  try {
    const user = userOperations.getUser();
    const { workspaceId } = user;
    const response = await Api.post(
      `invoiceservice/invoice/${workspaceId}`,
      payload
    );
    return response;
  } catch (err) {
    if (err?.response?.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in cancelling invoice' });
      console.log(err);
    }
  }
};

export const getAllIdsFromServer = (payload) => async () => {
  try {
    const user = userOperations.getUser();
    const { workspaceId } = user;
    const response = await Api.post(
      `invoiceservice/reports/invoices/allIds/${workspaceId}`,
      payload
    );

    return response;
  } catch (err) {
    if (err?.response?.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in Ids' });
      console.log(err);
    }
  }
};

export const sendSMS = (payload) => async () => {
  try {
    const user = userOperations.getUser();
    const { workspaceId } = user;
    const response = await Api.post(
      `invoiceservice/communication/invoices`,
      payload
    );
    return response;
  } catch (err) {
    if (err?.response?.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in cancelling invoice' });
      bugsnagService.notify({ error: 'Error in sms' });
      console.log(err);
    }
  }
};

export const smartFilter = (payload) => async () => {
  try {
    const user = userOperations.getUser();
    const { workspaceId } = user;
    const response = await Api.post(
      `invoiceservice/reports/invoices/${workspaceId}`,
      payload
    );
    return response;
  } catch (err) {
    if (err?.response?.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in smart filter' });
      console.log(err);
    }
  }
};
