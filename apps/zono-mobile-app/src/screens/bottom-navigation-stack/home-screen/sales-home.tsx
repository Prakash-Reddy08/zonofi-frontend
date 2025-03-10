import React from 'react';
import {
  AllCustomersChartCard,
  CustomersByOrderValueCard,
  DateRangeInString,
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

export const SalesHome: React.FC<SalesHomeProps> = ({
  dateRange,
  isRefetch,
  openClockInModal,
  showActiveCheckinModal,
}) => {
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

  return (
    <React.Fragment>
      <SalesMetricsCard
        showClockinModal={showClockinModal}
        dateRange={dateRange}
        salesMetricsCard={visitsResponseData as VisitsRes}
        isLoading={isLoading}
      />
      <SalesLeaderBoard
        salesLeaderBoard={salesLeaderBoardData as SalesLeaderBoardRes}
        dateRange={dateRange}
        isLoading={isLoading}
      />
      <AllCustomersChartCard
        salesOrderReport={salesOrderReportData as SalesOrdersReportRes}
        salesInvoicesReport={salesInvoicesReportData as SalesInvoicesReportRes}
        paymentsOrderReport={paymentsOrderReportData as SalesPaymentsReportRes}
        isLoading={isLoading}
        dateRange={dateRange}
      />
      <CustomersByOrderValueCard
        key="top"
        chartType={'top'}
        dateRange={dateRange}
        customerByOrderValue={
          customerByTopOrderValue as CustomerByOrderValueRes
        }
        isLoading={isLoading}
      />
      <CustomersByOrderValueCard
        key="bottom"
        chartType={'bottom'}
        dateRange={dateRange}
        customerByOrderValue={
          customerByBottomOrderValue as CustomerByOrderValueRes
        }
        isLoading={isLoading}
      />
    </React.Fragment>
  );
};
