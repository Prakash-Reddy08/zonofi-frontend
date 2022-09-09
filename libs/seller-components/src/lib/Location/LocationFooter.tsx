import React from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { useTheme, Button } from 'react-native-paper';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { isWeb, AnalyticsService } from '@zonofi/seller-helpers';

const isWebPlatform = isWeb();
interface Props {
  userLocationName: string;
  onChangeLocation: () => void;
  firmName: string;
  firmAddress: string;
  onConfirm: () => void;
  isButtonLoading: boolean;
}

const LocationFooter = (props: Props) => {
  const {
    userLocationName,
    onChangeLocation,
    onConfirm,
    firmName,
    firmAddress,
    isButtonLoading,
  } = props;
  const theme: any = useTheme();
  const { colors, fontSize, fonts } = theme;
  return (
    <View style={isWebPlatform ? styles.containerWeb : styles.container}>
      {!isWebPlatform && (
        <Text style={[fonts.semiBold, styles.firmLocationTitle]}>
          FIRM LOCATION
        </Text>
      )}
      <Text style={[fonts.semiBold, styles.firmName]}>{firmName}</Text>
      <Text style={[styles.locationText, fonts.condensedRegular]}>
        {firmAddress}
      </Text>
      <LinearGradient
        colors={['#50c9ff', '#007ab2']}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={styles.linearGradient}
      >
        <Button
          uppercase={false}
          style={[styles.loginButton]}
          disabled={false}
          onPress={() => {
            AnalyticsService.logEvent({
              category: 'Create Firm',
              action: 'location_submitted',
            });
            onConfirm();
          }}
        >
          <Text
            style={[
              fonts.semiBold,
              fontSize.p2,
              { color: colors.white, letterSpacing: 0 },
            ]}
          >
            Confirm Location
          </Text>
        </Button>
      </LinearGradient>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    width: '100%',
    paddingTop: 10,
    flex: 1,
    borderRadius: 22,
    backgroundColor: '#24252f',
    position: 'absolute',
    bottom: 0,
  },
  containerWeb: {
    backgroundColor: '#24252f',
    borderRadius: 22,
    width: '414rem',
    position: 'absolute',
    bottom: 22,
    left: 22,
  },
  title: {
    marginLeft: 25,
    color: 'white',
  },
  firmLocationTitle: {
    fontSize: 14,
    letterSpacing: 1.4,
    color: '#9295a5',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginTop: 10,
    lineHeight: 27,
  },
  firmName: {
    marginTop: isWebPlatform ? 27 : 25,
    marginLeft: 25,
    color: 'white',
    fontSize: 20,
    lineHeight: 21,
  },
  locationText: {
    marginLeft: 25,
    color: '#dee6e9',
    fontSize: 14,
    lineHeight: 20,
    width: isWebPlatform ? '80%' : '70%',
  },
  icon: {
    fontSize: 35,
    marginTop: 10,
  },
  buttonStyle: {
    elevation: 0,
    justifyContent: 'center',
    height: 50,
    borderRadius: 6,
    width: 338,
    alignItems: 'center',
    marginTop: 25,
    // alignSelf: 'center'
  },
  buttonTextStyle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linearGradient: {
    width: '363rem',
    borderRadius: '5rem',
    marginTop: 25,
    marginBottom: 30,
    justifyContent: 'center',
    marginHorizontal: '30rem',
    alignSelf: 'center',
  },
  loginButton: {
    // marginTop: 84,
    width: '363rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
});
export default LocationFooter;
