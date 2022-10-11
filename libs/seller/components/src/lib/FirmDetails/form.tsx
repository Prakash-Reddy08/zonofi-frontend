//@ts-nocheck

import React from 'react';
import { Text, View, Dimensions, ScrollView } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useLinkTo } from '@react-navigation/native';

import {
  isWeb,
  isValidEmail,
  isValidName,
  isValidPostcode,
  isValidState,
  AnalyticsService,
} from '@zonofi/seller-helpers';
import { FloatingTextInput } from '../FloatingTextInput';
import { AlertMessage } from '../AlertMessage';
import { stateOptions } from './constants';
import Header from './header';
import HeaderWebaFirmDetails from './header.web';

const isWebPlatform = isWeb();
const TEXT_INPUT_SIZE = isWebPlatform ? 26 : 20;

const marginLeft = isWebPlatform ? 20 : 26;
const marginRight = isWebPlatform ? 20 : 26;

export default (props) => {
  const theme = useTheme();
  const linkTo = useLinkTo();
  const { colors, fontSize, fonts } = theme;
  const {
    gst,
    name,
    neighborhood,
    suburb,
    apartment,
    postcode,
    city,
    state_district,
    state,
    country,
    setName,
    setNeighborhood,
    setSubUrb,
    setApartment,
    setPostCode,
    setCity,
    setState,
    buttonText,
    navigation,
    setEmail,
    email,
  } = props;

  const onSubmit = () => {
    if (!isValidName(name)) {
      AlertMessage('INVALID NAME', 'Please enter a valid name');
    } else if (!isValidEmail(email)) {
      AlertMessage('INVALID EMAIL', 'Please enter a valid email');
    } else if (!isValidName(apartment)) {
      AlertMessage('INVALID APARTMENT', 'Please enter a valid apartment name');
    } else if (!isValidName(neighborhood)) {
      AlertMessage('INVALID STREET', 'Please enter a valid street name');
    } else if (!isValidName(suburb)) {
      AlertMessage('INVALID AREA', 'Please enter a valid area name');
    } else if (!isValidName(city)) {
      AlertMessage('INVALID CITY', 'Please enter a valid city name');
    } else if (!isValidState(state)) {
      AlertMessage('INVALID STATE', 'Please enter a valid state name');
    } else if (!isValidPostcode(postcode)) {
      AlertMessage('INVALID PINCODE', 'Please enter a valid pincode');
    } else {
      linkTo(
        `/workspace/create/location?gst=${gst}&name=${name}&neighborhood=${neighborhood}&apartment=${apartment}&suburb=${suburb}&postcode=${postcode}&city=${city}&state_district=${state_district}&state=${state}&country=${country}&email=${email}`
      );
    }
    AnalyticsService.logEvent({
      category: 'Create Firm',
      action: 'create_firm_submitted',
    });
  };

  const WrapperTag = isWebPlatform ? View : ScrollView;

  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        overflow: 'hidden',
      }}
    >
      {!isWebPlatform && <Header goBack={() => navigation.goBack()} />}
      <WrapperTag
        style={isWebPlatform ? styles.modalContentWeb : styles.modalContent}
      >
        {isWebPlatform && (
          <HeaderWebaFirmDetails goBack={() => navigation.goBack()} />
        )}
        <FloatingTextInput
          //@ts-ignore
          containerStyle={[styles.inputContainerStyle, theme.fonts.regular]}
          placeholderTextstyle={[
            theme.fonts.regular,
            styles.placeholderTextstyle,
          ]}
          titleActiveSize={14}
          titleInActiveSize={18}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[
            styles.textInputStyle,
            theme.fonts.regular,
            { color: theme.colors.white },
          ]}
          title="Firm Name"
          value={name}
          onChangeText={(v) => setName(v)}
        />

        <FloatingTextInput
          //@ts-ignore
          containerStyle={[styles.inputContainerStyle, theme.fonts.regular]}
          placeholderTextstyle={[
            theme.fonts.regular,
            styles.placeholderTextstyle,
          ]}
          titleActiveSize={14}
          titleInActiveSize={18}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[
            styles.textInputStyle,
            theme.fonts.regular,
            { color: theme.colors.white },
          ]}
          title="Firm Email"
          value={email}
          onChangeText={(v) => setEmail(v)}
        />
        <FloatingTextInput
          //@ts-ignore
          containerStyle={[styles.inputContainerStyle, theme.fonts.regular]}
          placeholderTextstyle={[
            theme.fonts.regular,
            styles.placeholderTextstyle,
          ]}
          titleActiveSize={14}
          titleInActiveSize={18}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[
            styles.textInputStyle,
            theme.fonts.regular,
            { color: theme.colors.white },
          ]}
          title="Apartment/Building"
          value={apartment}
          onChangeText={(v) => setApartment(v)}
        />
        <View style={{ flexDirection: 'row', marginLeft, marginRight }}>
          <FloatingTextInput
            //@ts-ignore
            containerStyle={[
              styles.inputContainerStyleSmall,
              theme.fonts.regular,
            ]}
            placeholderTextstyle={[
              theme.fonts.regular,
              styles.placeholderTextstyle,
            ]}
            titleActiveSize={14}
            titleInActiveSize={18}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              theme.fonts.regular,
              { color: theme.colors.white },
            ]}
            title="Street"
            value={neighborhood}
            onChangeText={(v) => setNeighborhood(v)}
          />
          <FloatingTextInput
            //@ts-ignore
            containerStyle={[
              styles.inputContainerStyleSmall,
              theme.fonts.regular,
              styles.right,
            ]}
            placeholderTextstyle={[
              theme.fonts.regular,
              styles.placeholderTextstyle,
            ]}
            titleActiveSize={14}
            titleInActiveSize={18}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              theme.fonts.regular,
              { color: theme.colors.white },
            ]}
            title="Area"
            value={suburb}
            onChangeText={(v) => setSubUrb(v)}
          />
        </View>
        <View style={{ flexDirection: 'row', marginLeft, marginRight }}>
          <FloatingTextInput
            //@ts-ignore
            containerStyle={[
              styles.inputContainerStyleSmall,
              theme.fonts.regular,
            ]}
            placeholderTextstyle={[
              theme.fonts.regular,
              styles.placeholderTextstyle,
            ]}
            titleActiveSize={14}
            titleInActiveSize={18}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              theme.fonts.regular,
              { color: theme.colors.white },
            ]}
            title="City"
            value={city}
            onChangeText={(v) => setCity(v)}
          />
          <FloatingTextInput
            //@ts-ignore
            containerStyle={[
              styles.inputContainerStyleSmall,
              theme.fonts.regular,
              styles.right,
            ]}
            placeholderTextstyle={[
              theme.fonts.regular,
              styles.placeholderTextstyle,
            ]}
            titleActiveSize={14}
            titleInActiveSize={18}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              theme.fonts.regular,
              { color: theme.colors.white },
            ]}
            title="State"
            value={state}
            type="select"
            options={stateOptions}
            onChangeText={(v) => setState(v)}
          />
        </View>
        <FloatingTextInput
          //@ts-ignore
          maxLength={6}
          containerStyle={[styles.inputContainerStyle, theme.fonts.regular]}
          placeholderTextstyle={[
            theme.fonts.regular,
            styles.placeholderTextstyle,
          ]}
          titleActiveSize={14}
          titleInActiveSize={18}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[
            styles.textInputStyle,
            theme.fonts.regular,
            { color: theme.colors.white },
          ]}
          title="Pincode"
          value={postcode}
          onChangeText={(v) => setPostCode(v)}
        />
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
            onPress={onSubmit}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p2,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              {buttonText}
            </Text>
          </Button>
        </LinearGradient>
      </WrapperTag>
    </LinearGradient>
  );
};

