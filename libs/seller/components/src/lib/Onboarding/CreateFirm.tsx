import React, { useState } from 'react';
import { Text, View, TouchableOpacity, TextInput } from 'react-native';
import { FloatingTextInput } from '../FloatingTextInput';
import { useTheme, Button } from 'react-native-paper';
import { Styles } from './index.styles';
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb, AnalyticsService } from '@zonofi/seller-helpers';
import { connect } from 'react-redux';

// removed seller store

// import { onBoardingOperations, dispatch } from '@zonofi/seller-store';
import { useLinkTo } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-easy-icon';
import { AlertMessage } from '../AlertMessage';

const LABEL_FONT_SIZE = isWeb() ? 18 : 16;
const MOBILE_DIGITS = 10;

const CreateFirm = (props) => {
  // const { invite, updateInvite } = props;
  // const [companyName, setCompanyName] = useState(
  //   invite?.inviteDetails?.companyName
  // );
  // const [gstIn, setGstIn] = useState(invite?.inviteDetails?.gstin);
  // const [phoneNumber, setPhoneNumber] = useState(invite?.phone.slice(3));
  const [phoneCountryCode, setPhoneCountryCode] = useState('91');
  const [acceptTerms, setAcceptTerms] = useState(false);
  // const [firstName, setFirstName] = useState(invite?.firstName ?? '');
  // const [address, setAddress] = useState(
  //   invite?.inviteDetails?.physicalAddress
  // );
  const [warning, setWarning] = useState(false);
  const linkTo = useLinkTo();
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  // console.log('inviteData', invite);

  const onSubmit = async () => {
    // const inviteData = {
    //   id: invite?.id,
    //   phone: `091${phoneNumber}`,
    //   firstName: firstName,
    //   inviteDetails: {
    //     companyName,
    //     gstin: gstIn,
    //     physicalAddress: address,
    //   },
    // };
    // console.log('inviteData', inviteData, invite);
    // if (!firstName) {
    //   AlertMessage('Required field', 'Full Name is a equired field');
    // } else {
      // dispatch(updateInvite(inviteData));
    // }
  };

  const formatPhone = (rawPhone) => {
    console.log('formatPhone', rawPhone);
    let phone = rawPhone.match(/\d+/g) || [];
    phone = phone[0] || '';
    if (phone.length >= MOBILE_DIGITS) {
      phone = phone.substring(0, MOBILE_DIGITS);
    }
    // setPhoneNumber(phone);
    setWarning(false);
  };

  const phoneInputStyle = { outline: 'none' };
  const warningBorder = warning ? { borderColor: '#e85b49' } : {};

  return (
    // <View
    //   style={{
    //     flex: 1,
    //     flexDirection: 'column',
    //     justifyContent: 'center',
    //     alignItems: 'center',
    //     alignContent: 'center',
    //   }}
    // >
    //   <View>
    //     <View
    //       style={{
    //         justifyContent: 'center',
    //         alignItems: 'center',
    //         marginBottom: '25px',
    //       }}
    //     >
    //       <Icon
    //         type="ionicon"
    //         name="document-text"
    //         style={{ color: 'white', fontSize: 30 }}
    //       />
    //       <Text
    //         style={{
    //           color: 'white',
    //           fontSize: 16,
    //           textAlign: 'center',
    //           marginTop: '15px',
    //         }}
    //       >
    //         Please verify the details and make any changes if required
    //       </Text>
    //     </View>
    //     <FloatingTextInput
    //       //@ts-ignore
    //       containerStyle={[Styles.inputContainerStyle, fonts.regular]}
    //       placeholderTextstyle={fonts.regular}
    //       titleActiveColor="#9295a5"
    //       titleInactiveColor="#9295a5"
    //       textInputStyles={[
    //         Styles.textInputStyle,
    //         fonts.regular,
    //         //@ts-ignore
    //         { color: colors.white },
    //       ]}
    //       title="Enter Firm Name"
    //       value={companyName}
    //       onChangeText={(e) => setCompanyName(e)}
    //     />
    //     <View style={[styles.formInput, warningBorder]}>
    //       <Text
    //         style={[
    //           fonts.regular,
    //           fontSize.p1,
    //           {
    //             //@ts-ignore
    //             color: colors.textColor2,
    //           },
    //         ]}
    //       >
    //         Mobile number
    //       </Text>
    //       <View style={{ flexDirection: 'row' }}>
    //         <Text
    //           style={[
    //             styles.formInputCode,
    //             fonts.regular,
    //             //@ts-ignore
    //             { color: colors.white },
    //           ]}
    //         >
    //           {`+${phoneCountryCode} `}
    //         </Text>
    //         <TextInput
    //           style={[styles.formInputPhone, phoneInputStyle, fonts.regular]}
    //           autoFocus
    //           // placeholder="Enter your 10 digit mobile number"
    //           value={phoneNumber}
    //           onChangeText={(phone) => formatPhone(phone)}
    //           keyboardType={'numeric'}
    //         />
    //       </View>
    //     </View>
    //     <FloatingTextInput
    //       //@ts-ignore
    //       containerStyle={[Styles.inputContainerStyle, fonts.regular]}
    //       placeholderTextstyle={fonts.regular}
    //       titleActiveColor="#9295a5"
    //       titleInactiveColor="#9295a5"
    //       textInputStyles={[
    //         Styles.textInputStyle,
    //         fonts.regular,
    //         //@ts-ignore
    //         { color: colors.white },
    //       ]}
    //       title="Enter GST Number"
    //       value={gstIn}
    //       onChangeText={(e) => setGstIn(e)}
    //     />
    //     <FloatingTextInput
    //       //@ts-ignore
    //       containerStyle={[Styles.inputContainerStyle, fonts.regular]}
    //       placeholderTextstyle={fonts.regular}
    //       titleActiveColor="#9295a5"
    //       titleInactiveColor="#9295a5"
    //       textInputStyles={[
    //         Styles.textInputStyle,
    //         fonts.regular,
    //         //@ts-ignore
    //         { color: colors.white },
    //       ]}
    //       title="Enter Full Name"
    //       value={firstName}
    //       onChangeText={(e) => setFirstName(e)}
    //     />
    //     <View
    //       style={{
    //         flexDirection: 'row',
    //         justifyContent: 'center',
    //         alignItems: 'center',
    //         padding: 15,
    //       }}
    //     >
    //       <TouchableOpacity
    //         style={[
    //           styles.checkboxView,
    //           {
    //             backgroundColor: acceptTerms ? '#34aa54' : '#272d31',
    //           },
    //         ]}
    //         onPress={() => {
    //           setAcceptTerms(!acceptTerms);
    //         }}
    //       >
    //         {acceptTerms ? (
    //           <Icon
    //             type="ionicon"
    //             // type="ionicon"
    //             name="checkmark"
    //             size={16}
    //             style={{
    //               color: 'white',
    //               alignItems: 'center',
    //               justifyContent: 'center',
    //             }}
    //           />
    //         ) : null}
    //       </TouchableOpacity>
    //       <Text style={styles.readAndAgreedText}>I accept the</Text>
    //       <a
    //         style={{
    //           fontSize: 14,
    //           // lineHeight: 20,
    //           color: '#34aa54',
    //           fontFamily: 'FiraSans-Regular',
    //           textDecorationLine: 'none',
    //         }}
    //         href="https://www.zonoapp.com/terms-of-use.html"
    //         target="_blank"
    //       >
    //         Terms and condition
    //       </a>
    //       {/* <TouchableOpacity onPress={() => handleReadMore()}>
    //         <Text style={styles.termsText}>Terms and Conditions </Text>
    //       </TouchableOpacity> */}
    //       <Text style={styles.readAndAgreedText}>of Zono</Text>
    //     </View>
    //     {acceptTerms && firstName.length ? (
    //       <LinearGradient
    //         colors={['#50c9ff', '#007ab2']}
    //         start={{ y: 0.0, x: 0.0 }}
    //         end={{ y: 0.0, x: 1.0 }}
    //         style={[styles.linearGradient]}
    //       >
    //         {' '}
    //         <Button
    //           onPress={() => {
    //             linkTo(`/onboarding/otp?id=${invite?.id}`);
    //             onSubmit();
    //             AnalyticsService.logEvent({
    //               category: 'ONboarding',
    //               action: 'onboarding_Firm_creation_clicked',
    //             });
    //           }}
    //           uppercase={false}
    //           // disabled
    //           style={[styles.loginButton]}
    //         >
    //           <Text
    //             style={[
    //               //@ts-ignore
    //               fonts.semiBold,
    //               fontSize.p2,
    //               //@ts-ignore
    //               { color: colors.white, letterSpacing: 0 },
    //             ]}
    //           >
    //             Submit
    //           </Text>
    //         </Button>
    //       </LinearGradient>
    //     ) : (
    //       <View style={styles.linearGradient}>
    //         <Button
    //           uppercase={false}
    //           disabled
    //           style={[styles.loginButton, { backgroundColor: 'grey' }]}
    //         >
    //           <Text
    //             style={[
    //               //@ts-ignore
    //               fonts.semiBold,
    //               fontSize.p2,
    //               //@ts-ignore
    //               { color: colors.white, letterSpacing: 0 },
    //             ]}
    //           >
    //             Submit
    //           </Text>
    //         </Button>
    //       </View>
    //     )}
    //   </View>
    // </View>
    <View></View>
  );
};

