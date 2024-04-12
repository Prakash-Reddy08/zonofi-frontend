import { BottomSheetView } from '@gorhom/bottom-sheet';
import React from 'react';
import { colors, globalStyles } from '../styles';
import { Alert, Platform, Text, TouchableOpacity, View } from 'react-native';
import PagerView from 'react-native-pager-view';
import { SVGS } from '../assets';
import { ACTUAL_HEIGHT, Strings } from '../constants';
import { GradientButton } from '../common';
import {
  SelectedPrincipal,
  getSelectedPrincipalAccount,
  getUserData,
  useAppSelector,
  useRecordVisitMutation,
} from '@zonofi/seller-rtk-store';
import {
  check,
  openSettings,
  PERMISSIONS,
  request,
  RESULTS,
} from 'react-native-permissions';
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
  address: string;
}

export const CheckInModalView: React.FC<CheckInModalViewProps> = ({
  handleContentLayout,
  close,
  address,
}) => {
  const [post, response] = useRecordVisitMutation();

  const pagerViewRef = React.useRef<PagerView>();
  React.useEffect(() => {
    if (response.isSuccess) {
      pagerViewRef?.current?.setPage(1);
    } else if (response?.isError) {
      pagerViewRef?.current?.setPage(2);
    }
  }, [response]);

  const userDetails = useAppSelector(getUserData);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

  const showAlert = () => {
    Alert.alert(
      Strings.X_PERMISSION.replace('X', 'Location'),
      Strings.LOCATION_OPEN_SETTINGS,
      [
        {
          text: Strings.OPEN_SETTINGS,
          style: 'cancel',
          onPress: () => {
            openSettings().catch(() => {});
          },
        },

        {
          text: Strings.OK,
          onPress: () => {
            close?.();
          },
        },
      ],
      { cancelable: false }
    );
  };

  const requestLocationPermission = () => {
    request(
      Platform.OS === 'android'
        ? PERMISSIONS['ANDROID'].ACCESS_FINE_LOCATION
        : PERMISSIONS['IOS'].LOCATION_WHEN_IN_USE
    ).then((result) => {
      switch (result) {
        case RESULTS.GRANTED:
          onGrantedLocationPermissionPostCheckin();
          break;
        case RESULTS.LIMITED:
          onGrantedLocationPermissionPostCheckin();
          break;
        case RESULTS.BLOCKED:
          showAlert();
          break;
        default:
          close?.();
          break;
      }
    });
  };
  const getLatLngAndRecordCheckIn = async () => {
    const result = await check(
      Platform.OS === 'android'
        ? PERMISSIONS['ANDROID'].ACCESS_FINE_LOCATION
        : PERMISSIONS['IOS'].LOCATION_WHEN_IN_USE
    );
    switch (result) {
      case RESULTS.UNAVAILABLE:
        Alert.alert('Feature is unavailable');
        close?.();
        break;
      case RESULTS.DENIED:
        requestLocationPermission();
        break;
      case RESULTS.LIMITED:
        onGrantedLocationPermissionPostCheckin();

        break;
      case RESULTS.GRANTED:
        onGrantedLocationPermissionPostCheckin();

        break;
      case RESULTS.BLOCKED:
        showAlert();
        break;
    }
  };

  const onGrantedLocationPermissionPostCheckin = () => {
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
  };

  return (
    <BottomSheetView
      style={[globalStyles.flex1]}
      onLayout={handleContentLayout}
    >
      <PagerView
        ref={pagerViewRef}
        initialPage={0}
        scrollEnabled={false}
        style={[{ width: '100%', height: ACTUAL_HEIGHT * 0.6 }]}
      >
        <RequestCheckInView
          key={1}
          getLatLngAndRecordCheckIn={getLatLngAndRecordCheckIn}
          selectedPrincipalAccount={selectedPrincipalAccount}
          isLoading={response?.isLoading}
          close={close}
        />
        <SuccessfullCheckinView
          key={2}
          selectedPrincipalAccount={selectedPrincipalAccount}
          visitedDateTime={response?.data?.visitedDateTime}
          close={close}
        />
        <ErrorCheckInView
          key={3}
          closeModal={() => {
            close?.();
          }}
        />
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

interface RequestCheckInViewProps {
  getLatLngAndRecordCheckIn: () => Promise<void>;
  selectedPrincipalAccount: SelectedPrincipal;
  isLoading?: boolean;
  close?: () => void;
}

const RequestCheckInView: React.FC<RequestCheckInViewProps> = ({
  getLatLngAndRecordCheckIn,
  selectedPrincipalAccount,
  isLoading,
  close,
}) => {
  return (
    <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
      <View
        style={[globalStyles.flexColAlCenterJcFlexStart, globalStyles.flex1]}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold20,
            globalStyles.mB8,
            globalStyles.mT10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.CHECKIN}
        </Text>
      </View>
      <SVGS.CheckIn />
      <Text
        style={[
          globalStyles.ttHovesRegular16,
          globalStyles.flexWrap,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {Strings.YOU_SURE_CHECK_IN_X.replace('X', '')}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesDemiBold18,
          globalStyles.flexWrap,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {selectedPrincipalAccount.customerName}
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
        gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
        text="Yes, Check-in"
        isLoading={isLoading}
      />

      <TouchableOpacity onPress={close} style={[globalStyles.mV25]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            { color: colors['lightTheme'].lynxBlue },
          ]}
        >
          {Strings.CANCEL}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

interface SuccessfullCheckinViewProps {
  visitedDateTime: string;
  selectedPrincipalAccount: SelectedPrincipal;
  close?: () => void;
}

const SuccessfullCheckinView: React.FC<SuccessfullCheckinViewProps> = ({
  visitedDateTime,
  selectedPrincipalAccount,
  close,
}) => {
  const onHandleClose = () => {
    close?.();
  };

  return (
    <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
      <SVGS.SuccessCheckIn />
      <Text
        style={[
          globalStyles.poppinBold20,
          globalStyles.pT20,
          { color: colors['lightTheme'].cashyGreen },
        ]}
      >
        Checked In
      </Text>
      <Text style={[globalStyles.poppinRegular14, globalStyles.flexWrap]}>
        {formatDateTime(visitedDateTime)}
      </Text>

      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <Text
          style={[
            globalStyles.poppinRegular14,
            globalStyles.flexWrap,
            globalStyles.pT12,
          ]}
        >
          You have completed the check in at
        </Text>

        <View
          style={[globalStyles.flexColAlFlexStartJcCenter, globalStyles.pT14]}
        >
          <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
            <SVGS.ShopLocation />
            <Text style={[globalStyles.poppinMedium14, globalStyles.pL8]}>
              {selectedPrincipalAccount?.customerName}
            </Text>
          </View>
          <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
            <Icon name="map-pin" type="feather" style={[globalStyles.pV10]} />
            <Text
              style={[
                globalStyles.poppinRegular14,
                globalStyles.pV10,
                globalStyles.pL8,
              ]}
            >
              {'Nagole Hyderabad'}
            </Text>
          </View>
          <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
            <Icon name="phone" type="feather" />
            <Text style={[globalStyles.poppinRegular14, globalStyles.pL8]}>
              {selectedPrincipalAccount?.referenceNumber}
            </Text>
          </View>
        </View>
      </View>
      <GradientButton
        onPress={onHandleClose}
        containerStyle={[
          globalStyles.alignItemsCenter,
          globalStyles.borderRd6,
          globalStyles.pV16,
          globalStyles.mH16,
          globalStyles.mT30,
        ]}
        gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
        text="Done"
      />
    </View>
  );
};

interface ErrorCheckInViewProps {
  closeModal: () => void;
}

const ErrorCheckInView: React.FC<ErrorCheckInViewProps> = ({ closeModal }) => {
  return (
    <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
      <Text style={[{ fontSize: 60 }, globalStyles.mB8, globalStyles.mT30]}>
        😔
      </Text>
      <Text
        style={[
          globalStyles.poppinBold20,
          globalStyles.flexWrap,
          globalStyles.pH20,
          globalStyles.textAlignCenter,
        ]}
      >
        Uh Oh, Checkin didn't happen. There seems to be an issue at our end.
      </Text>

      <GradientButton
        onPress={closeModal}
        containerStyle={[
          globalStyles.alignItemsCenter,
          globalStyles.borderRd6,
          globalStyles.pV16,
          globalStyles.mH16,
          globalStyles.mT30,
        ]}
        gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
        text="Please try again"
      />
    </View>
  );
};
