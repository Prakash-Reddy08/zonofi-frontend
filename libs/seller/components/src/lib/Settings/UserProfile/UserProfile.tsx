// @ts-nocheck
import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb } from '@zonofi/seller-helpers';
import { FloatingTextInput } from '../../FloatingTextInput';
import RenderImage from '../renderProfileImage';
import { fontConfig, ThemeContext, LinearGradientCard } from '@zonofi/shared';
const isWebPlatform = isWeb();
const TEXT_INPUT_SIZE = 20;

export default (props) => {
  const theme2 = useTheme() as any;
  const { colors, fontSize, fonts } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const {
    username,
    emailId,
    phone,
    setUsername,
    setEmailId,
    setIsSaveActive,
    isSaveActive,
    onSaveClick,
    setContentType,
    userData,
    updateUserToServer,
  } = props;
  console.log(
    'userData',
    userData.avatar,
    phone,
    phone.slice(0, phone.length - 11),
    phone.slice(3)
  );
  const onChangeText = (v, callBack) => {
    setIsSaveActive(true);
    callBack(v);
  };

  const flexDirection = isWebPlatform ? 'row' : 'column';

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
    <LinearGradientCard
      cardStyle={styles.modalContent}
    >
        {isWebPlatform && (
          <RenderImage
            userData={userData}
            setContentType={setContentType}
            setIsSaveActive={setIsSaveActive}
            updateUserToServer={updateUserToServer}
          />
        )}
        <View style={{ flexDirection }}>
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
            title="Full Name"
            value={username}
            onChangeText={(v) => onChangeText(v, setUsername)}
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
            title="Email ID"
            value={emailId}
            onChangeText={(v) => onChangeText(v, setEmailId)}
          />
        </View>
        <View style={{ flexDirection }}>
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
              { color: theme.text.primary, paddingTop: isWeb() ? 8 : 3 },
            ]}
            title="Phone Number"
            isMobileNumber
            countryCode={phone.slice(0, phone.length - 10)}
            // onChangeCountryCode={v => v}
            value={phone.slice(3)}
            disabled={true}
            editable={false}
            onChangeText={(v) => v}
          />
        </View>
        {isWebPlatform && (
          <View style={{ flexDirection }}>{renderButton()}</View>
        )}
      {!isWebPlatform && renderButton()}
    </LinearGradientCard>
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
  },
  placeholderTextstyle: {
    marginTop: isWebPlatform ? undefined : -4,
  },
});
