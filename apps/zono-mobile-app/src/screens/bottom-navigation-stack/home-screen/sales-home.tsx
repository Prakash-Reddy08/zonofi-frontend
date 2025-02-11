import {
  ConfigModule,
  getWorkspaceId,
  useAppSelector,
  useLazyGetConfigDetailsQuery,
} from '@zonofi/seller-rtk-store';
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
  const [fetchConfigDetails] = useLazyGetConfigDetailsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  React.useEffect(() => {
    fetchConfigDetails({
      workspaceId,
      module: ConfigModule.FIELD_AUTOMATION,
      rollback: false,
    });
  }, []);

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
