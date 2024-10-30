import { BusinessSummaryReportResponse } from '@zonofi/seller-rtk-store';
import { SelectedReportDate, DateFilter } from '@zonofi/shared';
import moment from 'moment';

interface BusinessMatricCardHookProps {
  metricsData: BusinessSummaryReportResponse;
  selectedDate: SelectedReportDate;
}

export const useBusinessMetricCard = ({
  metricsData,
  selectedDate,

}: BusinessMatricCardHookProps) => {
  const data = metricsData?.data?.map((item) => {
    const currentDate = item?.currDateRange?.split(' -')[0];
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
        : moment(currentDate, 'DD-MM-YYYY').format('DD-MM');
    return {
      name,
      currValue: item?.currValue,
      prevValue: item?.prevValue, 
    };
  });
  return data
};
