import {
  ClockInRecord,
  dispatch,
  EpochScreenType,
  getEpochRangeWithScreen,
  getWorkspace,
  updateEpochTimeWithScreen,
  useAppSelector,
  useCustomerLocationUpdateMutation,
  useLazyClockInHistoryQuery,
  useDownloadSalesmenReportMutation,
  useLazyGetWebVisitsQuery,
  VisitResponse,
  DocumentMimeTypes,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SHARED_SVGS } from '@zonofi/shared';
import { VisitLocationStatus } from '@zonofi/common';
import { UseActivityTabState } from './modal';
import { isEmpty } from 'lodash';
import { useGoogleAddress } from './useGoogleAddress';

export const useActivityTab = (): UseActivityTabState => {
  const [params] = useSearchParams();
  const { getLocation } = useGoogleAddress();
  const [popup, setPopup] = useState(false);
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [modifyLocation, setModifyLocation] = useState('');
  const [location, setLocation] = useState<string | null>(null);
  const [downloadSalesmenDetails, downloadSalesmenDetailsResponse] =
    useDownloadSalesmenReportMutation();
  const [updateCustomerLatLng, setUpdateCustomerLatLng] = useState<{
    lat: number;
    lng: number;
  }>({
    lat: null,
    lng: null,
  });
  const [updateCustomer, setUpdateCustomer] = useState('');
  const [userClockInData, setUserColckinData] = useState<ClockInRecord[]>([]);
  const [updatedLatLng, setUpdatedLatLng] = useState<{
    id: string;
    name: string;
    latLng: { lat: number; lng: number };
  }>({
    name: '',
    id: '',
    latLng: { lat: null, lng: null },
  });
  const [userVisitActivity, setUserVisitActivity] = useState<{
    [date: string]: VisitResponse[];
  }>({});
  const [latLngData, setLatLngData] = useState<
    {
      id: string;
      pinIcon: string;
      name: string;
      date: string;
      time: string;
      address?: string;
      latAndLng: { lat: number; lng: number };
    }[]
  >([]);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.SALES_TEAM_ACTIVITY)
  );
  const workSpace = useAppSelector(getWorkspace);
  const [getUserColckIn, userColckInRes] = useLazyClockInHistoryQuery();
  const [getUserActivityReq, useActivityRes] = useLazyGetWebVisitsQuery();
  const [updateLatLng] = useCustomerLocationUpdateMutation();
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

  const getUserActivity = () => {
    getUserActivityReq({
      sellerWorkspaceId: workSpace.id,
      isSeller: workSpace.isSeller,
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      teamMemberId: params?.get('id'),
    });
  };

  const updateLoaction = (visitId: string) => {
    if (!isEmpty(updateCustomer)) {
      updateLatLng({
        visitId: visitId,
        sellerWorkspaceId: workSpace.id,
        body: {
          lat: updateCustomerLatLng.lat,
          lng: updateCustomerLatLng.lng,
          physicalAddress: location,
        },
      });
      setModifyLocation('');
      getUserActivity();
    }

    if (
      updatedLatLng.latLng.lat !== null &&
      updatedLatLng.latLng.lng !== null
    ) {
      updateLatLng({
        visitId: visitId,
        sellerWorkspaceId: workSpace.id,
        body: {
          lat: updatedLatLng.latLng.lat,
          lng: updatedLatLng.latLng.lng,
          physicalAddress: updatedLatLng.name,
        },
      });
      setModifyLocation('');
      getUserActivity();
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
      setUserColckinData(userColckInRes?.data?.records);
    }
  }, [userColckInRes]);

  useEffect(() => {
    getUserActivity();
  }, [startDate, endDate]);

  useEffect(() => {
    if (!useActivityRes.isFetching && useActivityRes.isSuccess) {
      const data = useActivityRes?.data
        ?.map((x) => x?.visits)
        .flat()
        ?.reduce((acc, data) => {
          const date = moment(data?.visitedDateTime).format('YYYY-MM-DD');
          if (acc[date]) {
            acc[date].push(data);
          } else {
            acc[date] = [data];
          }

          return acc;
        }, {});
      setUserVisitActivity(data);

      const latlong = useActivityRes?.data
        ?.map((x) => x?.visits)
        .flat()
        ?.map((visit) => ({
          id: visit.id,
          pinIcon: getLocationStatus(visit.locationStatus),
          name: visit.customerDetails.name,
          date: moment(visit.visitedDateTime).format('DD MMM YYYY'),
          time: moment(visit.visitedDateTime).format('h:mm A'),
          latAndLng: { lat: Number(visit.lat), lng: Number(visit.lng) },
        }));
      setLatLngData(latlong);
    }
  }, [useActivityRes]);

  const downloadSalesmenDetailsApi = () => {
    downloadSalesmenDetails({
      teamMemberId: params?.get('id'),
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      sellerWorkspaceId: workSpace.id,
    });
  };

  const downloadXLSX = (data: any, name: string) => {
    const url = window.URL.createObjectURL(new Blob([data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `${name}_from_${moment(startDate).format('DD-MM-YYYY')}_to_${moment(
        endDate
      ).format('DD-MM-YYYY')}.xlsx`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    if (downloadSalesmenDetailsResponse?.isSuccess) {
      downloadXLSX(
        downloadSalesmenDetailsResponse.data,
        `salesmen+_details_report`
      );
    }
  }, [downloadSalesmenDetailsResponse]);

  useEffect(() => {
    const data = useActivityRes?.data
      ?.map((x) => x?.visits)
      .flat()
      ?.filter((visit) => visit.id === updateCustomer)
      .map((item) => ({ lat: Number(item?.lat), lng: Number(item?.lng) }))[0];
    setUpdateCustomerLatLng(data);
    const fetchLocation = async () => {
      if (data?.lat && data?.lng) {
        const loc = await getLocation(Number(data?.lat), Number(data?.lng));
        setLocation(loc);
      }
    };

    fetchLocation();
  }, [updateCustomer]);
  const VisitsRes = useActivityRes?.data;
  return {
    latLngData,
    modifyLocation,
    popup,
    startDate,
    endDate,
    userClockInData,
    isCustomerDetailsDrawerOpen,
    selectedId,
    updateCustomer,
    updatedLatLng,
    setUpdatedLatLng,
    setUpdateCustomer,
    setSelectedId,
    setIsCustomerDetailsDrawerOpen,
    getVisitData,
    VisitsRes,
    setModifyLocation,
    setPopup,
    incrementDate,
    decrementDate,
    setDateSelectionRange,
    updateLoaction,
    downloadSalesmenDetailsApi,
  };
};
