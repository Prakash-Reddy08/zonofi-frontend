import { BottomSheetView } from '@gorhom/bottom-sheet';
import React from 'react';
import { colors, globalStyles } from '../styles';
import { Alert, Linking, Platform, TouchableOpacity, View } from 'react-native';
import PagerView from 'react-native-pager-view';
import { SVGS } from '../assets';
import { ACTUAL_HEIGHT, Strings, ZONOAPPROUTES } from '../constants';
import { GradientButton, Text } from '../common';
import {
  CheckinCustomer,
  dispatch,
  getCheckinCustomer,
  getUserData,
  getWorkspaceId,
  updateVisitedCustomers,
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
import { camelCase, startCase } from 'lodash';
import { useNavigation } from '@react-navigation/native';
import { CheckinModalType } from '../types';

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
  type?: CheckinModalType;
}

export const CheckInModalView: React.FC<CheckInModalViewProps> = ({
  handleContentLayout,
  close,
  type = CheckinModalType.HOME_SCREEN,
}) => {
  const navigation = useNavigation();

  const [post, response] = useRecordVisitMutation();

  const pagerViewRef = React.useRef<PagerView>();
  const userDetails = useAppSelector(getUserData);
  const checkinCustomer = useAppSelector(getCheckinCustomer);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isLoading, setIsLoading] = React.useState(false);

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
    setIsLoading(true);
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
          teamMemberId: userDetails.inviteId,
          customerId: checkinCustomer.id,
          lat: position.coords.latitude.toString(),
          lng: position.coords.longitude.toString(),
          visitedDateTime: moment().toISOString(),
          workspaceId,
        });
      },
      (error) => {
        if (error.code === 3) {
          // Timeout error, handle accordingly
          Alert.alert(Strings.LOCATION_REQUEST_TIMOUT_MESSAGE);
        } else {
          // Handle other errors
          // For example, inform the user that there was an issue retrieving the location
          Alert.alert(
            Strings.ERROR,
            Strings.LOCATION_ERROR_MESSAGE,
            [
              {
                text: Strings.OPEN_SETTINGS,
                onPress: () => {
                  openSettings();
                },
              },
              {},
              {
                text: Strings.CANCEL,
                onPress: () => {},
              },
            ],
            { cancelable: false }
          );
        }
        setIsLoading(false); // Update loading state
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        // maximumAge: 10000,
        showLocationDialog: true,
      }
    );
  };

  React.useEffect(() => {
    if (response.isSuccess) {
      pagerViewRef?.current?.setPage(1);
    } else if (response?.isError) {
      // @ts-ignore
      if (response.error?.data?.subCode === Strings.DUPLICATE_CHECKIN) {
        dispatch(
          updateVisitedCustomers({
            userId: userDetails.inviteId,
            customerId: checkinCustomer.id,
            lat: '',
            lng: '',
            visitedDateTime: '',
            id: userDetails.id,
            createdDate: '',
            updatedDate: '',
          })
        );
      }
      pagerViewRef?.current?.setPage(2);
    }
  }, [response]);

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
          checkinCustomer={checkinCustomer}
          isLoading={response?.isLoading || isLoading}
          close={close}
        />
        <SuccessfullCheckinView
          key={2}
          checkinCustomer={checkinCustomer}
          visitedDateTime={response?.data?.visitedDateTime}
          lat={response?.data?.lat || ''}
          lng={response?.data?.lng || ''}
          closeModal={() => {
            close?.();
            type === CheckinModalType.CUTOMER_SCREEN &&
              navigation.navigate(
                ZONOAPPROUTES.SALES_REP_PRINCIPAL_DETAILS_SCREEN
              );
          }}
        />
        <ErrorCheckInView
          key={3}
          error={response.error}
          closeModal={() => {
            close?.();
            type === CheckinModalType.CUTOMER_SCREEN &&
              navigation.navigate(
                ZONOAPPROUTES.SALES_REP_PRINCIPAL_DETAILS_SCREEN
              );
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
  checkinCustomer: CheckinCustomer;
  isLoading?: boolean;
  close?: () => void;
}

const RequestCheckInView: React.FC<RequestCheckInViewProps> = ({
  getLatLngAndRecordCheckIn,
  checkinCustomer,
  isLoading,
  close,
}) => {
  const isAddressPresent =
    !!checkinCustomer?.physicalAddress?.address1 ||
    !!checkinCustomer?.physicalAddress?.address2;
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
        {startCase(camelCase(checkinCustomer?.name || ''))}
      </Text>
      {isAddressPresent && (
        <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
          <Icon
            name="map-pin"
            type="feather"
            style={[globalStyles.pV10]}
            color={colors['lightTheme'].textPrimaryGrey}
          />
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              globalStyles.pL4,
              { color: colors['lightTheme'].textPrimaryGrey },
            ]}
          >
            {startCase(
              camelCase(
                Object.values(checkinCustomer?.physicalAddress || '').join(' ')
              )
            )}
          </Text>
        </View>
      )}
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

      <TouchableOpacity onPress={close} style={[globalStyles.mV20]}>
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
  checkinCustomer: CheckinCustomer;
  closeModal: () => void;
  lat: string;
  lng: string;
}

