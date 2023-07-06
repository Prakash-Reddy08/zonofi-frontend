//@ts-nocheck
import React, { useState, useContext } from 'react';
import { View, ScrollView, Text, Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme, Button } from 'react-native-paper';
import { FloatingTextInput } from '../../FloatingTextInput';
import SelectDropDown from '../selectDropDown';
import {
  ThemeContext,
  fontConfig,
  LinearGradientCard,
  isWeb,
} from '@zonofi/shared';
import {
  stateOptions,
  currencyOptions,
  timeZoneOptions,
} from '../../FirmDetails/constants';
import {
  GST_NAME,
  ADDRESS_DETAILS,
  CURRENCY_TIME,
  HIERARCHY,
} from '../constants';
import WorkSpaceProfileImage from '../renderWorkSpaceProfileImage';
import { useUpdateWorkspaceDetailsMutation } from '@zonofi/seller-rtk-store';

const isWebPlatform = isWeb();
const LABEL_FONT_SIZE = isWebPlatform ? 20 : 16;
const TEXT_INPUT_SIZE = isWebPlatform ? 20 : 16;

export default (props) => {
  const [updateWorkspaceDetails] = useUpdateWorkspaceDetailsMutation();
  const theme2 = useTheme() as any;
  const { colors, fonts, fontSize } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const {
    gst,
    name,
    spaceName,
    neighborhood,
    suburb,
    apartment,
    city,
    state,
    postcode,
    currency,
    timeZone,
    hierarchyName,
    setName,
    setSpaceName,
    setNeighborhood,
    setSubUrb,
    setApartment,
    setCity,
    setState,
    setPostCode,
    setCurrency,
    setTimeZone,
    setHierarchyName,
    setIsSaveActive,
    isSaveActive,
    onSaveClick,
    hierarchyData,
    firmEmail,
    setFirmEmail,
    routesHierarchyName,
    setRoutesHieararchyName,
    workspaceData,
    setGst,
  } = props;

  const hiearachyData = hierarchyData?.length > 0;
  const [showCurrency, setShowCurrency] = useState(false);
  const [showTimeZone, setShowTimeZone] = useState(false);
  const [showHierarchy, setShowHierarchy] = useState(false);
  const [showRoutesHierarchy, setShowRoutesHierarchy] = useState(false);
  const [showState, setShowState] = useState(false);
  const onChangeText = (v, callBack) => {
    console.log(v, '#####');
    setIsSaveActive(true);
    callBack(v);
    setShowCurrency(false);
    setShowHierarchy(false);
    setShowRoutesHierarchy(false);
    setShowState(false);
    setShowTimeZone(false);
  };

  const renderButton = () => {
    const gradientColor = isSaveActive
      ? ['#4481B4', '#22415A']
      : ['#999', '#999'];
    return (
      <LinearGradient
        colors={gradientColor}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={styles.linearGradient}
      >
        <Button
          uppercase={false}
          style={[styles.button]}
          disabled={!isSaveActive}
          onPress={onSaveClick}
        >
          <Text
            style={[
              fonts.semiBold,
              fontSize.p3,
              { color: colors.white, letterSpacing: 0 },
            ]}
          >
            Save Changes
          </Text>
        </Button>
      </LinearGradient>
    );
  };

  return (
    <LinearGradientCard cardStyle={styles.cardStyle}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="always"
        contentContainerStyle={[styles.container, props.containerStyle]}
      >
        <View>
          <View style={styles.imageStyle}>
            <WorkSpaceProfileImage
              workspaceData={workspaceData}
              updateWorkspaceDetails={updateWorkspaceDetails}
            />
          </View>
          <View style={styles.labelView}>
            <Text
              style={[
                styles.number,
                fonts.semiBold,
                {
                  color: theme.enableEdit
                    ? 'rgb(52, 52, 60)'
                    : theme.input.label,
                },
              ]}
            >
              1
            </Text>
            <Text
              style={[
                fonts.reglar,
                styles.label,
                {
                  color: theme.input.label,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              {GST_NAME}
            </Text>
          </View>

          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              theme2.fonts.regular,
              { borderColor: theme.input.border },
            ]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: theme.input.placeHolder },
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
            ]}
            title="GST number of your firm"
            value={gst}
            onChangeText={(v) => onChangeText(v, setGst)}
          />
          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              theme2.fonts.regular,
              { borderColor: theme.input.border },
            ]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: theme.input.placeHolder },
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
            ]}
            title="Firm Name"
            value={name}
            onChangeText={(v) => onChangeText(v, setName)}
          />
          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              theme2.fonts.regular,
              { borderColor: theme.input.border },
            ]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: theme.input.placeHolder },
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
            ]}
            title="Firm Email"
            value={firmEmail}
            onChangeText={(v) => onChangeText(v, setFirmEmail)}
          />
          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              theme2.fonts.regular,
              { borderColor: theme.input.border },
            ]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: theme.input.placeHolder },
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
            ]}
            title="Short Name"
            value={spaceName}
            onChangeText={(v) => onChangeText(v, setSpaceName)}
          />
        </View>
        <View style={styles.addressContainer}>
          <View style={styles.labelView}>
            <Text
              style={[
                styles.number,
                fonts.semiBold,
                {
                  color: theme.enableEdit
                    ? 'rgb(52, 52, 60)'
                    : theme.input.label,
                },
              ]}
            >
              2
            </Text>
            <Text
              style={[
                fonts.reglar,
                styles.label,
                {
                  color: theme.input.label,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              {ADDRESS_DETAILS}
            </Text>
          </View>
          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              theme2.fonts.regular,
              { borderColor: theme.input.border },
            ]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: theme.input.placeHolder },
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
            ]}
            title="Apartment/Building"
            value={apartment}
            onChangeText={(v) => onChangeText(v, setApartment)}
          />
          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              theme2.fonts.regular,
              { borderColor: theme.input.border },
            ]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: theme.input.placeHolder },
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
            ]}
            title="Street"
            value={neighborhood}
            onChangeText={(v) => onChangeText(v, setNeighborhood)}
          />
          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              theme2.fonts.regular,
              { borderColor: theme.input.border },
            ]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: theme.input.placeHolder },
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
            ]}
            title="Area"
            value={suburb}
            onChangeText={(v) => onChangeText(v, setSubUrb)}
          />
          <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              theme2.fonts.regular,
              { borderColor: theme.input.border },
            ]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: theme.input.placeHolder },
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
            ]}
            title="City"
            value={city}
            onChangeText={(v) => onChangeText(v, setCity)}
          />
          <SelectDropDown
            data={stateOptions}
            title="State"
            showDropdown={showState}
            setShowDropdown={setShowState}
            selectedValue={state}
            changeSelected={(v) => onChangeText(v, setState)}
            onOpen={() => {
              setShowCurrency(false);
              setShowHierarchy(false);
              setShowRoutesHierarchy(false);
              setShowTimeZone(false);
            }}
          />
          <FloatingTextInput
            maxLength={6}
            containerStyle={[
              styles.inputContainerStyle,
              theme2.fonts.regular,
              { borderColor: theme.input.border },
            ]}
            placeholderTextstyle={[
              theme2.fonts.regular,
              styles.placeholderTextstyle,
              { color: theme.input.placeHolder },
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: theme.text.primary },
            ]}
            title="Pincode"
            value={postcode}
            onChangeText={(v) => onChangeText(v, setPostCode)}
          />
        </View>
        <View style={styles.addressContainer}>
          <View style={styles.labelView}>
            <Text
              style={[
                styles.number,
                fonts.semiBold,
                {
                  color: theme.enableEdit
                    ? 'rgb(52, 52, 60)'
                    : theme.input.label,
                },
              ]}
            >
              3
            </Text>
            <Text
              style={[
                fonts.reglar,
                styles.label,
                {
                  color: theme.input.label,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              {CURRENCY_TIME}
            </Text>
          </View>
          <SelectDropDown
            data={currencyOptions}
            title="Currency"
            showDropdown={showCurrency}
            setShowDropdown={setShowCurrency}
            selectedValue={currency}
            changeSelected={(v) => onChangeText(v, setCurrency)}
            onOpen={() => {
              setShowState(false);
              setShowHierarchy(false);
              setShowTimeZone(false);
            }}
          />
          <SelectDropDown
            data={timeZoneOptions}
            title="Time Zone"
            showDropdown={showTimeZone}
            setShowDropdown={setShowTimeZone}
            selectedValue={timeZone}
            changeSelected={(v) => onChangeText(v, setTimeZone)}
            onOpen={() => {
              setShowCurrency(false);
              setShowHierarchy(false);
              setShowRoutesHierarchy(false);
              setShowState(false);
            }}
          />
        </View>
        <View style={styles.addressContainer}>
          <View style={styles.labelView}>
            <Text
              style={[
                styles.number,
                fonts.semiBold,
                {
                  color: theme.enableEdit
                    ? 'rgb(52, 52, 60)'
                    : theme.input.label,
                },
              ]}
            >
              4
            </Text>
            <Text
              style={[
                fonts.reglar,
                styles.label,
                {
                  color: theme.input.label,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              {HIERARCHY}
            </Text>
          </View>
          <SelectDropDown
            data={hierarchyData}
            title="Communication Hierarchy"
            showDropdown={showHierarchy && hiearachyData}
            setShowDropdown={setShowHierarchy}
            selectedValue={hierarchyName}
            changeSelected={(v) => onChangeText(v, setHierarchyName)}
            onOpen={() => {
              setShowCurrency(false);
              setShowState(false);
              setShowTimeZone(false);
            }}
          />
        </View>

        <View>
          <SelectDropDown
            data={hierarchyData}
            title="Routes Hierarchy"
            showDropdown={showRoutesHierarchy && hiearachyData}
            setShowDropdown={setShowRoutesHierarchy}
            selectedValue={routesHierarchyName}
            changeSelected={(v) => onChangeText(v, setRoutesHieararchyName)}
            onOpen={() => {
              setShowCurrency(false);
              setShowState(false);
              setShowTimeZone(false);
            }}
          />
        </View>
        {renderButton()}
      </ScrollView>
    </LinearGradientCard>
  );
};

const deviceWidth = Dimensions.get('window').width;
const mobileWidth = deviceWidth > 387 ? 363 : deviceWidth - 48;

const styles = EStyleSheet.create({
  cardStyle: {
    marginLeft: 10,
    marginRight: 'auto',
    borderRadius: 5,
    marginTop: isWebPlatform ? 20 : 30,
    padding: 20,
    width: '99%',
    height: '94%',
    borderRadius: 4,
    marginHorizontal: 10,
    position: 'relative',
    zIndex: 0,
  },
  labelView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: '54rem',
  },
  label: {
    color: '#dee6e9',
    fontSize: `${LABEL_FONT_SIZE}rem`,
    marginTop: isWeb() ? '10rem' : '20rem',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    marginLeft: '5rem',
  },
  number: {
    fontSize: '72rem',
    lineHeight: '112rem',
    color: '#34343c',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    paddingHorizontal: '25rem',
    marginLeft: -220,
    alignSelf: 'center',
    width: isWebPlatform ? '40%' : '100%',
    marginBottom: '60rem',
  },
  addressContainer: {
    marginTop: '-10rem',
  },
  inputContainerStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 65,
    borderRadius: '6rem',
    marginBottom: '25rem',
    marginTop: '-10rem',
    paddingTop: '20rem',
    zIndex: 0,
  },
  textInputStyle: {
    fontSize: `${TEXT_INPUT_SIZE}rem`,
    paddingVertical: 0,
    paddingLeft: '15rem',
  },
  sectionTitle: {
    fontSize: `${TEXT_INPUT_SIZE}rem`,
    marginBottom: '10rem',
    color: '#ffffff',
  },
  // linearGradientWeb: {
  //   width,
  //   borderRadius: 6,
  // },
  // linearGradient: {
  //   width,
  //   borderRadius: 6,
  //   marginTop: 'auto',
  //   marginBottom: 'auto',
  //   justifyContent: 'center',
  //   alignSelf: 'center',
  // },
  loginButton: {
    // marginTop: 84,
    width: isWeb() ? '511rem' : '360rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  linearGradient: {
    borderRadius: '5rem',
    marginVertical: '30rem',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveView: {
    marginTop: 'auto',
    height: 96,
    backgroundColor: '#21222b',
  },
  button: {
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
    // backgroundColor: 'red',
  },
  placeholderTextstyle: {
    marginTop: isWebPlatform ? undefined : -4,
  },
  imageStyle: {
    marginTop: '25rem',
  },
});
