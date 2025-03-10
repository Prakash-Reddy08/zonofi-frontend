import React from 'react';
import {
  AllCustomersChartCard,
  CustomersByOrderValueCard,
  DateRangeInString,
  globalStyles,
  QuickLinksGroup,
  RevenueMetricsCard,
  SalesLeaderBoard,
  useSellerHomeData,
  ZoAiInsightsCard,
} from '@zonofi/zono-app';
import {
  CustomersByOrderValueResponse,
  DailyInvoicesReportResponse,
  DailyPaymentsReportResponse,
  RevenueReportResponse,
  SalesLeaderBoardRes,
  ZoAiReportResponse,
} from '@zonofi/seller-rtk-store';

interface SellerHomeProps {
  dateRange: DateRangeInString;
  isRefetch: boolean;
}

export const SellerHome: React.FC<SellerHomeProps> = ({
  dateRange,
  isRefetch,
}) => {
  const {
    revenueReportData,
    zoAiReportData,
    receivedOrdersData,
    dailyPaymentsData,
    dailyInvoicesData,
    salesLeaderBoardData,
    customerByTopOrderValue,
    customerByBottomOrderValue,
    isLoading,
  } = useSellerHomeData(dateRange, isRefetch);

  return (
    <React.Fragment>
      <RevenueMetricsCard
        revenueMetricsData={revenueReportData as RevenueReportResponse}
        isLoading={isLoading}
      />
      <ZoAiInsightsCard
        zoAiInsightsData={zoAiReportData as ZoAiReportResponse}
        isLoading={isLoading}
      />

      {/* No api calls */}
      <QuickLinksGroup
        containerStyle={globalStyles.mT0}
        isDistributorFlow={false}
      />

      <AllCustomersChartCard
        receivedOrdersReport={receivedOrdersData}
        dailyPaymentsReport={dailyPaymentsData as DailyPaymentsReportResponse}
        dailyInvoicesReport={dailyInvoicesData as DailyInvoicesReportResponse}
        isLoading={isLoading}
        dateRange={dateRange}
      />
      <SalesLeaderBoard
        salesLeaderBoard={salesLeaderBoardData as SalesLeaderBoardRes}
        dateRange={dateRange}
        isLoading={isLoading}
      />
      <CustomersByOrderValueCard
        key="top"
        chartType={'top'}
        dateRange={dateRange}
        sellerCustomerByOrderValue={
          customerByTopOrderValue as CustomersByOrderValueResponse
        }
        isLoading={isLoading}
      />
      <CustomersByOrderValueCard
        key="bottom"
        chartType={'bottom'}
        dateRange={dateRange}
        sellerCustomerByOrderValue={
          customerByBottomOrderValue as CustomersByOrderValueResponse
        }
        isLoading={isLoading}
      />
    </React.Fragment>
  );
};
