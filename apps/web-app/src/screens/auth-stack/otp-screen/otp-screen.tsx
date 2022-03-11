import { LoginForm, OtpCardForm } from '@zonofi/auth-stack';
import { colors, ZonoLogo } from '@zonofi/design-system';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  Navigate,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { getLastLinkClicked, getOtp, store } from '@zonofi/store';
import { WEBROUTES, searchParams as sp } from '@zonofi/helpers';

interface OtpScreenProps {}

export const OtpScreen: React.FC<OtpScreenProps> = () => {
  const params = useParams();
  const [searchParams] = useSearchParams()
  const navigate = useNavigate();
  const [otpCode, setOtpCode] = React.useState('')
  const { mobileNumber } = params;
  const otp = getOtp(store.getState());
  const lastLinkedClicked = getLastLinkClicked(store.getState());
  const isInvited = searchParams.get(sp.INVITED_CHECK)
  const navigateToLoginScreen = () => {
    navigate(WEBROUTES.LOGIN_SCREEN);
  };
  const navigateToOtpLockScreen = () => {
    navigate(`${WEBROUTES.OTP_LOCK_SCREEN}`)
  }
  const navigateToVendorInvoiceListOrHomeScreen = () => {
    if (
      lastLinkedClicked.inviteId &&
      lastLinkedClicked.path === WEBROUTES.CUSTOMER_INVITE_LOADING_SCREEN
    ) {
      navigate(WEBROUTES.VENDOR_SCREEN);
    } else {
      //HOMESCREEN
    }
  };

  React.useEffect(() => {
    if(otp){
      setOtpCode(otp)
    }
  }, [otp])
  

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', height: hp(100) }}
    >
      <ZonoLogo align="row" />
      <OtpCardForm
        mobileNumber={mobileNumber ? mobileNumber : ''}
        navigateToLoginScreen={() => {
          navigateToLoginScreen();
        }}
        otpCode={otpCode}
        isInvited={isInvited}
        navigateToVendorInvoiceListOrHomeScreen={() => {
          navigateToVendorInvoiceListOrHomeScreen();
        }}
        navigateToOtpLockScreen={navigateToOtpLockScreen}
      />
    </LinearGradient>
  );
};
