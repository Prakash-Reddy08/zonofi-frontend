import { Api } from '../../Middlewares';
import { AlertMessage } from '@zonofi/shared';
import { bugsnagService } from '@zonofi/seller-utilities';
import {
  CollectionByTeamMemberRequest,
  CollectionByTeamMember,
  DueTodayByCustomerSegment,
  DueByRoute,
  CollectionReport,
  CollectionSummaryReport,
  DueByCustomerReport,
  DaybookSummary,
  CustomerLederSummary,
  OutstandingSummaryOfTeamMember,
  OutstandingRouteSummary,
} from './DayBookModel';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { dispatch } from '../../root/root';
import {
  addDueByCustomerReport,
  addDueByRoute,
  addDueTodayByCustomerSegments,
  addTodaysCollectionByTeamMembers,
  addCollectionReport,
  addCollectionSummaryReport,
  addDaybookSummary,
  addCustomerLederSummary,
  addOutstandingSummaryOfTeamMember,
  addOutstandingRouteSummary,
  addOutstandingByTeamMember,
} from './DayBookSlice';
import { AxiosResponse } from 'axios';

export const getDueByCustomerSegemnts = (payload) => async () => {
  try {
    const { workspaceId } = payload;
    const url = `reports/daybook/due-today-by-customer?${getQueryParams(
      payload
    )}`;
    const response = await Api.get<DueTodayByCustomerSegment[]>(url, {
      headers: {
        module: 'integration',
        workspaceId: workspaceId,
      },
    });

    if (response?.data) {
      dispatch(addDueTodayByCustomerSegments(response?.data));
    }
    return response.data;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying TodayByCustomers data',
      });
    }
    return null;
  }
};

export const getCollectionByTeamMembers =
  (payload: CollectionByTeamMemberRequest) => async () => {
    try {
      const url = `reports/daybook/today-collection-by-member?${getQueryParams(
        payload
      )}`;
      const response = await Api.get<CollectionByTeamMember>(url, {
        headers: {
          module: 'integration',
        },
      });
      if (response?.data) {
        dispatch(addTodaysCollectionByTeamMembers(response.data));
      }
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        // console.log(err);
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({
          error: 'Error in displaying TodayCollectionByTeamMembers data',
        });
      }
    }
  };

export const getDueByRoute = (payload) => async () => {
  try {
    const { workspaceId } = payload;
    const url = `reports/daybook/due-by-route?${getQueryParams(payload)}`;
    const response = await Api.get<DueByRoute>(url, {
      headers: {
        module: 'integration',
        workspaceId: workspaceId,
      },
    });

    if (response?.data) {
      dispatch(addDueByRoute(response?.data));
    }
    return response.data;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying TodayByCustomers data',
      });
    }
    return null;
  }
};

export const getDueByCustomerReport = (payload) => async () => {
  try {
    const url = `reports/daybook/due-by-customer-report?${getQueryParams(
      payload
    )}`;
    const response = await Api.get<DueByCustomerReport>(url, {
      headers: {
        module: 'integration',
      },
    });

    if (response?.data) {
      dispatch(addDueByCustomerReport(response?.data));
    }
    return response?.data;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying Customer Reports data',
      });
    }
    return null;
  }
};

export const getDaybookSummary = (payload) => async () => {
  try {
    const { workspaceId, ...queryParams } = payload;
    const response: AxiosResponse<DaybookSummary> = await Api.get(
      `invoiceservice/invoices/aggregated/${workspaceId}?${getQueryParams(
        queryParams
      )}`
    );
    if (response?.data) {
      dispatch(addDaybookSummary(response?.data));
    }
    return response.data;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying Daybook Summary data',
      });
    }
    return null;
  }
};

export const getCollectionReport = (payload) => async () => {
  try {
    const url = `invoiceservice/reports/payments?${getQueryParams(payload)}`;
    const response = await Api.get(url);
    if (response?.data) {
      dispatch(addCollectionReport(response?.data?.payments));
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying Collection Report data',
      });
    }
  }
};

export const getCollectionReportSummary = (payload) => async () => {
  try {
    const url = `invoiceservice/reports/payments/summary?${getQueryParams(
      payload
    )}`;
    const response = await Api.get<CollectionSummaryReport>(url);
    if (response?.data) {
      dispatch(addCollectionSummaryReport(response?.data));
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying Collection Report Summary data',
      });
    }
  }
};

