import { useLocation, useNavigate } from 'react-router-dom';
import moment from 'moment';
import { defaultDateRangeValue } from '../helpers';
import { DateRangeState } from '@zonofi/seller-rtk-store';

export const useUrlDateRange = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const getDateFromParams = (key: string) => {
    const value = searchParams.get(key);
    return value ? moment(value, 'DD-MM-YYYY').toDate() : null;
  };

  const startDate =
    getDateFromParams('startDate') || defaultDateRangeValue.startDate;
  const endDate = getDateFromParams('endDate') || defaultDateRangeValue.endDate;

  const dateRangeFromUrl: DateRangeState = {
    key: 'selection',
    startDate,
    endDate,
  };

  const updateRange = (newRange: DateRangeState, targetPath?: string) => {
    const newParams = new URLSearchParams(location.search);
    newParams.set('startDate', moment(newRange.startDate).format('DD-MM-YYYY'));
    newParams.set('endDate', moment(newRange.endDate).format('DD-MM-YYYY'));

    const path = targetPath || location.pathname;
    navigate(`${path}?${newParams.toString()}`, { replace: true });
  };

  const resetRange = () => {
    const newParams = new URLSearchParams(location.search);
    newParams.delete('startDate');
    newParams.delete('endDate');
    navigate(`${location.pathname}?${newParams.toString()}`, { replace: true });
  };

  return { dateRangeFromUrl, updateRange, resetRange };
};
