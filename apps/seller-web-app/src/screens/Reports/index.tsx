import React, { useContext, useEffect, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import Header from './sections/header';
import './reports.scss';
import OrderCardSection from './sections/order-card-section';
import TableSection from './sections/table-section';
import {
  getWorkspaceId,
  ReportsState,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';

const initialState = {
  startDate: '',
  endDate: '',
  timeFrame: 'Select Time',
  selectedCfaList: [],
};

export const ReportsLayout = () => {
  const [reportsData, setReportData] = useState<ReportsState>(initialState);

  const [cfaRequest, cfaResponse] = useLazyGetAllLocationsQuery();
  const { theme } = useContext(ThemeContext);
  const workSpaceId = useAppSelector(getWorkspaceId);

  const onChange = (key: string, value: any) => {
    setReportData((prevState) => {
      return {
        ...prevState,
        [key]: value,
      };
    });
  };

  useEffect(() => {
    cfaRequest({
      workspaceId: workSpaceId,
    });
  }, []);
  return (
    <div className="report">
      <Header
        reportsData={reportsData}
        onChange={onChange}
        cfaResponse={cfaResponse.isSuccess ? cfaResponse.data.cfas : []}
      />
      <OrderCardSection />
      <TableSection reportsData={reportsData} />
    </div>
  );
};
