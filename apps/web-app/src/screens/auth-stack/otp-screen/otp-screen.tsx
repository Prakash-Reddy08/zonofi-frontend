import { OtpCardForm } from '@zonofi/zono-money-auth-stack';
import {
  LinearBackgroundWrapper,
  ZonoLogo,
} from '@zonofi/zono-money-design-system';
import React from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { getLastLinkClicked, getOtp, store } from '@zonofi/zono-money-store';
import { WEBROUTES, searchParams as sp } from '@zonofi/zono-money-helpers';
import { useAppSelector } from '@zonofi/zono-money-helpers';

interface OtpScreenProps {}

export const OtpScreen: React.FC<OtpScreenProps> = () => {
  const params = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [otpCode, setOtpCode] = React.useState('');
  const { mobileNumber } = params;
  const otp = useAppSelector((state) => getOtp(state));
  const lastLinkedClicked = getLastLinkClicked(store.getState());
  const isInvited = searchParams.get(sp.INVITED_CHECK);
  const navigateToMobileNumberChangeScreen = () => {
    navigate(WEBROUTES.MOBILE_NUMBER_CHANGE);
  };
  const navigateToOtpLockScreen = () => {
    navigate(`${WEBROUTES.OTP_LOCK_SCREEN}`);
  };
  const navigateToVendorInvoiceListOrHomeScreen = () => {
    if (
      lastLinkedClicked.inviteId &&
      lastLinkedClicked.path === WEBROUTES.CUSTOMER_INVITE_LOADING_SCREEN
    ) {
      navigate(WEBROUTES.VENDOR_SCREEN);
    } else {
      //HOMESCREEN
      navigate(WEBROUTES.HOME_SCREEN);
    }
  };

  React.useEffect(() => {
    if (otp) {
      setOtpCode(otp);
    }
  }, [otp]);

  return (
    <LinearBackgroundWrapper headerShown={false}>
      <ZonoLogo align="row" />
      <OtpCardForm
        mobileNumber={mobileNumber ? mobileNumber : ''}
        navigateToMobileNumberChangeScreen={navigateToMobileNumberChangeScreen}
        otpCode={otpCode}
        isInvited={isInvited}
        navigateToVendorInvoiceListOrHomeScreen={
          navigateToVendorInvoiceListOrHomeScreen
        }
        navigateToOtpLockScreen={navigateToOtpLockScreen}
      />
    </LinearBackgroundWrapper>
  );
};
