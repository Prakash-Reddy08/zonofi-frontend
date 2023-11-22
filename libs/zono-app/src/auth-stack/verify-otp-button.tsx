import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import LinearGradient from 'react-native-linear-gradient';
import { ActivityIndicator } from 'react-native-paper';
import { Strings, ZONOAPPROUTES } from '../constants';
import {
  authenticate,
  dispatch,
  getCustomerInvite,
  getEmailOtp,
  getOtp,
  store,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';
import { AuthErrorState, AuthState } from '../types';
import _ from 'lodash';

interface VerifyOtpButtonProps {
  mfaStatus: boolean;
  error: AuthErrorState;
  setError: (val: AuthErrorState) => void;
  navigation: any;
  authState: AuthState;
  setAuthState: (val: AuthState) => void;
  onVerifyOtpSuccessCustomNavigation?: () => void;
  forPrincipalInvite: boolean;
}

export const VerifyOtpButton: React.FC<VerifyOtpButtonProps> = ({
  mfaStatus,
  error,
  setError,
  navigation,
  authState,
  setAuthState,
  onVerifyOtpSuccessCustomNavigation,
  forPrincipalInvite,
}) => {
  const { channel, inputValue, firstVerified, otp } = authState;

  const [verifyOtp, verifyUserResponse] = useVerifyOTPMutation();
  const [fetchWorkspaces, workspaces] = useLazyGetWorkspaceQuery();
  const customerInvite = useAppSelector(getCustomerInvite);
  const customerInviteIsMobile = customerInvite?.isMobile ?? true;

  const clearOtp = () => {
    setAuthState({ ...authState, otp: '' });
  };

  const onSubmit = () => {
    const payload = {
      mfaStatus: mfaStatus,
      otp: otp,
      authChannel: channel,
    };
    if (channel === 'mobile') {
      verifyOtp({ ...payload, mobile: `091${inputValue}`, forPrincipalInvite });
    } else {
      verifyOtp({ ...payload, email: inputValue, forPrincipalInvite });
    }
  };

  React.useEffect(() => {
    if (verifyUserResponse.isSuccess && verifyUserResponse.data) {
      const attemptsLeft = verifyUserResponse.data.attemptsLeft;
      const message = verifyUserResponse.data.message;
      const timeLeft = verifyUserResponse.data.timeLeft;
      const alertMessage = verifyUserResponse.data.alertMessage;
      const uom = verifyUserResponse.data.uom ?? 'minutes';
      if (message) {
        setError({
          ...error,
          disabled: false,
          errorMessage: `${message}\n${verifyUserResponse.data.loginAttemptsLeftmessage}`,
        });
        if (attemptsLeft === 0 && timeLeft) {
          clearOtp();
          setError({
            disabled: true,
            errorMessage: message,
            resendCode: false,
            locked: { timeLeft, uom },
          });
        }
      } else if (alertMessage) {
        setError({
          ...error,
          errorMessage: alertMessage,
        });
        clearOtp();
      } else {
        if (channel === 'email' && !customerInviteIsMobile) {
          navigation.navigate(ZONOAPPROUTES.CUSTOMER_MOBILE_ONBOARDING_SCREEN, {
            email: inputValue,
          });
        } else if (firstVerified || !mfaStatus) {
          fetchWorkspaces();
        } else {
          if (authState.channel === 'email') {
            setAuthState({
              firstVerified: true,
              channel: 'mobile',
              inputValue: verifyUserResponse?.data?.mobile,
              otp: getOtp(store.getState()),
            });
          } else {
            setAuthState({
              firstVerified: true,
              channel: 'email',
              inputValue: verifyUserResponse?.data?.email,
              otp: getEmailOtp(store.getState()),
            });
          }
        }
      }
    } else if (verifyUserResponse.isError && verifyUserResponse.error) {
      setError({
        ...error,
        disabled: false,
        // @ts-ignore
        errorMessage: verifyUserResponse.error?.data?.message,
      });
    }
  }, [verifyUserResponse]);

  React.useEffect(() => {
    if (workspaces.isSuccess && workspaces.data) {
      if (!_.isEmpty(workspaces.data)) {
        const workspace = workspaces.data[0];
        const linkedWorkSpaces = workspace?.principal?.filter(
          (x) => x.clientWorkspaceId === workspace.id
        );
        const isCfa = verifyUserResponse.data.inviteUserType === 'CFA';
        const isPrincipal =
          _.isEmpty(workspace) || (workspace.isSeller && !workspace.isBuyer);

        if (!_.isEmpty(linkedWorkSpaces)) {
          dispatch(
            updateSelectedPrincipal({
              customerName: linkedWorkSpaces[0].spaceName,
              id: linkedWorkSpaces[0].id,
              inviteId: linkedWorkSpaces[0].inviteId,
              principalWorkspaceId: linkedWorkSpaces[0].principalWorkspaceId,
              spaceName: linkedWorkSpaces[0].spaceName,
              workspaceId: linkedWorkSpaces[0].clientWorkspaceId,
              referenceNumber: 0,
              profilePic: linkedWorkSpaces[0].profilePic,
            })
          );
        }

        if (isCfa || isPrincipal) {
          navigation.navigate(ZONOAPPROUTES.LOGIN_SCREEN, {
            errorState: {
              errorString: 'Permission Restricted!',
            },
          });
        } else {
          if (!_.isUndefined(onVerifyOtpSuccessCustomNavigation)) {
            onVerifyOtpSuccessCustomNavigation();
          } else {
            dispatch(authenticate());
          }
        }
      }
    }
  }, [workspaces]);

  return (
    <TouchableOpacity
      onPress={onSubmit}
      disabled={error?.disabled}
      style={[
        globalStyles.alignSelfStretch,
        { opacity: error?.disabled ? 0.6 : 1 },
      ]}
    >
      <LinearGradient
        colors={[
          colors['lightTheme'].steelBlue,
          colors['lightTheme'].japaneseIndigo,
        ]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 1 }}
        style={[
          globalStyles.alignItemsCenter,
          globalStyles.borderRd8,
          globalStyles.pV16,
        ]}
      >
        {verifyUserResponse.isLoading || workspaces.isFetching ? (
          <ActivityIndicator
            size={'small'}
            color={colors['lightTheme'].white}
          />
        ) : (
          <Text
            style={[
              globalStyles.poppinBold16,
              { color: colors['lightTheme'].textTertiary },
            ]}
          >
            {mfaStatus
              ? firstVerified
                ? Strings.LOG_IN
                : Strings.CONTINUE
              : Strings.VERIFY_OTP}
          </Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};