export const downloadCollectionByTeamMembers = (payload) => async () => {
  try {
    const url = `reports/daybook/today-collection-by-member/download?${getQueryParams(
      payload
    )}`;
    const response = await Api.get(url, {
      headers: {
        module: 'integration',
      },
      responseType: 'arraybuffer',
    });
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in downloading',
      });
    }
    return null;
  }
};

export const downloadTeamMemberCollection = (payload) => async () => {
  try {
    const url = `invoiceservice/reports/payments/download?${getQueryParams(
      payload
    )}`;
    const response = await Api.get(url, { responseType: 'arraybuffer' });
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in downloading',
      });
    }
    return null;
  }
};

export const downloadDueByCustomers = (payload) => async () => {
  try {
    const url = `reports/daybook/due-by-customer-report/download?${getQueryParams(
      payload
    )}`;
    const response = await Api.get(url, {
      headers: {
        module: 'integration',
      },
      responseType: 'arraybuffer',
    });
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in downloading',
      });
    }
    return null;
  }
};

export const downloadDueByRoutes = (payload) => async () => {
  try {
    const url = `reports/daybook/due-by-route/download?${getQueryParams(
      payload
    )}`;
    const response = await Api.get(url, {
      headers: {
        module: 'integration',
      },
      responseType: 'arraybuffer',
    });
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in downloading',
      });
    }
    return null;
  }
};

export const downloadCollectionSummary = (payload) => async () => {
  try {
    const url = `invoiceservice/reports/payments/download?${getQueryParams(
      payload
    )}`;
    const response = await Api.get(url, { responseType: 'arraybuffer' });
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in downloading',
      });
    }
    return null;
  }
};

export const downloadOutstandingSummary = (payload) => async () => {
  try {
    const url = `invoiceservice/reports/invoices/download?${getQueryParams(
      payload
    )}`;
    const response = await Api.get(url, { responseType: 'arraybuffer' });
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in downloading',
      });
    }
    return null;
  }
};

export const getCustomerLederSummary = (payload) => async () => {
  try {
    const { workspaceId } = payload;
    const url = `reports/daybook/customer-ledger-summary?${getQueryParams(
      payload
    )}`;
    const response = await Api.get<CustomerLederSummary>(url, {
      headers: {
        module: 'integration',
        workspaceId: workspaceId,
      },
    });
    if (response?.data) {
      dispatch(addCustomerLederSummary(response?.data));
    }
    return response.data;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying TodayByCustomers data',
      });
    }
    return null;
  }
};

export const getoutstandingSummaryOfTeamMembers = (payload) => async () => {
  try {
    const { workspaceId } = payload;
    const url = `reports/daybook/dueOfTeamMember?${getQueryParams(payload)}`;
    const response = await Api.get<OutstandingSummaryOfTeamMember>(url, {
      headers: {
        module: 'integration',
        workspaceId: workspaceId,
      },
    });
    if (response?.data) {
      dispatch(addOutstandingSummaryOfTeamMember(response?.data));
    }
    return response.data;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying TodayByCustomers data',
      });
    }
    return null;
  }
};

export const getOutstandingRouteSummary = (payload) => async () => {
  try {
    const { workspaceId, customerGroupId } = payload;
    const url = `invoiceservice/reports/invoices?${getQueryParams(payload)}`;
    const response = await Api.get<OutstandingRouteSummary>(url);
    if (response?.data) {
      dispatch(addOutstandingRouteSummary(response?.data));
      return response?.data;
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying Collection Report Summary data',
      });
    }
  }
  return null;
};

export const downloadCustomerLedgerSummary = (payload) => async () => {
  try {
    const url = `reports/daybook/customer-ledger-summary/download?${getQueryParams(
      payload
    )}`;
    const response = await Api.get(url, {
      headers: {
        module: 'integration',
      },
      responseType: 'arraybuffer',
    });
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in downloading',
      });
    }
    return null;
  }
};

export const downloadTemaMemberOutstandingSummary = (payload) => async () => {
  try {
    const url = `reports/daybook/dueOfTeamMember/download?${getQueryParams(
      payload
    )}`;
    const response = await Api.get(url, {
      headers: {
        module: 'integration',
      },
    });
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in downloading',
      });
    }
    return null;
  }
};

export const getOutstandingByTeamMember = (payload) => async () => {
  try {
    const url = `invoiceservice/reports/invoices?${getQueryParams(payload)}`;
    const response = await Api.get<OutstandingRouteSummary>(url);
    if (response?.data) {
      dispatch(addOutstandingByTeamMember(response?.data));
      return response?.data;
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying Outstanding team member data',
      });
    }
  }
  return null;
};

const getQueryParams = (payload: any) => {
  const params = _pickBy(payload, _identity);
  return Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
};
