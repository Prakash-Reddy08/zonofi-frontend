import React, { useState, useEffect } from 'react';
import { Text, View, Image } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useLinkTo, useNavigation } from '@react-navigation/native';
import { connect } from 'react-redux';

import { invitesOperations } from '../../State/Ducks/Invites';
import { isWeb } from '../../Common/Utils/config';
import Logo from '../../Assets/ZonoLogoSimple.png';
import { isValidGST } from '../../Common/Utils';
import { FloatingTextInput } from '../../Common/Components/FloatingTextInput';
import { AlertMessage } from '../../Common/Components/AlertMessage';
import Header from './header';
import { AnalyticsService } from '../../Analytics';

const TEXT_INPUT_SIZE = isWeb() ? 26 : 20;
const isWebPlatform = isWeb();

const Container = (props) => {
  const theme = useTheme();
  const navigation = useNavigation();
  const linkTo = useLinkTo();
  const [name, setName] = useState('');

  const { colors, fontSize, fonts } = theme;

  const handleNameChange = (text) => {
    setName(text);
  };

  // useEffect(() => {
  //   setName(props.firmNameFromInvite);
  // },[props.firmNameFromInvite]);

  const renderLogo = () => <Image style={styles.logo} source={Logo} />;

  const renderTitle = () => (
    <Text style={[styles.title, theme.fonts.semiBold]}>FIRM GST</Text>
  );

  const renderSubTitle = () => (
    <View style={styles.subTitleView}>
      <Text
        style={[
          styles.subTitleText,
          theme.fonts.regular,
          theme.fontSize.p2,
          { color: theme.colors.white },
        ]}>
        Enter GST number of your firm
      </Text>
      {/* <Text
        style={[
          styles.subTitleText,
          fonts.regular,
          fontSize.p2,
          { color: colors.white },
        ]}>
        firm to search in our database
      </Text> */}
    </View>
  );

  const onSubmit = () => {
    // if (!isValidGST(name)) {
    //   // Valid GST format - 06BZAHM6385P6Z2
    //   AlertMessage('INVALID GST', 'Please enter a valid GST');
    // } else {
    linkTo(`/workspace/create/firm-details?gst=${name}`);
    AnalyticsService.logEvent({
      category: 'Create Firm',
      action: 'gst_number_submitted',
    });
    // }
  };

  return (
    <>
      {!isWebPlatform && (
        <Header goBack={() => navigation.goBack()} title={'Create Firm'} />
      )}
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
          {renderTitle()}
          {renderSubTitle()}
          <FloatingTextInput
            containerStyle={[styles.inputContainerStyle, theme.fonts.regular]}
            placeholderTextstyle={theme.fonts.regular}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              theme.fonts.regular,
              { color: theme.colors.white },
            ]}
            title="Enter GST number of your firm"
            value={name}
            onChangeText={(v) => handleNameChange(v)}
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
                Save & Continue
              </Text>
            </Button>
          </LinearGradient>
        </View>
      </LinearGradient>
    </>
  );
};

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
    fontSize: '14rem',
    marginTop: '23rem',
    fontWeight: '100',
    color: '#9295a5',
  },
  subTitleView: {
    marginTop: '7rem',
  },
  subTitleText: {
    lineHeight: '26rem',
    textAlign: 'center',
  },
  loginButton: {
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
    marginTop: 80,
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
    marginBottom: '90rem',
    justifyContent: 'center',
    marginHorizontal: '30rem',
    alignSelf: 'center',
  },
});

const mapStateToProps = () => {
  return {
    firmNameFromInvite:
      invitesOperations.getFirmNameFromReceivedPrincipalInvite() || '',
  };
};

export default connect(mapStateToProps)(Container);
