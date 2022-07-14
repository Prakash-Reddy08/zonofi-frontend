import { Button } from '@zonofi/field-collection-design-system';
import { ErrorVariants, Strings } from '@zonofi/helpers';
import Geolocation from 'react-native-geolocation-service';
import React from 'react';

import { PermissionsAndroid } from 'react-native';
import {
  getSelectedCustomerInfo,
  getTeamMember,
  showToast,
  store,
  useRecordVisitMutation,
} from '@zonofi/store';
import { useDispatch } from 'react-redux';
import moment from 'moment';

/* eslint-disable-next-line */
export interface RecordCheckInButtonProps {}

export const RecordCheckInButton: React.FC<RecordCheckInButtonProps> = () => {
  const customerInfo = getSelectedCustomerInfo(store.getState());

  const teamMember = getTeamMember(store.getState());
  const [post, response] = useRecordVisitMutation();
  const dispatch = useDispatch();

  React.useEffect(() => {
    if (response.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SUCCESS,
          responseStatus: Strings.RECORD_CHECKIN_SUCCESS,
          type: ErrorVariants.SUCCESS,
        })
      );
    }
  }, [response]);

  const recordCheckIn = (latitude: number, longitude: number) => {
    if (teamMember && customerInfo) {
      post({
        userId: teamMember?.teamInviteId,
        customerId: customerInfo?.inviteId,
        lat: latitude.toString(),
        lng: longitude.toString(),
        visitedDateTime: moment().format('YYYY-MM-DD HH:mm:ss'),
      });
    }
  };

  const getLatLng = async () => {
    const granted = await PermissionsAndroid.request(
      //@ts-ignore
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
    );
    if (granted === 'granted') {
      Geolocation.getCurrentPosition(
        (position) => {
          recordCheckIn(position.coords.latitude, position.coords.longitude);
        },
        (error) => {},
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
          showLocationDialog: true,
        }
      );
    }
  };

  return (
    <Button text={Strings.RECORD_CHECKIN} variant="plain" onPress={getLatLng} />
  );
};
