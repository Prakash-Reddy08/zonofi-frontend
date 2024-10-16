import {
  ClockInRecord,
  dispatch,
  EpochScreenType,
  getEpochRangeWithScreen,
  getWorkspace,
  updateEpochTimeWithScreen,
  useAppSelector,
  useLazyClockInHistoryQuery,
  useLazyCustomerVisitQuery,
  VisitResponse,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SHARED_SVGS } from '@zonofi/shared';
import { VisitLocationStatus } from '@zonofi/common';
import { UseActivityTabState } from './modal';

export const useActivityTab = (): UseActivityTabState => {
  const [params] = useSearchParams();
  const [popup, setPopup] = useState(false);
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [modifyLocation, setModifyLocation] = useState(false);
  const [updateCustomer, setUpdateCustomer] = useState(false);
  const [userClockInData, setUserColckinData] = useState<ClockInRecord[]>([]);
  const [userVisitActivity, setUserVisitActivity] = useState<{
    [date: string]: VisitResponse[];
  }>({});
  const [latLngData, setLatLngData] = useState<
    {
      id: string;
      pinIcon: string;
      name: string;
      latAndLng: { lat: number; lng: number };
    }[]
  >([]);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.SALES_TEAM_ACTIVITY)
  );
  const workSpace = useAppSelector(getWorkspace);
  const [getUserColckIn, userColckInRes] = useLazyClockInHistoryQuery();
  const [getUserActivity, useActivityRes] = useLazyCustomerVisitQuery();
  const isSameDate =
    startDate.getDate() === endDate.getDate() &&
    startDate.getMonth() === endDate.getMonth() &&
    startDate.getFullYear() === endDate.getFullYear();
  const setDateSelectionRange = (val: { startDate: Date; endDate: Date }) => {
    dispatch(
      updateEpochTimeWithScreen({
        startDate: val?.startDate,
        endDate: val?.endDate,
        screen: EpochScreenType.SALES_TEAM_ACTIVITY,
      })
    );
  };

  const incrementDate = () => {
    dispatch(
      updateEpochTimeWithScreen({
        startDate: moment(startDate).add(1, 'days').toDate(),
        endDate: endDate,
        screen: EpochScreenType.SALES_TEAM_ACTIVITY,
      })
    );
  };

  const decrementDate = () => {
    dispatch(
      updateEpochTimeWithScreen({
        startDate: moment(startDate).subtract(1, 'days').toDate(),
        endDate: endDate,
        screen: EpochScreenType.SALES_TEAM_ACTIVITY,
      })
    );
  };

  const userId = params?.get('id');

  const getVisitData = (userDate: string) => {
    return userVisitActivity[userDate];
  };

  const getLocationStatus = (locationStatus) => {
    switch (locationStatus) {
      case VisitLocationStatus.UNAVAILABLE:
        return SHARED_SVGS.ZotokPinPurple;
      case VisitLocationStatus.INCORRECT:
        return SHARED_SVGS.ZotokPinRed;
      default:
        return SHARED_SVGS.ZotokPinGreen;
    }
  };

  useEffect(() => {
    getUserColckIn({
      sellerWorkspaceId: workSpace.id,
      teamMemberId: userId,
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
    });
  }, [startDate, endDate]);

  useEffect(() => {
    if (userColckInRes.isSuccess) {
      setUserColckinData(userColckInRes?.data.records);
    }
  }, [userColckInRes]);

  useEffect(() => {
    getUserActivity({
      sellerWorkspaceId: workSpace.id,
      isSeller: workSpace.isSeller,
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      teamMemberId: params?.get('id'),
    });
  }, [startDate, endDate]);

  useEffect(() => {
    if (!useActivityRes.isFetching && useActivityRes.isSuccess) {
      const data = useActivityRes?.data?.visits.reduce((acc, data) => {
        const date = moment(data.visitedDateTime).format('YYYY-MM-DD');
        if (acc[date]) {
          acc[date].push(data);
        } else {
          acc[date] = [data];
        }

        return acc;
      }, {});
      setUserVisitActivity(data);

      const latlong = useActivityRes?.data?.visits?.map((visit) => ({
        id: visit.id,
        pinIcon: getLocationStatus(visit.locationStatus),
        name: visit.customerDetails.name,
        latAndLng: { lat: Number(visit.lat), lng: Number(visit.lng) },
      }));
      setLatLngData(latlong);
    }
  }, [useActivityRes]);

  return {
    latLngData,
    modifyLocation,
    isSameDate,
    popup,
    startDate,
    endDate,
    userClockInData,
    isCustomerDetailsDrawerOpen,
    selectedId,
    updateCustomer,
    setUpdateCustomer,
    setSelectedId,
    setIsCustomerDetailsDrawerOpen,
    getVisitData,
    setModifyLocation,
    setPopup,
    incrementDate,
    decrementDate,
    setDateSelectionRange,
  };
};
