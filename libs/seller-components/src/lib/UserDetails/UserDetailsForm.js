import React from 'react';
import { Text, View, Image } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';

import { isWeb } from '../../Common/Utils/config';
import Logo from '../../Assets/ZonoLogoSimple.png';
import { isValidEmail, isValidName } from '../../Common/Utils';
import { FloatingTextInput } from '../../Common/Components/FloatingTextInput';
import { AlertMessage } from '../../Common/Components/AlertMessage';
import { AnalyticsService } from '../../Analytics';

const TEXT_INPUT_SIZE = isWeb() ? 26 : 20;
const isWebPlatform = isWeb();

const UserDetailsForm = (props) => {
  const theme = useTheme();
  const { colors, fontSize, fonts } = theme;
  const {
    name,
    handleNameChange,
    email,
    handleEmailChange,
    buttonText,
    isLoading,
    updateUserDetails,
  } = props;

  const renderLogo = () => <Image style={styles.logo} source={Logo} />;

  const renderTitle = () => (
    <Text
      style={[
        styles.title,
        theme.fonts.regular,
        { color: theme.colors.white },
      ]}>
      ZONO
    </Text>
  );

  const renderSubTitle = () => (
    <View style={styles.subTitleView}>
      <Text
        style={[
          styles.subTitleText,
          theme.fonts.regular,
          { color: theme.colors.white },
        ]}>
        Improve your cashflow
      </Text>
      {/* <Text
        style={[styles.subTitleText, fonts.regular, { color: colors.white }]}>
        ऑर्डर्स की जानकारी प्राप्त करें
      </Text> */}
    </View>
  );

  const onSubmit = () => {
    AnalyticsService.logEvent({
      category: 'Registration',
      action: 'user_registerform_submitted',
    });
    if (!isValidName(name)) {
      AlertMessage('INVALID NAME', 'Please enter a valid name');
    } else if (email && !isValidEmail(email)) {
      AlertMessage('INVALID EMAIL', 'Please enter a valid email address');
    } else {
      updateUserDetails();
    }
  };

  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        overflow: 'hidden',
      }}>
      <View
        style={isWebPlatform ? styles.modalContentWeb : styles.modalContent}>
        {renderLogo()}
        {!isWebPlatform && renderTitle()}
        {renderSubTitle()}
        <FloatingTextInput
          containerStyle={[styles.inputContainerStyle, theme.fonts.regular]}
          placeholderTextstyle={theme.fonts.regular}
          titleInActiveSize={16}
          titleActiveSize={14}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          textInputStyles={[
            styles.textInputStyle,
            theme.fonts.regular,
            { color: theme.colors.white },
          ]}
          title="Your Name"
          value={name}
          onChangeText={(v) => handleNameChange(v)}
        />
        <FloatingTextInput
          containerStyle={[styles.inputContainerStyle, theme.fonts.regular]}
          placeholderTextstyle={theme.fonts.regular}
          titleActiveColor="#9295a5"
          titleInactiveColor="#9295a5"
          titleInActiveSize={16}
          titleActiveSize={14}
          textInputStyles={[
            styles.textInputStyle,
            theme.fonts.regular,
            { color: theme.colors.white },
          ]}
          title="Your Email Address"
          value={email}
          onChangeText={(v) => handleEmailChange(v.trim())}
        />
        <LinearGradient
          colors={['#50c9ff', '#007ab2']}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={styles.linearGradient}>
          <Button
            uppercase={false}
            style={[styles.loginButton]}
            disabled={false}
            onPress={onSubmit}>
            <Text
              style={[
                fonts.semiBold,
                fontSize.p2,
                { color: colors.white, letterSpacing: 0 },
              ]}>
              {isLoading ? `${buttonText.slice(0, -1)}ing ` : `${buttonText} `}
            </Text>
          </Button>
        </LinearGradient>
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  modalContentWeb: {
    backgroundColor: '#21222b',
    alignItems: 'center',
    width: '547rem',
    margin: 'auto',
    borderRadius: 22,
  },
  modalContent: {
    alignItems: 'center',
    marginLeft: 'auto',
    marginRight: 'auto',
    borderRadius: 5,
  },
  logo: {
    width: '82rem',
    height: '80rem',
    marginTop: !isWebPlatform ? '40rem' : '80rem',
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
    fontSize: 16,
    lineHeight: 25,
    textAlign: 'center',
  },
  loginButton: {
    // marginTop: 84,
    width: '363rem',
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
    marginLeft: 20,
    marginRight: 20,
    width: '363rem',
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
    marginBottom: '94rem',
    justifyContent: 'center',
    marginHorizontal: '30rem',
    alignSelf: 'center',
  },
});

export default UserDetailsForm;