const deviceWidth = Dimensions.get('window').width;
const mobileWidth = deviceWidth > 414 ? 363 : deviceWidth - 51;
const width = isWebPlatform ? 363 : mobileWidth;

const styles = EStyleSheet.create({
  modalContentWeb: {
    backgroundColor: '#21222b',
    alignItems: 'center',
    width: '547rem',
    // height: '90vh',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginTop: 'auto',
    marginBottom: 'auto',
    borderRadius: 22,
  },
  modalContent: {
    // alignItems: 'center',
    marginLeft: 'auto',
    marginRight: 'auto',
    borderRadius: 5,
  },
  logo: {
    width: '82rem',
    height: '80rem',
    marginTop: !isWebPlatform ? '40rem' : '40rem',
  },
  title: {
    fontSize: '60rem',
    marginTop: '-5rem',
    fontWeight: '100',
  },
  subTitleView: {
    marginVertical: '20rem',
  },
  subTitleText: {
    lineHeight: '26rem',
    textAlign: 'center',
  },
  loginButton: {
    // marginTop: 84,
    width,
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  inputContainerStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 65,
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginTop: 16,
    marginLeft,
    marginRight,
    width,
    zIndex: isWebPlatform ? -1 : 0,
  },
  inputContainerStyleSmall: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 65,
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginTop: 16,
    // marginLeft: 10,
    width: (width - 11) / 2,
  },
  left: {
    // marginLeft: 0,
    // marginRight: 'auto',
  },
  right: {
    // marginRight: 0,
    marginLeft: 11,
  },
  textInputStyle: {
    fontSize: `${TEXT_INPUT_SIZE}rem`,
    paddingVertical: 0,
    paddingLeft: '15rem',
  },
  linearGradient: {
    width,
    borderRadius: '5rem',
    marginTop: '41rem',
    marginBottom: '18rem',
    justifyContent: 'center',
    marginHorizontal: '30rem',
    alignSelf: 'center',
    zIndex: 99,
  },
  placeholderTextstyle: {
    marginTop: -4,
  },
});
