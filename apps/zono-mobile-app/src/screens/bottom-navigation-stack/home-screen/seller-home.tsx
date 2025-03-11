import React, { memo } from 'react';
import {
  AllCustomersChartCard,
  CustomersByOrderValueCard,
  DateRangeInString,
  globalStyles,
  HomeScreenLoader,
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

const SellerHome: React.FC<SellerHomeProps> = memo(
  ({ dateRange, isRefetch }) => {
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

    return isLoading ? (
      <HomeScreenLoader />
    ) : (
      <React.Fragment>
        <RevenueMetricsCard
          revenueMetricsData={revenueReportData as RevenueReportResponse}
        />
        <ZoAiInsightsCard
          zoAiInsightsData={zoAiReportData as ZoAiReportResponse}
        />

        <QuickLinksGroup
          containerStyle={globalStyles.mT0}
          isDistributorFlow={false}
        />

        <AllCustomersChartCard
          receivedOrdersReport={receivedOrdersData}
          dailyPaymentsReport={dailyPaymentsData as DailyPaymentsReportResponse}
          dailyInvoicesReport={dailyInvoicesData as DailyInvoicesReportResponse}
          dateRange={dateRange}
        />
        <SalesLeaderBoard
          salesLeaderBoard={salesLeaderBoardData as SalesLeaderBoardRes}
          dateRange={dateRange}
        />
        <CustomersByOrderValueCard
          key="top"
          chartType={'top'}
          dateRange={dateRange}
          sellerCustomerByOrderValue={
            customerByTopOrderValue as CustomersByOrderValueResponse
          }
        />
        <CustomersByOrderValueCard
          key="bottom"
          chartType={'bottom'}
          dateRange={dateRange}
          sellerCustomerByOrderValue={
            customerByBottomOrderValue as CustomersByOrderValueResponse
          }
        />
      </React.Fragment>
    );
  }
);

export default SellerHome;
