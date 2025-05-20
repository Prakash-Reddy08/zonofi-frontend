import React, { useState } from 'react';
import { CreditsMetrics } from './CreditsMetrics/CreditsMetrics';
import { CreditsTable } from './CreditsTable/CreditsTable';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetBillingSummaryQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';
import moment from 'moment';
interface ICreditsProps {
  setIsTopUpModalOpen: (val: boolean) => void;
}

export const Credits: React.FunctionComponent<ICreditsProps> = (props) => {
  const { setIsTopUpModalOpen } = props;
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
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

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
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
      />
    </div>
  );
};
