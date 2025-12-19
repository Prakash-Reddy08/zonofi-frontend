import React, { useState } from 'react';
import {
  CheckInInfoView,
  MapComponent,
  NetworkStatus,
  triggerTask,
  useCurrentLocation,
  OfflineTaskType,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import './customer-check-in-screen.scss';
import {
  CheckInInfo,
  dispatch,
  ErrorVariants,
  getCurrentCustomer,
  getCustomerInfo,
  getFieldAutomationConfig,
  showToast,
  TripVisitResponse,
  updateCheckInInfo,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useNavigate, useParams } from 'react-router-dom';

export const CustomerCheckInScreen: React.FC = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const customerInfo = useAppSelector(getCustomerInfo);
  const { currentLocation, isLoaded, isOnline } = useCurrentLocation(true);
  const fieldAutomationConfig = useAppSelector(getFieldAutomationConfig);
  const currentCustomer = useAppSelector(getCurrentCustomer);
  const [isLoading, setIsLoading] = useState(false);

  const radius = fieldAutomationConfig?.geoFencingRadius || 100;
  const center = currentLocation
    ? {
        lat: Number(currentLocation.lat),
        lng: Number(currentLocation.lng),
      }
    : undefined;

  const onCheckInSuccess = (data: CheckInInfo) => {
    dispatch(updateCheckInInfo(data));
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
  };

  const onCheckIn = async () => {
    setIsLoading(true);
    if (!customerId || !currentLocation) return;
    const location = {
      lat: currentLocation?.lat,
      lng: currentLocation?.lng,
      address: currentLocation?.formatted_address,
    };
    await triggerTask(isOnline, {
      type: OfflineTaskType.CHECK_IN,
      payload: { location },
      customer: currentCustomer,
      onSuccess: (data: TripVisitResponse) =>
        onCheckInSuccess({
          checkInId: data?.id ?? '',
          customerId: data?.customerId ?? currentCustomer?.customerId,
          checkInTime: data?.checkInTime ?? Date.toString(),
          checkInLocation: data?.checkInLocation ?? location,
        }),
      onError: (err) => {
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
      },
    });
    setIsLoading(false);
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
        <MapComponent
          isAvailable={isLoaded && !!center?.lat && !!center?.lng}
          center={center}
          radius={radius}
        />
      </div>

      <CheckInInfoView onCheckInPress={onCheckIn} isLoading={isLoading} />
    </ScreenWrapper>
  );
};
