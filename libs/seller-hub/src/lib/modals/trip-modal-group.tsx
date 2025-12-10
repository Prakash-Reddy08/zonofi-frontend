import React, { forwardRef, Ref, useImperativeHandle, useState } from 'react';
import { TripInfoTaskType, TripModalGroupRef } from '../types';
import { ClockInModal } from './clock-in/clock-in-modal';
import { TripInfoModal } from './trip-info/trip-info-modal';
import { getCheckInInfo, useAppSelector } from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';
import { FIELD_OPS_ROUTES } from '../constants';

export const TripModalGroup = forwardRef(
  (props, ref: Ref<TripModalGroupRef>) => {
    const navigate = useNavigate();
    const checkInInfo = useAppSelector(getCheckInInfo);
    const [clockInModalOpen, setClockInModalOpen] = useState(false);
    const [tripInfoModalOpen, setTripInfoModalOpen] = useState(false);
    const [tripInfoType, setTripInfoType] = useState<TripInfoTaskType>();

    useImperativeHandle(ref, () => ({
      openClockInModal: () => setClockInModalOpen(true),
      openTripInfoModal: (type) => {
        setTripInfoType(type);
        setTripInfoModalOpen(true);
      },
    }));

    const onTripInfoModalPress = () => {
      if (tripInfoType === TripInfoTaskType.NOT_CLOCKED_IN) {
        setTripInfoModalOpen(false);
        setClockInModalOpen(true);
      } else if (
        tripInfoType === TripInfoTaskType.ALREADY_CHECKED_IN ||
        tripInfoType === TripInfoTaskType.NOT_CHECKED_OUT
      ) {
        setTripInfoModalOpen(false);
        navigate(
          `${FIELD_OPS_ROUTES.CUSTOMER_PROFILE?.replace(':customerId', checkInInfo?.customerId as string)}`
        );
      }
    };

    return (
      <React.Fragment>
        <ClockInModal
          open={clockInModalOpen}
          onClose={() => setClockInModalOpen(false)}
        />
        <TripInfoModal
          open={tripInfoModalOpen}
          onClose={() => setTripInfoModalOpen(false)}
          onPress={onTripInfoModalPress}
          type={tripInfoType as TripInfoTaskType}
        />
      </React.Fragment>
    );
  }
);
