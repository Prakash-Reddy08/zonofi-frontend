import { Button } from '@zonofi/field-collection-design-system';
import {
  ErrorVariants,
  FIELD_COLLECTION_ROUTES,
  Strings,
} from '@zonofi/zono-money-helpers';
import Geolocation from 'react-native-geolocation-service';
import React from 'react';

import { PermissionsAndroid } from 'react-native';
import {
  getSelectedCustomerInfo,
  getTeamMember,
  showToast,
  store,
  useRecordVisitMutation,
} from '@zonofi/zono-money-store';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import _ from 'lodash';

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
  const dispatch = useDispatch();
  React.useEffect(() => {
    if (response.isSuccess) {
      navigation.navigate(FIELD_COLLECTION_ROUTES.PAYMENTSTACK, {
        screen: FIELD_COLLECTION_ROUTES.CHECKIN_SUCCESS_SCREEN,
      });
    } else if (
      response?.isError
    ) {
      dispatch(
        showToast({
          message: response?.error?.data?.subCode,
          type: ErrorVariants?.WARNING,
          canDisplay: true,
          responseStatus: response?.error?.data?.message,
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
    <Button
      text={Strings.RECORD_CHECKIN}
      variant="plain"
      onPress={getLatLng}
    />
  );
};