const SuccessfullCheckinView: React.FC<SuccessfullCheckinViewProps> = ({
  visitedDateTime,
  checkinCustomer,
  closeModal,
  lat,
  lng,
}) => {
  const onPressLocation = () => {
    if (lat && lng) {
      Linking.openURL(`https://www.google.com/maps?q=loc:${lat}+${lng}`);
    }
  };
  return (
    <View
      style={[
        globalStyles.flexColAlCenterJcCenter,
        globalStyles.flex1,
        globalStyles.pH12,
      ]}
    >
      <SVGS.SuccessCheckIn />
      <Text
        style={[
          globalStyles.ttHovesBold20,
          globalStyles.pT20,
          { color: colors['lightTheme'].cashyGreen },
        ]}
      >
        {Strings.CHECKED_IN}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          globalStyles.flexWrap,
          { color: colors['lightTheme'].textPrimaryGrey },
        ]}
      >
        {formatDateTime(visitedDateTime)}
      </Text>

      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <Text
          style={[
            globalStyles.ttHovesRegular14,
            globalStyles.flexWrap,
            globalStyles.pT12,
            {
              color: colors['lightTheme'].textPrimaryGrey,
            },
          ]}
        >
          {Strings.COMPLETED_CHECKIN_TXT}
        </Text>

        <View
          style={[globalStyles.flexColAlFlexStartJcCenter, globalStyles.pT14]}
        >
          <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
            <SVGS.ShopLocation />
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.pL8,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {checkinCustomer?.name || ''}
            </Text>
          </View>
          <View style={[globalStyles.flexRowAlCenterJcFlexStart]}>
            <Icon
              name="map-pin"
              type="feather"
              style={[globalStyles.pV10]}
              color={colors['lightTheme'].textPrimaryGrey}
            />
            <TouchableOpacity onPress={onPressLocation}>
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  globalStyles.pV10,
                  globalStyles.pL8,
                  globalStyles.textUnderline,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {lat && lng ? `${lat}, ${lng}` : ''}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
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
        text="Done"
      />
    </View>
  );
};

interface ErrorCheckInViewProps {
  closeModal: () => void;
  error: any;
}

const ErrorCheckInView: React.FC<ErrorCheckInViewProps> = ({
  closeModal,
  error,
}) => {
  const defaultErrorMessage =
    "Uh Oh, Checkin didn't happen. There seems to be an issue at our end.";
  const duplicateCheckinMessage = 'Duplicate Check-in!';
  return (
    <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.flex1]}>
      {error?.data?.subCode !== Strings.DUPLICATE_CHECKIN && (
        <Text style={[{ fontSize: 60 }, globalStyles.mB8, globalStyles.mT30]}>
          😔
        </Text>
      )}
      <Text
        style={[
          globalStyles.ttHovesMedium18,
          globalStyles.flexWrap,
          globalStyles.pH20,
          globalStyles.textAlignCenter,
          {
            color: colors['lightTheme'].textPrimaryGrey,
          },
        ]}
      >
        {error?.data.subCode === Strings.DUPLICATE_CHECKIN
          ? duplicateCheckinMessage
          : defaultErrorMessage}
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
        text="Done"
      />
    </View>
  );
};
