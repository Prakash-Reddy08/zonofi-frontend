import { fontConfig } from '@zonofi/zono-money-design-system';
import { Button, colors } from '@zonofi/field-collection-design-system';
import {
  getSelectedCustomerInfo,
  showToast,
  store,
  useRecordVisitMutation,
  getTeamMember,
} from '@zonofi/zono-money-store';
import React from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import {
  ErrorVariants,
  FIELD_COLLECTION_ROUTES,
  Strings,
} from '@zonofi/zono-money-helpers';
import moment from 'moment';
import Geolocation from 'react-native-geolocation-service';
import { PermissionsAndroid } from 'react-native';

/* eslint-disable-next-line */
export interface RecordCheckInDialogProps {
  navigation: any;
  openDialog: boolean;
  closeDialog: () => void;
}

export const RecordCheckInDialog: React.FC<RecordCheckInDialogProps> = ({
  navigation,
  openDialog,
  closeDialog,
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
    } else if (response?.isError) {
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
      closeDialog();
    }
  };

  return (
    <Modal transparent visible={openDialog}>
      <BlurView
        style={styles.blur}
        blurType="dark"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
      <View style={styles.container}>
        <View style={styles.dialog}>
          <Text style={styles.boldText}>{Strings.CHECKIN_HEADING}</Text>
          <Text style={styles.regularText}>{Strings.ASK_CHECKIN}</Text>
          <View style={styles.buttonsContainer}>
            <Button
              text={Strings.NO_CANCEL}
              style={[
                styles.buttonStyle,
                {
                  backgroundColor: colors.darkElectricBlue.color,
                },
              ]}
              textStyle={styles.buttonText}
              onPress={() => closeDialog()}
              variant={'plain'}
            />
            <Button
              text={Strings.YES_CHECKIN}
              style={[
                styles.buttonStyle,
                { backgroundColor: colors.arsenic.color },
              ]}
              textStyle={styles.buttonText}
              onPress={getLatLng}
              variant={'plain'}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  container: { justifyContent: 'center', height: hp(100) },
  dialog: {
    backgroundColor: colors.charlestonGrey.color,
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: hp(3),
    height: hp(25),
    justifyContent: 'space-between',
  },
  boldText: {
    ...fontConfig.default.circularStdBold,
    fontSize: 22,
    color: colors.white.color,
    lineHeight: 30,
  },
  regularText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 18,
    color: colors.white.color,
    lineHeight: 24,
  },
  buttonsContainer: {
    flexDirection: 'row',
  },
  buttonStyle: {
    borderRadius: 6,
    paddingVertical: hp(1),
    paddingHorizontal: wp(8),
    marginHorizontal: wp(2),
  },
  buttonText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
});

export default RecordCheckInDialog;
