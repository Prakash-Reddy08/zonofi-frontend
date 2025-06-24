import React, { useMemo, useState } from 'react';
import { CreditsMetrics } from './CreditsMetrics/CreditsMetrics';
import { CreditsTable } from './CreditsTable/CreditsTable';
import {
  getAppliedFilters,
  getWorkspaceId,
  TrackEventType,
  useAppSelector,
  useLazyGetBillingSummaryQuery,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';
import moment from 'moment';
import _ from 'lodash';
interface ICreditsProps {
  setIsTopUpModalOpen: (val: boolean) => void;
}

export const Credits: React.FunctionComponent<ICreditsProps> = (props) => {
  const { setIsTopUpModalOpen } = props;
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedDateFilters = appliedFilters?.calendarInputItem
    ? Object.entries(appliedFilters.calendarInputItem).flat(1)[0]
    : [];
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [openCalendar, setOpenCalendar] = useState(false);
  const [getBillingSummary, billingSummary] = useLazyGetBillingSummaryQuery();
  const [trackEventApi] = useTrackEventMutation();

  const isLoading = useMemo(() => {
    return billingSummary?.isFetching || billingSummary?.isLoading;
  }, [billingSummary]);

  useEffect(() => {
    getBillingSummary({
      params: {
        sellerWorkspaceId: sellerWorkspaceId,
      },
      body: {
        filters: {
          startDate: moment(dateSelectionRange?.startDate).format('YYYY-MM-DD'),
          endDate: moment(dateSelectionRange?.endDate).format('YYYY-MM-DD'),
          pageNo: pageNo,
          pageSize: pageSize,
        },
      },
    });
  }, [pageNo, pageSize, dateSelectionRange]);

  useEffect(() => {
    if (_.isEmpty(selectedDateFilters)) {
      setDateSelectionRange({
        startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
        endDate: new Date(moment().format('YYYY-MM-DD')),
      });
    }
  }, [appliedFilters?.calendarInputItem]);

  useEffect(() => {
    trackEventApi({ eventType: TrackEventType.CREDITS_SUMMARY_VIEW });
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
