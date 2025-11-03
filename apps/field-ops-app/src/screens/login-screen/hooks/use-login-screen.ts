import {
  authenticate,
  dispatch,
  getEmailOtp,
  getOtp,
  onAuthSuccess,
  OnGuestUserAuthenticated,
  updateUserRoles,
  useAppSelector,
  UserData,
  useResendOTPMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
} from '@zonofi/zono-money-store';

export const useLoginScreen = () => {
  const emailOtp = useAppSelector(getEmailOtp);
  const mobileOtp = useAppSelector(getOtp);

  const [sendOTPApiReq, sendOTPApiRes] = useSendOTPMutation();
  const [resendOTPApiReq, resendOTPApiRes] = useResendOTPMutation();
  const [verifyOTPApiReq, verifyOTPApiRes] = useVerifyOTPMutation();

  const dispatchAuthenticate = (val: UserData) => {
    dispatch(onAuthSuccess(val));
    dispatch(authenticate());
  };

  const dispatchGuestUser = (val: string) => {
    dispatch(OnGuestUserAuthenticated(val));
  };

  const dispatchUserRoles = (val: string[]) => {
    dispatch(updateUserRoles(val));
  };

  return {
    emailOtp,
    dispatchAuthenticate,
    dispatchGuestUser,
    dispatchUserRoles,
    mobileOtp,
    resendOTPApiRes,
    resendOTPApiReq,
    sendOTPApiRes,
    sendOTPApiReq,
    verifyOTPApiRes,
    verifyOTPApiReq,
  };
};
