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

export const ReportsLayout = () => {
  const defaultInitialDates = {
    startDate: new Date(moment().subtract(30, 'days').format()),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };
  const [selectedCfaList, setSelectedCfaList] = useState<string[]>([]);
  const [dateSelectionRange, setDateSelectionRange] =
    useState(defaultInitialDates);
  const [timeFrame, setTimeFrame] = useState<string>('Select Time');

  const [cfaRequest] = useLazyGetAllLocationsQuery();
  const workSpaceId = useAppSelector(getWorkspaceId);
  const currentUser = useAppSelector(useGetLoggedInUserType);


  useEffect(() => {
    cfaRequest({
      workspaceId: workSpaceId,
      eitherOr: false,
    });
  }, []);

  const reportsData = {
    selectedCfaList: selectedCfaList,
    setSelectedCfaList: setSelectedCfaList,
    dateSelectionRange: dateSelectionRange,
    setDateSelectionRange: setDateSelectionRange,
    timeFrame: timeFrame,
    setTimeFrame: setTimeFrame,
  };

  return (
    <div className="report">
      {currentUser !== 'distributor' && (
        <>
          <Header reportsData={reportsData}/>
          <OrderCardSection />
          <TableSection reportsData={reportsData}/>
        </>
      )}
    </div>
  );
};
