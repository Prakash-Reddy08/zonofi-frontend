import { getFormattedAmount } from '@zonofi/common';
import {
  BusinessMetricsEnum,
  BusinessSummaryReportResponse,
} from '@zonofi/seller-rtk-store';
import { SelectedReportDate, DateFilter } from '@zonofi/shared';
import moment from 'moment';

interface BusinessMatricCardHookProps {
  metricsDataRes: {
    title: string;
    data: BusinessSummaryReportResponse;
    isLoading: boolean;
    isError: boolean;
    type: BusinessMetricsEnum;
  };
  selectedDate: SelectedReportDate;
}

export const useBusinessMetricCard = ({
  metricsDataRes,
  selectedDate,
}: BusinessMatricCardHookProps) => {
  const metricsData = metricsDataRes?.data;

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
      selectedDate.label === DateFilter.This_Week ||
      selectedDate.label === DateFilter.Last_Week
        ? weekdayName
        : `${moment(prevDate, 'DD-MM-YYYY').format('DD-MM')} ${moment(
            currentDate,
            'DD-MM-YYYY'
          ).format('DD-MM')}`;
    const updateCurrValue =
      metricsDataRes?.type === BusinessMetricsEnum.TOTAL_REVENUE ||
      BusinessMetricsEnum.TOTAL_PAYMENTS_RECEIVED ||
      BusinessMetricsEnum.TOTAL_OUTSTANDING
        ? getFormattedAmount(Number(item?.currValue) / 100)
        : item?.currValue;
    const updatePrevValue =
      metricsDataRes?.type === BusinessMetricsEnum.TOTAL_REVENUE ||
      BusinessMetricsEnum.TOTAL_PAYMENTS_RECEIVED ||
      BusinessMetricsEnum.TOTAL_OUTSTANDING
        ? getFormattedAmount(Number(item?.prevValue) / 100)
        : item?.prevValue;
    return {
      name,
      currValue: updateCurrValue,
      prevValue: updatePrevValue,
    };
  });
  return data;
};
