import React, { Dispatch, SetStateAction, useMemo, useState } from 'react';
import { CreditsMetrics } from './CreditsMetrics/CreditsMetrics';
import { CreditsTable } from './CreditsTable/CreditsTable';
import {
  getAppliedFilters,
  TrackEventType,
  useAppSelector,
  useTrackEventMutation,
  useLazyGetBillingSummaryQuery,
  finService,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';
import moment from 'moment';
import _ from 'lodash';
interface ICreditsProps {
  setIsTopUpModalOpen: (val: boolean) => void;
  pageNo: number;
  setPageNo: (num: number) => void;
  pageSize: number;
  setPageSize: (num: number) => void;
  dateSelectionRange: any;
  setDateSelectionRange: Dispatch<
    SetStateAction<{
      startDate: Date;
      endDate: Date;
    }>
  >;
  getBillingSummary: any;
  billingSummary: any;
}

export const Credits: React.FunctionComponent<ICreditsProps> = (props) => {
  const {
    setIsTopUpModalOpen,
    billingSummary,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    dateSelectionRange,
    setDateSelectionRange,
  } = props;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const [openCalendar, setOpenCalendar] = useState(false);
  const [trackEventApi] = useTrackEventMutation();

  const isLoading = useMemo(() => {
    return billingSummary?.isFetching || billingSummary?.isLoading;
  }, [billingSummary]);

  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  useEffect(() => {
    finService.trackEvent(TrackEventType.CREDITS_SUMMARY_VIEW);
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        position: 'relative',
        borderRadius: 6,
        borderWidth: 1,
        borderStyle: 'solid',
        borderColor: '#D9D9D9',
        overflow: 'hidden',
      }}
    >
      <CreditsMetrics
        setIsTopUpModalOpen={setIsTopUpModalOpen}
        billingSummary={billingSummary?.data}
      />
      <CreditsTable
        billingSummary={billingSummary?.data}
        pageNo={pageNo}
        setPageNo={setPageNo}
        pageSize={pageSize}
        setPageSize={setPageSize}
        startRecord={startRecord}
        setStartRecord={setStartRecord}
        endRecord={endRecord}
        setEndRecord={setEndRecord}
        totalCount={totalCount}
        setTotalCount={setTotalCount}
        dateSelectionRange={dateSelectionRange}
        setDateSelectionRange={setDateSelectionRange}
        openCalendar={openCalendar}
        setOpenCalendar={setOpenCalendar}
        isLoading={isLoading}
      />
    </div>
  );
};
