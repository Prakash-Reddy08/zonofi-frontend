import {
  AllCustomersChartCard,
  DateRangeInString,
  globalStyles,
  QuickLinksGroup,
  RevenueMetricsCard,
  ZoAiInsightsCard,
  SalesLeaderBoard,
  CustomersByOrderValueCard,
} from '@zonofi/zono-app';
import React from 'react';

interface SellerHomeProps {
  dateRange: DateRangeInString;
  isRefetch: boolean;
}

export const SellerHome: React.FC<SellerHomeProps> = (props) => {
  return (
    <React.Fragment>
      <RevenueMetricsCard {...props} />
      <ZoAiInsightsCard {...props} />
      <QuickLinksGroup containerStyle={globalStyles.mT0} />
      <AllCustomersChartCard {...props} />
      <SalesLeaderBoard {...props} />
      <CustomersByOrderValueCard {...props} key="top" chartType={'top'} />
      <CustomersByOrderValueCard {...props} key="bottom" chartType={'bottom'} />
    </React.Fragment>
  );
};
