import { BottomSheetView } from '@gorhom/bottom-sheet';
import React from 'react';
import { globalStyles } from '../styles';
import { Platform, Text, TouchableOpacity, View } from 'react-native';
import PagerView from 'react-native-pager-view';
import { SVGS } from '../assets';
import { Strings } from '../constants';
import { GradientButton } from '../common';
import {
  getSelectedPrincipalAccount,
  getUserData,
  useAppSelector,
  useRecordVisitMutation,
} from '@zonofi/seller-rtk-store';
import { PERMISSIONS, request } from 'react-native-permissions';
import Geolocation from '@react-native-community/geolocation';

import moment from 'moment';
import Icon from 'react-native-easy-icon';

interface CheckInModalViewProps {
  handleContentLayout: ({
    nativeEvent: {
      layout: { height },
    },
  }: {
    nativeEvent: {
      layout: {
        height: number;
      };
    };
  }) => void;
  close?: () => void;
}

export const CheckInModalView: React.FC<CheckInModalViewProps> = ({
  handleContentLayout,
  close,
}) => {
  const [post, response] = useRecordVisitMutation();

  const pagerViewRef = React.useRef<PagerView>();
  React.useEffect(() => {
    if (response.isSuccess) {
      pagerViewRef?.current?.setPage(1);
    } else if (response?.isError) {
    }
  }, [response]);

  const userDetails = useAppSelector(getUserData);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const getLatLngAndRecordCheckIn = async () => {
    const granted =
      Platform.OS === 'android'
        ? await request(PERMISSIONS['ANDROID'].ACCESS_FINE_LOCATION)
        : await request(PERMISSIONS['IOS'].LOCATION_WHEN_IN_USE);
    if (granted === 'granted') {
      Geolocation.getCurrentPosition(
        (position) => {
          post({
            userId: selectedPrincipalAccount.inviteId,
            customerId: userDetails.id,
            lat: position.coords.latitude.toString(),
            lng: position.coords.longitude.toString(),
            visitedDateTime: moment().format('YYYY-MM-DD HH:mm:ss'),
          });
        },
        (error) => {},
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
          //   showLocationDialog: true,
        }
      );
    } else {
    }
  };
  return (
    <BottomSheetView
      style={[globalStyles.flex1]}
      onLayout={handleContentLayout}
    >
      <PagerView
        ref={pagerViewRef}
        initialPage={0}
        style={[{ width: '100%', height: 500 }]}
      >
        <View
          key={1}
          style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}
        >
          <SVGS.MapPin />
          <Text
            style={[
              globalStyles.poppinBold20,
              globalStyles.mB8,
              globalStyles.mT30,
            ]}
          >
            {Strings.CHECKIN}
          </Text>
          <Text style={[globalStyles.poppinRegular14, globalStyles.flexWrap]}>
            {Strings.YOU_SURE_CHECK_IN_X.replace(
              'X',
              selectedPrincipalAccount.spaceName
            )}
          </Text>

          <GradientButton
            onPress={getLatLngAndRecordCheckIn}
            containerStyle={[
              globalStyles.alignItemsCenter,
              globalStyles.borderRd6,
              globalStyles.pV16,
              globalStyles.mH16,
              globalStyles.mT30,
            ]}
            gradientColor={['#183FCD', '#1439BB', '#1231A6']}
            text="Yes, Check In"
            isLoading={response?.isLoading}
          />

          <TouchableOpacity onPress={close} style={[globalStyles.mV25]}>
            <Text style={[globalStyles.poppinBold16, { color: '#004DBF' }]}>
              {Strings.CANCEL}
            </Text>
          </TouchableOpacity>
        </View>
        <View
          style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}
        >
          <SVGS.SuccessCheckIn />
          <Text style={[globalStyles.poppinRegular14, globalStyles.flexWrap]}>
            {formatDateTime(response?.data?.visitedDateTime)}
          </Text>

          <View style={[globalStyles.flexColAlCenterJcCenter]}>
            <Text style={[globalStyles.poppinRegular14, globalStyles.flexWrap]}>
              You have completed the check in at
            </Text>

            <View style={[globalStyles.flexColAlCenterJcCenter]}>
              <View style={[globalStyles.flexRowAlCenter]}>
                <SVGS.ShopLocation />
                <Text style={[globalStyles.poppinMedium14]}>
                  {selectedPrincipalAccount?.spaceName}
                </Text>
              </View>
              <View style={[globalStyles.flexRowAlCenter]}>
                <Icon name="map-pin" type="feather" />
                <Text style={[globalStyles.poppinRegular14]}>
                  {'Nagole Hyderabad'}
                </Text>
              </View>
              <View style={[globalStyles.flexRowAlCenter]}>
                <Icon name="phone" type="feather" />
                <Text style={[globalStyles.poppinRegular14]}>
                  {selectedPrincipalAccount?.referenceNumber}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </PagerView>
    </BottomSheetView>
  );
};

function formatDateTime(visitedDateTime) {
  if (!moment.utc(visitedDateTime).isValid()) {
    return 'Invalid date and time'; // Or handle differently
  }

  const utcDateTime = moment.utc(visitedDateTime);
  const localDateTime = utcDateTime.local(); // Convert to user's locale if needed

  return `${localDateTime.format('MMMM Do YYYY')} at ${localDateTime.format(
    'h:mm A'
  )}`;
}
