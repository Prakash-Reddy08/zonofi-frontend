//@ts-nocheck
import React, { useContext } from 'react';
import { Text, View, Linking, TouchableOpacity } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme, Button } from 'react-native-paper';
import { FloatingTextInput } from '../../FloatingTextInput';
import { isWeb, envConfig } from '@zonofi/seller-helpers';
import { CheckBox, CheckBoxGreen } from '../../Icons';
import { fontConfig, ThemeContext, LinearGradientCard } from '@zonofi/shared';

const isWebPlatform = isWeb();
const TEXT_INPUT_SIZE = 20;
const env = envConfig.getConfigValue('ENV');

export default (props) => {
  const theme2 = useTheme() as any;
  const { colors, fontSize, fonts } = theme2;
  const {
    gstUsername,
    setGSTUsername,
    gstPassword,
    setGSTPassword,
    isSaveActive,
    setIsSaveActive,
    onSaveClick,
    isSandBox,
    setIsSandBox,
  } = props;

  const onChangeText = (v, callBack) => {
    setIsSaveActive(true);
    callBack(v);
  };

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const descriptionViewStyles = isWebPlatform
    ? {
        width: '75vw',
        flexDirection: 'row',
        flexWrap: 'wrap',
      }
    : {};

  const renderButton = () => {
    const gradientColor = isSaveActive
      ? ['#4481B4', '#22415A']
      : ['#999', '#999'];
    const saveViewStyles = isWebPlatform ? styles.saveViewWeb : styles.saveView;
    const gradientStyle = isWebPlatform
      ? styles.linearGradientSaveWeb
      : styles.linearGradientSave;
    return (
      <View style={saveViewStyles}>
        <LinearGradient
          colors={gradientColor}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={gradientStyle}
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
      </View>
    );
  };

  return (
    <>
      <LinearGradientCard cardStyle={styles.modalContent}>
        <View style={descriptionViewStyles as any}>
          <Text
            style={[
              styles.description,
              theme2.fonts.condensedRegular,
              { color: theme.text.primary },
            ]}
          >
            Invoicing module is integrated with GST network eInvoicing system to
            automatically upload invoices and generate IRNs and QR codes. To
            upload the invoice data, the network requires your firm to register
            and authorize our GSP partner to process data on your behalf. Please
            register using the link below and submit the username and password
            used for registration here
          </Text>
          <Text
            style={[
              styles.descriptionLink,
              theme2.fonts.condensedRegular,
              {
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.table.underline,
                textDecoration: 'underline',
              },
            ]}
            onPress={() =>
              Linking.openURL(
                'https://einvoice1.gst.gov.in/Home/UserRegistration'
              )
            }
          >
            https://einvoice1.gst.gov.in/Home/UserRegistration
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
          title="GST Username"
          value={gstUsername}
          onChangeText={(v) => onChangeText(v, setGSTUsername)}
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
          title="GST Password"
          value={gstPassword}
          onChangeText={(v) => onChangeText(v, setGSTPassword)}
        />
        {env !== 'production' && (
          <View style={styles.checkBoxContainer}>
            <TouchableOpacity
              style={styles.checkBox}
              onPress={() => {
                setIsSandBox(!isSandBox);
                setIsSaveActive(true);
              }}
            >
              {isSandBox ? <CheckBoxGreen /> : <CheckBox />}
            </TouchableOpacity>
            <Text style={[styles.checkBoxText,{color: theme.text.primary}]}>isSandBox</Text>
          </View>
        )}
        {isWebPlatform && <View>{renderButton()}</View>}
      </LinearGradientCard>
      {!isWebPlatform && renderButton()}
    </>
  );
};

const styles = EStyleSheet.create({
  modalContent: {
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
  inputContainerStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 65,
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginBottom: isWebPlatform ? 25 : 15,
    marginRight: 49,
    width: '363rem',
    zIndex: isWebPlatform ? -1 : 0,
  },
  textInputStyle: {
    fontSize: `${TEXT_INPUT_SIZE}rem`,
    paddingVertical: 0,
    paddingLeft: '15rem',
  },
  linearGradient: {
    width: '363rem',
    borderRadius: '5rem',
    marginTop: '41rem',
    marginBottom: '18rem',
    justifyContent: 'center',
    marginHorizontal: '30rem',
    alignSelf: 'center',
  },
  description: {
    lineHeight: 20,
    marginRight: 50,
    color: '#9295a5',
    textAlign: 'justify',
  },
  descriptionLink: {
    lineHeight: 20,
    marginRight: 50,
    textAlign: 'justify',
    color: '#6ed2ff',
    marginBottom: 26,
  },
  linearGradientSaveWeb: {
    width: 363,
    borderRadius: 6,
  },
  linearGradientSave: {
    width: 363,
    borderRadius: 6,
    marginTop: 'auto',
    marginBottom: 'auto',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  saveView: {
    marginTop: 'auto',
    height: 96,
    backgroundColor: '#21222b',
  },
  button: {
    width: '363rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
    // backgroundColor: 'red',
  },
  placeholderTextstyle: {
    marginTop: isWebPlatform ? undefined : -4,
  },
  checkBoxContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    width: '200rem',
    height: '50rem',
    marginBottom: '10rem',
  },
  checkBox: {
    height: '25rem',
    width: '25rem',
    marginRight: '10rem',
  },
  checkBoxText: {
    color: '#ffffff',
    fontSize: '16rem',
  },
});
