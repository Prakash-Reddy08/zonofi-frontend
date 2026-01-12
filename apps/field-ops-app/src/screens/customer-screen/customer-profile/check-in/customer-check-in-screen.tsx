import React, { useState } from 'react';
import {
  addTaskToQueue,
  CheckInInfoView,
  FIELD_OPS_ROUTES,
  MapComponent,
  NetworkStatus,
  useCurrentLocation,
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
  OfflineTaskType,
  OfflineCurrentCustomerMetadata,
} from '@zonofi/zono-money-store';
import { useNavigate, useParams } from 'react-router-dom';

export const CustomerCheckInScreen: React.FC = () => {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const customerInfo = useAppSelector(getCustomerInfo);
  const { currentLocation, isLoaded } = useCurrentLocation(true);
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
    setTimeout(() => {
      navigate(
        `${FIELD_OPS_ROUTES.CUSTOMER_PROFILE?.replace(':customerId', data?.customerId)}`
      );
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
    if (!customerId || !currentLocation) return;
    setIsLoading(true);
    const location = {
      lat: currentLocation?.lat,
      lng: currentLocation?.lng,
      address: currentLocation?.formatted_address,
    };
    await addTaskToQueue({
      type: OfflineTaskType.CHECK_IN,
      entityKey: `${OfflineTaskType.CHECK_IN.toLowerCase()}:${customerId}-${Date.now().toString()}`,
      payload: location,
      customer:
        (customerInfo as OfflineCurrentCustomerMetadata | undefined) ??
        currentCustomer,
      onSuccess: (data: TripVisitResponse) =>
        onCheckInSuccess({
          checkInId: data?.id ?? '',
          customerId: data?.customerId ?? currentCustomer?.customerId,
          checkInTime: data?.checkInTime ?? Date.toString(),
          checkInLocation: data?.checkInLocation ?? location,
        }),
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

      <CheckInInfoView
        onCheckInPress={onCheckIn}
        isLoading={isLoading}
        disabled={!customerId || !currentLocation}
      />
    </ScreenWrapper>
  );
};