const styles = EStyleSheet.create({
  container: {
    marginTop: '-10rem',
  },
  loginButton: {
    // marginTop: 84,
    // width: isWeb() ? '511rem' : '360rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  dropDownContainer: {
    height: '65rem',
    borderRadius: '6rem',
    backgroundColor: '#34353e',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconStyle: {
    color: '#9295a5',
    fontSize: '30rem',
    alignItems: 'center',
    marginRight: '10rem',
    marginTop: '6rem',
  },
  textStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
  },
  linearGradient: {
    // flex: 1,
    borderRadius: '5rem',
    marginTop: '25rem',
  },
  checkboxView: {
    width: '22rem',
    height: '22rem',
    borderRadius: '4rem',
    borderWidth: '2rem',
    borderColor: '#98a5ac',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '5rem',
    // backgroundColor: Colors.white,
  },
  readAndAgreedText: {
    fontSize: '14rem',
    lineHeight: '20rem',
    color: '#98a5ac',
    fontFamily: 'FiraSans-Regular',
    paddingRight: '5rem',
  },
  termsText: {
    fontSize: '14rem',
    lineHeight: '20rem',
    color: '#34aa54',
    fontFamily: 'FiraSans-Regular',
    //textDecorationLine: "underline"
  },
  formInputCode: {
    textAlignVertical: 'center', // This works only on mobile
    marginTop: '6rem',
    fontSize: '28rem',
    paddingVertical: 0,
  },
  formInputPhone: {
    fontSize: '28rem',
    paddingLeft: '10rem',
    marginTop: '6rem',
    color: '#fff',
    width: '100%',
    paddingVertical: 0,
  },
  formInput: {
    marginTop: '-15rem',
    marginBottom: '20rem',
    paddingLeft: '11rem',
    paddingTop: '5rem',
    height: '70rem',
    width: '100%',
    borderColor: '#3e454a',
    borderWidth: '1.5rem',
    borderRadius: '6rem',
  },
});

const mapStateToProps = ({}, props) => {
  // let id = props.route?.params?.id ?? '';
  // console.log('mapStateToProps', id, props.route?.params);
  // const invite = onBoardingOperations.getinviteById(id);
  // console.log('mapStateToProps invite', invite);
  // return {
  //   invite: invite,
  // };
};

const mapDispatchToProps = {
  // updateInvite: onBoardingOperations.updateInvite,
};

export default connect(mapStateToProps, mapDispatchToProps)(CreateFirm);
