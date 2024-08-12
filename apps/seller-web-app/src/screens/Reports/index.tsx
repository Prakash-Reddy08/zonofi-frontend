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
  useGetLoggedInUserType,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

const todayDate = new Date(moment().format('YYYY-MM-DD'));

const initialState = {
  date: { startDate: todayDate, endDate: todayDate },
  timeFrame: 'Select Time',
  selectedCfaList: [],
};

export const ReportsLayout = () => {
  const [reportsData, setReportData] = useState<ReportsState>(initialState);
  const [cfaRequest] = useLazyGetAllLocationsQuery();
  const workSpaceId = useAppSelector(getWorkspaceId);
  const currentUser = useAppSelector(useGetLoggedInUserType);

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
      eitherOr: false,
    });
  }, []);
  return (
    <div className="report">
      {currentUser !== 'distributor' && (
        <>
          <Header reportsData={reportsData} onChange={onChange} />
          <OrderCardSection />
          <TableSection reportsData={reportsData} onChange={onChange} />
        </>
      )}
    </div>
  );
};
