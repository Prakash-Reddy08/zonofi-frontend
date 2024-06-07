import React, { useContext, useEffect, useState } from 'react';
import { Text, View, Linking, TouchableOpacity, Image } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { Button } from 'react-native-paper';
import FloatingTextInput from '../FloatingTextInput';
import { SVGS } from '../Assets';
import {
  fontConfig,
  ThemeContext,
  LinearGradientCard,
  colors,
  Environment,
} from '@zonofi/shared';
import {
  useUpdateWorkspaceCredentialsMutation,
  getWorkspaceId,
  useAppSelector,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';

const env = getConfigValue('ENV');

export const GSTProfile: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceData = useAppSelector(getWorkspace);
  const [updateWorkspaceCredentials, response] =
    useUpdateWorkspaceCredentialsMutation();
  const [isSaveActive, setIsSaveActive] = useState(false);
  const [gstDetails, setGstDetails] = useState({
    gstUsername: '',
    gstPassword: '',
    isSandBox: false,
  });

  const setGSTProfileInitialValues = () => {
    setGstDetails({
      ...gstDetails,
      gstUsername: workspaceData?.businessDetails?.gstPortalUserName ?? '',
    });
    setGstDetails({
      ...gstDetails,
      isSandBox: workspaceData?.businessDetails?.isSandBox ?? false,
    });
  };

  useEffect(() => {
    setGSTProfileInitialValues();
    setIsSaveActive(false);
  }, [workspaceData]);

  const saveGSTProfile = async () => {
    updateWorkspaceCredentials({
      workspaceId,
      gstPortalUserName: gstDetails.gstUsername,
      gstPortalPassword: gstDetails.gstPassword,
      isSandBox: gstDetails.isSandBox,
    });
  };

  useEffect(() => {
    if (response?.isError) {
      setGSTProfileInitialValues();
    }
  }, [response]);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const descriptionViewStyles = {
    width: '75vw',
    flexDirection: 'row',
    flexWrap: 'wrap',
  };

  const isPharmconnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const renderButton = () => {
    const gradientColor =
      isSaveActive &&
      gstDetails?.gstPassword?.length > 0 &&
      gstDetails?.gstUsername?.length > 0
        ? isPharmconnect
          ? ['#4481B4', '#22415A']
          : [theme.secondary, theme.secondary]
        : ['#999', '#999'];
    return (
      <View style={styles.saveViewWeb}>
        <LinearGradient
          colors={gradientColor}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={styles.linearGradientSaveWeb}
        >
          <Button
            uppercase={false}
            style={[styles.button]}
            disabled={
              !(
                isSaveActive &&
                gstDetails?.gstPassword?.length > 0 &&
                gstDetails?.gstUsername?.length > 0
              )
            }
            onPress={saveGSTProfile}
          >
            <Text
              style={[
                {
                  color: colors.white.color,
                  letterSpacing: 0,
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                },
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
    <LinearGradientCard cardStyle={[styles.modalContent]}>
      <Text
        style={{
          fontSize: 16,
          color: theme.text.primary,
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          marginBottom: 6,
        }}
      >
        GST Portal Credentials
      </Text>
      <View style={descriptionViewStyles as any}>
        <Text
          style={[
            styles.description,
            {
              color: '#808285',
              fontFamily: theme.fontConfig.regular.fontFamily,
              marginBottom: 5,
            },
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
            { borderColor: theme.input.border },
          ]}
          placeholderTextstyle={[
            styles.placeholderTextstyle,
            { color: theme.input.placeHolder },
          ]}
          textInputStyles={[
            styles.textInputStyle,
            fontConfig.default.segoeRegular,
            { color: theme.input.placeHolder },
          ]}
          disabled={false}
          title="GST Number"
          value={gstDetails.gstUsername}
          onChangeText={(v) => {
            setIsSaveActive(true);
            setGstDetails({ ...gstDetails, gstUsername: v });
          }}
        />
        <FloatingTextInput
          containerStyle={[
            styles.inputContainerStyle,
            { borderColor: theme.input.border },
          ]}
          placeholderTextstyle={[
            styles.placeholderTextstyle,
            { color: theme.input.placeHolder },
          ]}
          textInputStyles={[
            styles.textInputStyle,
            fontConfig.default.segoeRegular,
            { color: theme.text.primary, marginLeft: -10 },
          ]}
          title="Password"
          secureTextEntry={true}
          value={gstDetails.gstPassword}
          onChangeText={(v) => {
            setIsSaveActive(true);
            setGstDetails({ ...gstDetails, gstPassword: v });
          }}
        />
      </View>
      {env !== 'production' && (
        <View style={styles.checkBoxContainer}>
          <TouchableOpacity
            style={styles.checkBox}
            onPress={() => {
              setGstDetails({
                ...gstDetails,
                isSandBox: !gstDetails.isSandBox,
              });
              setIsSaveActive(true);
            }}
          >
            <Image
              source={{
                uri: gstDetails.isSandBox
                  ? isPharmconnect
                    ? SVGS.CheckBoxBlueSVG
                    : SVGS.CheckboxskyBlue
                  : SVGS.CheckBox,
              }}
              style={{ height: 20, width: 20 }}
            />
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
                color: theme.enableEdit
                  ? theme.text.primary
                  : colors.steelBlue.color,
                textDecorationLine: 'underline',
              }}
            >
              Terms and Conditions
            </Text>
          </Text>
        </View>
      )}
      <View>{renderButton()}</View>
    </LinearGradientCard>
  );
};

const styles = EStyleSheet.create({
  modalContent: {
    marginLeft: 10,
    marginTop: 10,
    padding: 20,
    width: '98.6%',
    height: '99%',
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
    fontSize: `15rem`,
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
  placeholderTextstyle: {},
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

export default GSTProfile;
