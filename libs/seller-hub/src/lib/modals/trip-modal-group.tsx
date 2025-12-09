import React, { forwardRef, Ref, useImperativeHandle, useState } from 'react';
import { TripInfoTaskType, TripModalGroupRef } from '../types';
import { ClockInModal } from './clock-in/clock-in-modal';
import { TripInfoModal } from './trip-info/trip-info-modal';

export const TripModalGroup = forwardRef(
  (props, ref: Ref<TripModalGroupRef>) => {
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

    return (
      <React.Fragment>
        <ClockInModal
          open={clockInModalOpen}
          onClose={() => setClockInModalOpen(false)}
        />
        <TripInfoModal
          open={tripInfoModalOpen}
          onClose={() => setTripInfoModalOpen(false)}
          onPress={() => {
            setTripInfoModalOpen(false);
            setClockInModalOpen(true);
          }}
          type={tripInfoType as TripInfoTaskType}
        />
      </React.Fragment>
    );
  }
);
