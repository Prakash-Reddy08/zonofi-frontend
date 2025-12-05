import React, { forwardRef, Ref, useImperativeHandle, useState } from 'react';
import { TripModalGroupRef } from '../types';
import { ClockInModal } from './clock-in/clock-in-modal';

export const TripModalGroup = forwardRef(
  (props, ref: Ref<TripModalGroupRef>) => {
    const [clockInModalOpen, setClockInModalOpen] = useState(false);

    useImperativeHandle(ref, () => ({
      openClockInModal: () => setClockInModalOpen(true),
    }));

    return (
      <React.Fragment>
        <ClockInModal
          open={clockInModalOpen}
          onClose={() => setClockInModalOpen(false)}
        />
      </React.Fragment>
    );
  }
);
