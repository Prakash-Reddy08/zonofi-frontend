import { getFormattedAmount } from '@zonofi/common';
import {
  BusinessMetricsEnum,
  BusinessSummaryReportResponse,
} from '@zonofi/seller-rtk-store';
import { SelectedReportDate, DateFilter } from '@zonofi/shared';
import moment from 'moment';

interface BusinessMatricCardHookProps {
  metricsData: BusinessSummaryReportResponse;
  selectedDate: SelectedReportDate;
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
    console.log(item, 'return the item ');
    const name =
      selectedDate.label === DateFilter.This_Week ||
      selectedDate.label === DateFilter.Last_Week
        ? weekdayName
        : `${moment(prevDate, 'DD-MM-YYYY').format('DD-MM')} ${moment(
            currentDate,
            'DD-MM-YYYY'
          ).format('DD-MM')}`;
    const updateCurValue =
      type === BusinessMetricsEnum.TOTAL_REVENUE ||
      BusinessMetricsEnum.TOTAL_PAYMENTS_RECEIVED ||
      BusinessMetricsEnum.TOTAL_OUTSTANDING
        ? Number(item?.currValue) / 100
        : Number(item?.currValue);
    const updatePrevValue =
      type === BusinessMetricsEnum.TOTAL_REVENUE ||
      BusinessMetricsEnum.TOTAL_PAYMENTS_RECEIVED ||
      BusinessMetricsEnum.TOTAL_OUTSTANDING
        ? Number(item?.currValue) / 100
        : item?.currValue;

    return {
      name,
      currValue: updateCurValue,
      prevValue: updatePrevValue,
    };
  });
  return data;
};
