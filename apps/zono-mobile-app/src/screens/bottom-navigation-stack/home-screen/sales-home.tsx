import {
  AllCustomersChartCard,
  CustomersByOrderValueCard,
  DateRangeInString,
  SalesLeaderBoard,
  SalesMetricsCard,
} from '@zonofi/zono-app';
import React from 'react';

interface SalesHomeProps {
  dateRange: DateRangeInString;
  isRefetch: boolean;
  openClockInModal: () => void;
}

export const SalesHome: React.FC<SalesHomeProps> = (props) => {
  return (
    <React.Fragment>
      <SalesMetricsCard {...props} showClockinModal={props.openClockInModal} />
      <SalesLeaderBoard {...props} />
      <AllCustomersChartCard {...props} />
      <CustomersByOrderValueCard {...props} key="top" chartType={'top'} />
      <CustomersByOrderValueCard {...props} key="bottom" chartType={'bottom'} />
    </React.Fragment>
  );
};
