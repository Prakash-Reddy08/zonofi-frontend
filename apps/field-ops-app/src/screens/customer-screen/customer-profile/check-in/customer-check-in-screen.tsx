import React, { useEffect } from 'react';
import {
  CheckInInfoView,
  NetworkStatus,
  SVGS,
  useCurrentLocation,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import './customer-check-in-screen.scss';
import {
  addOfflineEvents,
  dispatch,
  ErrorVariants,
  getBeatPlanScheduleIds,
  getClockInInfo,
  getCustomerInfo,
  getFieldAutomationConfig,
  getUserData,
  getWorkspaceId,
  showToast,
  updateCheckInInfo,
  useAppSelector,
  useTripCheckinMutation,
} from '@zonofi/zono-money-store';
import { GoogleMap, MarkerF, CircleF } from '@react-google-maps/api';
import { useNavigate, useParams } from 'react-router-dom';

export const CustomerCheckInScreen: React.FC = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const customerInfo = useAppSelector(getCustomerInfo);
  const clockInInfo = useAppSelector(getClockInInfo);
  const { currentLocation, isLoaded, isOnline } = useCurrentLocation(true);
  const fieldAutomationConfig = useAppSelector(getFieldAutomationConfig);
  const beatPlanScheduleIds = useAppSelector(getBeatPlanScheduleIds);
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const [checkinApi, checkinApiResponse] = useTripCheckinMutation();

  const radius = fieldAutomationConfig?.geoFencingRadius || 100;
  const center = currentLocation
    ? {
        lat: Number(currentLocation.lat),
        lng: Number(currentLocation.lng),
      }
    : undefined;

  const onCheckInPress = () => {
    checkinApi({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        teamMemberId: userData.inviteId || '',
        customer_Id: customerId || '',
        checkInLocation: {
          lat: currentLocation?.lat.toString(),
          lng: currentLocation?.lng.toString(),
          address: currentLocation.address,
        },
        tripId: clockInInfo?.tripId || '',
        beatPlanScheduleCustomerId:
          beatPlanScheduleIds?.beatPlanScheduleCustomerId,
        beatPlanScheduleRouteId: beatPlanScheduleIds?.beatPlanScheduleRouteId,
      },
    });
  };

  useEffect(() => {
    if (checkinApiResponse.isSuccess && checkinApiResponse.data?.id) {
      const data = checkinApiResponse.data;
      dispatch(
        updateCheckInInfo({
          checkInId: data?.id,
          customerId: data?.customerId,
          checkInTime: data?.checkInTime,
          checkInLocation: data?.checkInLocation,
        })
      );
      navigate(-1);

      setTimeout(() => {
        dispatch(
          showToast({
            message: 'Check-In Successful',
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      }, 100);
    } else if (checkinApiResponse.isError) {
      const err = checkinApiResponse?.error as unknown;

      const errorMessage =
        (typeof err === 'object' &&
          err !== null &&
          'data' in err &&
          typeof (err as any).data?.message?.message === 'string' &&
          (err as any).data.message.message) ||
        'Check-In Failed';
      dispatch(
        showToast({
          canDisplay: true,
          message: errorMessage || 'Check-In Failed',
          responseStatus: 'error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [checkinApiResponse]);

  const offlineCheckInPress = () => {
    dispatch(
      addOfflineEvents({
        type: 'checkin',
        customer_Id: customerId,
        checkInLocation: currentLocation,
        timestamp: Date.now(),
      })
    );
    navigate(-1);
  };

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Check-In',
        subtitle: customerInfo?.customerName || '-',
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
        ],
      }}
    >
      <div className="check-in__container">
        <div className="check-in__map-view">
          {isLoaded && center && (
            <GoogleMap
              mapContainerStyle={{ width: '100%', height: '100%' }}
              zoom={18}
              center={center}
              options={{
                streetViewControl: false,
                mapTypeControl: false,
                fullscreenControl: false,
                zoomControl: false,
              }}
            >
              <MarkerF
                position={center}
                icon={{
                  url: SVGS.GpsLocation,
                  scaledSize: new window.google.maps.Size(40, 40),
                }}
              />

              <CircleF
                center={center}
                radius={radius}
                options={{
                  fillColor: '#2ABB7F80',
                  strokeColor: '#2ABB7F',
                  strokeWeight: 2,
                }}
              />
            </GoogleMap>
          )}
        </div>
      </div>

      <CheckInInfoView
        onCheckInPress={isOnline ? onCheckInPress : offlineCheckInPress}
        isLoading={checkinApiResponse?.isLoading}
      />
    </ScreenWrapper>
  );
};
