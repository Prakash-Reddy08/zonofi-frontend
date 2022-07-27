import { Button } from '@zonofi/field-collection-design-system';
import {
  ErrorVariants,
  FIELD_COLLECTION_ROUTES,
  Strings,
} from '@zonofi/helpers';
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
export interface RecordCheckInButtonProps {
  navigation: any;
}

export const RecordCheckInButton: React.FC<RecordCheckInButtonProps> = ({
  navigation,
}) => {
  const customerInfo = getSelectedCustomerInfo(store.getState());

  const teamMember = getTeamMember(store.getState());
  const [post, response] = useRecordVisitMutation();

  React.useEffect(() => {
    if (response.isSuccess) {
      navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
        screen: FIELD_COLLECTION_ROUTES.CHECKIN_SUCCESS_SCREEN,
      });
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

      console.log({
        userId: teamMember?.teamInviteId,
        customerId: customerInfo?.inviteId,
        lat: latitude.toString(),
        lng: longitude.toString(),
        visitedDateTime: moment().format('YYYY-MM-DD HH:mm:ss'),
      }, 'REquestttttttttt')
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
    <Button
      text={Strings.RECORD_CHECKIN}
      variant="gradient"
      onPress={getLatLng}
    />
  );
};
