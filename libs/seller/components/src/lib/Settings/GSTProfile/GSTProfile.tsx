// @ts-nocheck
import React, { useContext } from 'react';
import { Text, View, Linking, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme, Button } from 'react-native-paper';
import { FloatingTextInput } from '../../FloatingTextInput';
import { CheckBox, CheckBoxGreen } from '../../Icons';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  fontConfig,
  ThemeContext,
  LinearGradientCard,
  isWeb,
  getConfigValue,
} from '@zonofi/shared';

const isWebPlatform = isWeb();
const TEXT_INPUT_SIZE = 15;
const env = getConfigValue('ENV');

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
  const userType = useGetLoggedInUserType();
  const width =  userType === 'distributor' ? '98.6%' : '83.5%';
  const marginTop =  userType === 'distributor' ? 0 : 20;
  const height = userType === 'distributor' ? '99%' : '96%'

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
      <LinearGradientCard cardStyle={[styles.modalContent, {height, width, marginTop}]}>
        <Text
          style={{
            fontSize: 16,
            color: theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            marginVertical: 10,
          }}
        >
          GST Portal Credentials
        </Text>
        <View style={descriptionViewStyles as any}>
          <Text
            style={[
              styles.description,
              theme2.fonts.condensedRegular,
              { color: '#808285' },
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
        <Text
          style={{
            fontSize: 16,
            color: theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            marginBottom: 20,
            marginTop: 10,
          }}
        >
          GST Portal Login Details
        </Text>
        <View style={{ flexDirection: 'row' }}>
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
              { color: theme.input.placeHolder },
            ]}
            disabled={false}
            title="GST Number"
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
              { color: theme.text.primary, marginLeft: -10 },
            ]}
            title="Password"
            secureTextEntry={true}
            value={gstPassword}
            onChangeText={(v) => onChangeText(v, setGSTPassword)}
          />
        </View>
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
            <Text
              style={[
                styles.checkBoxText,
                {
                  color: theme.text.primary,
                },
              ]}
            >
              I accept the{' '}
              <Text
                onPress={() =>
                  Linking.openURL(
                    'https://einvoice1.gst.gov.in/Home/UserRegistration'
                  )
                }
                style={{
                  color: theme.enableEdit ? theme.text.primary : '#7FBB5C',
                  textDecoration: 'underline',
                }}
              >
                Terms and Conditions
              </Text>
            </Text>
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
    width: '83.5%',
    height: '96%',
    borderRadius: 4,
    marginHorizontal: 10,
    position: 'relative',
    zIndex: 0,
  },
  inputContainerStyle: {
    borderColor: '#29346280',
    borderWidth: 1,
    height: 50,
    borderRadius: '6rem',
    marginBottom: '25rem',
    marginTop: '-10rem',
    width: '400rem',
    marginRight: 15,
    zIndex: 0,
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
    width: 281,
    height: 56,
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
    width: '100%',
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
    height: '50rem',
  },
  checkBox: {
    height: '25rem',
    width: '25rem',
    marginRight: '5rem',
    marginTop: 5,
  },
  checkBoxText: {
    color: '#ffffff',
    fontSize: '14rem',
  },
});
