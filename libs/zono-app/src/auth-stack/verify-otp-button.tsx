import React, { useEffect } from 'react';
import { Strings, ZONOAPPROUTES } from '../constants';
import {
  authenticate,
  dispatch,
  getCustomerInvite,
  getEmailOtp,
  getOtp,
  store,
  useAppSelector,
  useLazyGetAllAssignedCustomersQuery,
  useLazyGetWorkspaceQuery,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';
import {
  AnimatedTextInputRef,
  AuthErrorState,
  AuthState,
  InputKeyboardType,
  InviteUserType,
} from '../types';
import _ from 'lodash';
import {
  AnimatedTextInput,
  BottomSheetModalWrapper,
  CustomText,
  GradientButton,
  PrincipleInfoModal,
} from '../common';
import { colors, globalStyles } from '../styles';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Keyboard,
  ScrollView,
} from 'react-native';
import { PNGS, SVGS } from '../assets';
import Icon from 'react-native-easy-icon';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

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
  const [fetchAllAssignedCustomer] = useLazyGetAllAssignedCustomersQuery();

  const [fetchWorkspaces, workspaces] = useLazyGetWorkspaceQuery();
  const customerInvite = useAppSelector(getCustomerInvite);
  const customerInviteIsMobile = customerInvite?.isMobile ?? true;

  const principleInviteRef = React.useRef<BottomSheetModal>(null);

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
      verifyOtp({
        ...payload,
        mobile: inputValue,
        forPrincipalInvite,
        fcmEnabled: true,
      });
    } else {
      verifyOtp({
        ...payload,
        email: inputValue,
        forPrincipalInvite,
        fcmEnabled: true,
      });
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
        } else if (authState.channelNotAvailable !== 'none') {
          navigation.navigate(ZONOAPPROUTES.ADD_AUTH_CHANNEL_SCREEN, {
            channel: authState.channelNotAvailable,
            existingContact:
              authState.channel === 'email'
                ? verifyUserResponse?.data?.email
                : verifyUserResponse?.data?.mobile,
          });
        } else {
          if (authState.channel === 'email') {
            setAuthState({
              firstVerified: true,
              channel: 'mobile',
              inputValue: verifyUserResponse?.data?.mobile,
              otp: getOtp(store.getState()),
              channelNotAvailable: authState.channelNotAvailable,
            });
          } else {
            setAuthState({
              firstVerified: true,
              channel: 'email',
              inputValue: verifyUserResponse?.data?.email,
              otp: getEmailOtp(store.getState()),
              channelNotAvailable: authState.channelNotAvailable,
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
        const isCfa =
          verifyUserResponse.data.inviteUserType === InviteUserType.CFA;
        const isPrincipal =
          _.isEmpty(workspace) || (workspace.isSeller && !workspace.isBuyer);

        const isSalesGuy =
          verifyUserResponse.data.inviteUserType === InviteUserType.SALES;

        if (isSalesGuy) {
          // to store data related to sale's assigned cutomers in redux for home screen charts
          fetchAllAssignedCustomer({
            teamMemberId: verifyUserResponse.data.inviteId,
            workspaceId: verifyUserResponse.data.workspaceId,
          });
        }

        if ((isCfa || isPrincipal) && !isSalesGuy) {
          navigation.navigate(ZONOAPPROUTES.LOGIN_SCREEN, {
            errorState: {
              errorMessage: 'Permission Restricted!',
            },
          });
        } else {
          if (!_.isUndefined(onVerifyOtpSuccessCustomNavigation)) {
            onVerifyOtpSuccessCustomNavigation();
          } else {
            dispatch(authenticate());
          }
        }
      } else if (_.isEmpty(workspaces.data)) {
        navigation.navigate(ZONOAPPROUTES.PRINCIPLE_INVITE_SCREEN);
        // principleInviteRef.current?.present();
      }
    }
  }, [workspaces]);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardSelected(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardSelected(false);
      }
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const snapPoints = React.useMemo(() => ['75%'], []);
  const aftersnapPoints = React.useMemo(() => ['100%'], []);
  const [inputText, setInputText] = React.useState('');
  const inputRef = React.useRef<AnimatedTextInputRef>();
  const scrollViewRef = React.useRef<KeyboardAwareScrollView>(null);
  const [keyboardSelected, setKeyboardSelected] = React.useState(false);

  const handleKeyboardDidShow = () => {
    scrollViewRef.current?.scrollToEnd(true);
  };

  return (
    <>
      <GradientButton
        onPress={onSubmit}
        text={mfaStatus && !firstVerified ? Strings.CONTINUE : Strings.LOG_IN}
        isLoading={verifyUserResponse.isLoading || workspaces.isFetching}
        disabled={error?.disabled}
        gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
      />

      <BottomSheetModalWrapper
        ref={principleInviteRef}
        snapPoints={keyboardSelected ? aftersnapPoints : snapPoints}
        enablePanDownToClose={false}
        onBackdropPress={() => principleInviteRef.current?.close()}
        handleStyle={[
          globalStyles.borderRdTop16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
        handleIndicatorStyle={{ width: 0 }}
      >
        <KeyboardAwareScrollView
          ref={scrollViewRef}
          onKeyboardDidShow={handleKeyboardDidShow}
          keyboardShouldPersistTaps={'handled'}
          enableOnAndroid={true}
        >
          <BottomSheetView style={[globalStyles.flex1]}>
            <View
              style={[
                globalStyles.flex1,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <View
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.pH20,
                ]}
              >
                <View
                  style={[
                    globalStyles.flex1,
                    globalStyles.alignItemsCenter,
                    globalStyles.mL20,
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold18,
                      { color: colors['lightTheme'].secondaryBlack },
                    ]}
                  >
                    {Strings.CONECT_SELLER}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => principleInviteRef.current?.close()}
                >
                  <Icon
                    type="antdesign"
                    name="close"
                    color={'#808285'}
                    size={28}
                  />
                </TouchableOpacity>
              </View>
              <View style={[globalStyles.pH60, globalStyles.mT4]}>
                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    {
                      color: colors['lightTheme'].darkGrey,
                      textAlign: 'center',
                    },
                  ]}
                >
                  {Strings.NEW_CONNECTION_REQUEST}
                </Text>
              </View>

              <View
                style={[
                  globalStyles.width100,
                  globalStyles.flexRowAlCenterJcCenter,
                  globalStyles.pV16,
                  globalStyles.mV23,
                  { backgroundColor: colors['lightTheme'].silverGray },
                ]}
              >
                <SVGS.HorizontalLogo height={30} width={88} />
                <View
                  style={{
                    alignItems: 'center',
                    width: 1,
                    height: 30,
                    backgroundColor: '#DFE0E0',
                    marginHorizontal: 12,
                  }}
                />
                <Image
                  source={PNGS.PrincipleDemo}
                  style={{ width: 88, height: 36 }}
                />
              </View>
              <View style={[globalStyles.pH28]}>
                <CustomText
                  titleText={Strings.CUSTOMER_CODE}
                  valueText={'SSPL338482944'}
                />
                <CustomText
                  titleText={Strings.FIRST_NAME}
                  valueText={'Suruchi Foods'}
                />
                <CustomText
                  titleText={Strings.CONNECT_NOW}
                  valueText={'Ankit Kumar'}
                />
                <CustomText
                  titleText={Strings.MOBILE_NUMBER}
                  valueText={'+91 83432 48234'}
                />
              </View>

              <AnimatedTextInput
                ref={inputRef}
                value={''}
                label={Strings.GST_OPTIONAL}
                onChangeText={(text) => {}}
                onValidate={(valid) => {}}
                maxLength={16}
                prefix={''}
                containerStyle={[
                  globalStyles.width86,
                  globalStyles.mB8,
                  { alignSelf: 'center' },
                ]}
                setInputText={setInputText}
                keyboardType={InputKeyboardType.EMAIL}
                disabled={error?.disabled}
              />

              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  globalStyles.mV16,
                  {
                    color: colors['lightTheme'].darkGrey,
                    textAlign: 'center',
                  },
                ]}
              >
                {Strings.CLICK_TO_AGREE}
              </Text>

              <GradientButton
                onPress={() => {}}
                text={'Connect Now'}
                isLoading={false}
                gradientColor={Object.values(
                  colors['lightTheme'].secondaryGradient
                )}
                containerStyle={[
                  globalStyles.borderRd10,
                  globalStyles.pV16,
                  globalStyles.alCentJcCenter,
                  globalStyles.mH16,
                ]}
              />

              <TouchableOpacity>
                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    globalStyles.mV14,
                    {
                      color: colors['lightTheme'].brandiesBlue,
                      textAlign: 'center',
                      textDecorationLine: 'underline',
                    },
                  ]}
                >
                  {Strings.LET_ME}
                </Text>
              </TouchableOpacity>
            </View>
          </BottomSheetView>
        </KeyboardAwareScrollView>
      </BottomSheetModalWrapper>
    </>
  );
};
