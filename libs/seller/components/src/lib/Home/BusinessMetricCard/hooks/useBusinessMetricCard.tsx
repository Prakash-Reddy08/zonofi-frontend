import { getFormattedAmount } from '@zonofi/common';
import {
  BusinessMetricsEnum,
  BusinessSummaryReportResponse,
} from '@zonofi/seller-rtk-store';
import { SelectedDateRange } from '@zonofi/shared';
import moment from 'moment';

interface BusinessMatricCardHookProps {
  metricsData: BusinessSummaryReportResponse;
  selectedDate: SelectedDateRange;
  type: any;
}

export const useBusinessMetricCard = ({
  metricsData,
  selectedDate,
  type,
}: BusinessMatricCardHookProps) => {
  const data = metricsData?.data?.map((item) => {
    const prevDate = item?.currDateRange?.split(' - ')[0];
    const currentDate = item?.currDateRange?.split(' - ')[1];
    const date = new Date(
      moment(currentDate, 'DD-MM-YYYY').format('YYYY-MM-DD')
    );
    const weekDaysShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayOfWeek = date.getDay();
    const weekdayName = weekDaysShort[dayOfWeek];

    const name =
      selectedDate.label === 'This Week' || selectedDate.label === 'Last Week'
        ? weekdayName
        : `${moment(prevDate, 'DD-MM-YYYY').format('DD-MMM')}`;
    const updateCurValue =
      type === BusinessMetricsEnum.TOTAL_REVENUE
        ? Number(item?.currValue) / 100
        : Number(item?.currValue);
    const updatePrevValue =
      type === BusinessMetricsEnum.TOTAL_REVENUE
        ? Number(item?.prevValue) / 100
        : item?.prevValue;
    const tooltipValue =
      selectedDate.label === DateFilter.This_Week ||
      selectedDate.label === DateFilter.Last_Week
        ? weekdayName
        : `${moment(prevDate, 'DD-MM-YYYY').format('DD,MMM')} - ${moment(
            currentDate,
            'DD-MM-YYYY'
          ).format('DD,MMM')}`;
    const tooltipValueFor =
      type === BusinessMetricsEnum.TOTAL_REVENUE
        ? 'Revenue'
        : type === BusinessMetricsEnum.NO_OF_INVOICES_SENT
        ? 'Invoices'
        : type === BusinessMetricsEnum.TOTAL_OUTSTANDING
        ? 'Outstanding'
        : type === BusinessMetricsEnum.TOTAL_PAYMENTS_RECEIVED
        ? 'Payments'
        : '';

    return {
      name,
      updateCurValue,
      currValue: updateCurValue,
      prevValue: updatePrevValue,
      tooltipValue,
      tooltipValueFor,
    };
  });
  return data;
};
