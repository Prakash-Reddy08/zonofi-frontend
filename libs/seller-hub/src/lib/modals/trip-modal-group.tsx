import React, {
  createRef,
  forwardRef,
  Ref,
  useCallback,
  useImperativeHandle,
  useMemo,
  useState,
} from 'react';
import { TripInfoTaskType, TripModalGroupRef } from '../types';
import { ClockInModal } from './clock-in/clock-in-modal';
import { TripInfoModal } from './trip-info/trip-info-modal';
import {
  dispatch,
  getCheckInInfo,
  resetOrderCart,
  updateCheckInInfo,
  updateCustomerInfo,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useLocation, useNavigate } from 'react-router-dom';
import { FIELD_OPS_ROUTES } from '../constants';
import { offlineQueue } from '../queue/offline';

export const tripModalGroupRef = createRef<TripModalGroupRef>();

export const TripModalGroup = forwardRef(
  (props, ref: Ref<TripModalGroupRef>) => {
    const navigate = useNavigate();
    const location = useLocation();
    const checkInInfo = useAppSelector(getCheckInInfo);
    const [clockInModalOpen, setClockInModalOpen] = useState(false);
    const [tripInfoModalOpen, setTripInfoModalOpen] = useState(false);
    const [tripInfoType, setTripInfoType] = useState<TripInfoTaskType>();

    const customerId = useMemo(() => {
      if (
        checkInInfo &&
        tripInfoType &&
        [
          TripInfoTaskType.ALREADY_CHECKED_IN,
          TripInfoTaskType.NOT_CHECKED_OUT,
        ].includes(tripInfoType)
      ) {
        return checkInInfo.customerId;
      }
      if (tripInfoType === TripInfoTaskType.NOT_CHECKED_IN) {
        const cIdFrompath = location.pathname.split('/').slice(-1);
        return cIdFrompath[0];
      }
      return '';
    }, [checkInInfo, tripInfoType]);

    useImperativeHandle(ref, () => ({
      openClockInModal: () => setClockInModalOpen(true),
      openTripInfoModal: (type) => {
        setTripInfoType(type);
        setTripInfoModalOpen(true);
      },
    }));

    const onPrimaryTripButtonPress = useCallback(() => {
      const isCustomerPage =
        location.pathname === FIELD_OPS_ROUTES.CUSTOMER_LIST;
      setTripInfoModalOpen(false);

      if (tripInfoType === TripInfoTaskType.NOT_CLOCKED_IN) {
        setClockInModalOpen(true);
      } else if (
        tripInfoType &&
        [
          TripInfoTaskType.ALREADY_CHECKED_IN,
          TripInfoTaskType.NOT_CHECKED_OUT,
        ].includes(tripInfoType)
      ) {
        navigate(
          `${FIELD_OPS_ROUTES.CUSTOMER_PROFILE?.replace(':customerId', customerId)}`,
          { replace: !isCustomerPage }
        );
      } else if (tripInfoType === TripInfoTaskType.NOT_CHECKED_IN) {
        navigate(
          `${FIELD_OPS_ROUTES.CUSTOMER_CHECK_IN?.replace(':customerId', customerId)}`,
          { replace: !isCustomerPage }
        );
      } else if (tripInfoType === TripInfoTaskType.NOT_SYNCED) {
        navigate(FIELD_OPS_ROUTES.SYNC);
      }
    }, [customerId, tripInfoType]);

    const onSecondaryTripButtonPress = async () => {
      setTripInfoModalOpen(false);
      if (tripInfoType === TripInfoTaskType.NOT_SYNCED) {
        await offlineQueue.clearQueue();
        dispatch(updateCheckInInfo(undefined));
        dispatch(updateCustomerInfo(undefined));
        dispatch(resetOrderCart());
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
          onPrimaryPress={onPrimaryTripButtonPress}
          type={tripInfoType as TripInfoTaskType}
          onSecondaryPress={onSecondaryTripButtonPress}
        />
      </React.Fragment>
    );
  }
);
