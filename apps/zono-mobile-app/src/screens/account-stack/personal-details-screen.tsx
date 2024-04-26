import React, { useEffect } from 'react';
import { SafeAreaView, Text, View } from 'react-native';
import {
  AccountDetailsFieldErrors,
  AccountDetailsStatus,
  ActionsHeader,
  AnimatedTextInput,
  AnimatedTextInputRef,
  InputField,
  InputKeyboardType,
  Strings,
  Toast,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { AccountStackNavProps } from '../../navigation';
import {
  ErrorVariants,
  dispatch,
  getSelectedPrincipal,
  getUserData,
  hideToast,
  showToast,
  updateUser,
  useAppSelector,
  useLazyGetUserV2Query,
  useUpdateUserMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

export const PersonalDetailsScreen: React.FC<
  AccountStackNavProps<'PersonalDetailsScreen'>
> = ({ navigation }) => {
  const [fetchUser, userDetails] = useLazyGetUserV2Query();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const inputRef = React.useRef<AnimatedTextInputRef>();
  const [updateUserToServer, updateUserResponse] = useUpdateUserMutation();
  const userData = useAppSelector(getUserData);
  const [name, setName] = React.useState('');
  const [errorMessage, setErrorMessage] = React.useState('');

  const nonEditableFields = [Strings.MOBILE_NUM, Strings.EMAIL_ID];

  React.useEffect(() => {
    fetchUser({
      includeCFA: true,
      sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
    });
  }, []);

  const inputOptions = [
    { label: Strings.FULL_NAME, value: userDetails.data?.firstName ?? '' },
    {
      label: Strings.MOBILE_NUM,
      value: userDetails.data?.inviteDetails?.phone
        ? `+${userDetails.data?.inviteDetails?.phone.slice(1)}`
        : '',
    },
    { label: Strings.EMAIL_ID, value: userDetails?.data?.email ?? '' },
  ];

  const isValidate = () => {
    if (isEmpty(name)) {
      return setErrorMessage(AccountDetailsFieldErrors.EMPTY_NAME);
    } else {
      return true;
    }
  };

  useEffect(() => {
    setName(userDetails.data?.firstName);
    if (updateUserResponse?.isSuccess && userDetails?.isSuccess) {
      const tempUserData = {
        ...userData,
        firstName: userDetails.data?.firstName || '',
      };
      dispatch(updateUser(tempUserData));
      dispatch(
        showToast({
          canDisplay: true,
          responseStatus: '',
          message: AccountDetailsStatus.UPDATE_SUCCESS,
          type: ErrorVariants.SUCCESS,
        })
      );
      setTimeout(() => {
        dispatch(hideToast());
      }, 2000);
    }
  }, [userDetails]);

  useEffect(() => {
    if (updateUserResponse?.isSuccess) {
      fetchUser({
        includeCFA: true,
        sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
      });
    }
  }, [updateUserResponse?.isSuccess]);

  const saveUserProfile = async () => {
    const userObj = {
      email: userDetails?.data?.email,
      firstName: name,
      contentType: '',
    };
    if (isValidate()) {
      updateUserToServer(userObj);
    }
  };

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.PERSONAL_DETAILS}
        onGoBack={() => navigation.goBack()}
        showCheckIcon={true}
        onCheckIconClick={() => saveUserProfile()}
      />
      <View
        style={[
          globalStyles.mH16,
          globalStyles.mT20,
          globalStyles.borderRd8,
          globalStyles.shadowLight,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {inputOptions.map((option, index) => (
          <>
            <View style={[globalStyles.p20, globalStyles.pB10]}>
              <AnimatedTextInput
                ref={inputRef}
                editable={!nonEditableFields?.includes(option.label)}
                value={option.value}
                label={option.label}
                onChangeText={(text) => {
                  setName(text);
                  text && setErrorMessage('');
                }}
                containerStyle={[globalStyles.width100]}
                keyboardType={InputKeyboardType.EMAIL}
              />
            </View>
            {errorMessage && option?.label === Strings.FULL_NAME && (
              <View style={[globalStyles.pH20]}>
                <Text
                  style={[
                    { color: colors['lightTheme'].danger },
                    globalStyles.ttHovesMedium14,
                  ]}
                >
                  {errorMessage}
                </Text>
              </View>
            )}
            {option?.label === Strings.MOBILE_NUM && (
              <View style={[globalStyles.pH20]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].textSecondaryGRey },
                  ]}
                >
                  {Strings.NON_EDITABLE.replace('X', Strings.MOBILE)}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].textSecondaryGRey },
                  ]}
                >
                  {Strings.SUPPORT_REACH_QUERIES}
                </Text>
              </View>
            )}
            {option?.label === Strings.EMAIL_ID && (
              <View style={[globalStyles.pH20, globalStyles.pB30]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].textSecondaryGRey },
                  ]}
                >
                  {Strings.NON_EDITABLE.replace('X', Strings.EMAIL)}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].textSecondaryGRey },
                  ]}
                >
                  {Strings.SUPPORT_REACH_QUERIES}
                </Text>
              </View>
            )}
            <Toast position={{ top: -35 }} />
          </>
        ))}
      </View>
    </SafeAreaView>
  );
};
