export type AuthStackParamList = {
  SplashScreen: undefined;
  OtpScreen: {
    otp: string;
    mobileNumber: string;
  };
  LoginScreen: undefined;
  OneTimePasswordLockScreen: undefined;
  MobileNumberChangeScreen: undefined;
};
