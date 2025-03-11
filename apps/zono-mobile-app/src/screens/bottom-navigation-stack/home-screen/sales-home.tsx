import React, { memo } from 'react';
import {
  AllCustomersChartCard,
  CustomersByOrderValueCard,
  DateRangeInString,
  HomeScreenLoader,
  SalesLeaderBoard,
  SalesMetricsCard,
  useSalesHomeData,
} from '@zonofi/zono-app';
import {
  CustomerByOrderValueRes,
  SalesInvoicesReportRes,
  SalesLeaderBoardRes,
  SalesOrdersReportRes,
  SalesPaymentsReportRes,
  VisitsRes,
  getActiveVisitId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface SalesHomeProps {
  dateRange: DateRangeInString;
  isRefetch: boolean;
  openClockInModal: () => void;
  showActiveCheckinModal: () => void;
}

const SalesHome: React.FC<SalesHomeProps> = memo(
  ({ dateRange, isRefetch, openClockInModal, showActiveCheckinModal }) => {
    const currentVisitId = useAppSelector(getActiveVisitId);

    const {
      visitsResponseData,
      salesLeaderBoardData,
      salesOrderReportData,
      salesInvoicesReportData,
      paymentsOrderReportData,
      customerByTopOrderValue,
      customerByBottomOrderValue,
      isLoading,
    } = useSalesHomeData(dateRange, isRefetch);

    const showClockinModal = () => {
      if (currentVisitId) showActiveCheckinModal();
      else openClockInModal();
    };

    return isLoading ? (
      <HomeScreenLoader />
    ) : (
      <React.Fragment>
        <SalesMetricsCard
          showClockinModal={showClockinModal}
          dateRange={dateRange}
          salesMetricsCard={visitsResponseData as VisitsRes}
        />
        <SalesLeaderBoard
          salesLeaderBoard={salesLeaderBoardData as SalesLeaderBoardRes}
          dateRange={dateRange}
        />
        <AllCustomersChartCard
          salesOrderReport={salesOrderReportData as SalesOrdersReportRes}
          salesInvoicesReport={
            salesInvoicesReportData as SalesInvoicesReportRes
          }
          paymentsOrderReport={
            paymentsOrderReportData as SalesPaymentsReportRes
          }
          dateRange={dateRange}
        />
        <CustomersByOrderValueCard
          key="top"
          chartType={'top'}
          dateRange={dateRange}
          customerByOrderValue={
            customerByTopOrderValue as CustomerByOrderValueRes
          }
        />
        <CustomersByOrderValueCard
          key="bottom"
          chartType={'bottom'}
          dateRange={dateRange}
          customerByOrderValue={
            customerByBottomOrderValue as CustomerByOrderValueRes
          }
        />
      </React.Fragment>
    );
  }
);

export default SalesHome;
