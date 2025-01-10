import { useFocusEffect } from '@react-navigation/native';
import {
  dispatch,
  getIsDistributorFlow,
  updateIsDistributorFlow,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  AllCustomersChartCard,
  CustomersByOrderValueCard,
  DateRangeInString,
  globalStyles,
  QuickLinksGroup,
  RevenueMetricsCard,
  SalesLeaderBoard,
  ZoAiInsightsCard,
} from '@zonofi/zono-app';
import React from 'react';

interface SellerHomeProps {
  dateRange: DateRangeInString;
  isRefetch: boolean;
}

export const SellerHome: React.FC<SellerHomeProps> = (props) => {
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);

  useFocusEffect(
    React.useCallback(() => {
      if (isDistributorFlow) dispatch(updateIsDistributorFlow(false));
    }, [isDistributorFlow])
  );

  return (
    <React.Fragment>
      <RevenueMetricsCard {...props} />
      <ZoAiInsightsCard {...props} />
      <QuickLinksGroup
        containerStyle={globalStyles.mT0}
        isDistributorFlow={false}
      />
      <AllCustomersChartCard {...props} />
      <SalesLeaderBoard {...props} />
      <CustomersByOrderValueCard {...props} key="top" chartType={'top'} />
      <CustomersByOrderValueCard {...props} key="bottom" chartType={'bottom'} />
    </React.Fragment>
  );
};
