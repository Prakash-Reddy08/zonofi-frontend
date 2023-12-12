import React, { useEffect, useContext } from 'react';
import {
  getUserData,
  useAppSelector,
  useLazyGetUserV2Query,
  getLinkedWorkspaces,
  getWorkspace,
  getSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { useTheme } from 'react-native-paper';
import { ThemeContext, fontConfig } from '@zonofi/shared';
import { View, Text } from 'react-native';
import FloatingTextInput from '../FloatingTextInput';
import { Profile } from './Profile';
import EStyleSheet from 'react-native-extended-stylesheet';
import { ErrorMessage } from './ErrroMessage';
import { AddressErrorMsg } from './FirmAddress';
import _ from 'lodash';

export interface UserDetails {
  username: string;
  emailId: string;
  contentType?: string;
}

interface UserProfileProps {
  setIsSaveActive: React.Dispatch<React.SetStateAction<boolean>>;
  userDetails: UserDetails;
  setUserDetails: React.Dispatch<React.SetStateAction<UserDetails>>;
  setModal: React.Dispatch<React.SetStateAction<boolean>>;
  addressErrorMsg: AddressErrorMsg;
  setAddressErrorMsg: React.Dispatch<React.SetStateAction<AddressErrorMsg>>;
  screenWidth: number;
}

export const UserProfile: React.FC<UserProfileProps> = ({
  setIsSaveActive,
  userDetails,
  setUserDetails,
  setModal,
  addressErrorMsg,
  setAddressErrorMsg,
  screenWidth,
}) => {
  const userData = useAppSelector(getUserData);
  const [fetchUser, userDetailsResponse] = useLazyGetUserV2Query();
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const workspaceData = useAppSelector(getWorkspace);

  const loggedInUserType = useGetLoggedInUserType();
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );

  const theme2 = useTheme() as any;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const sellerId = ['principal', 'cfa'].includes(loggedInUserType)
    ? workspaceData?.id
    : linkedWorkspace?.principalWorkspaceId;

  const isEmailDisabled =
    (_.isEmpty(userData.email) || addressErrorMsg?.emailId.isShow) &&
    userDetailsResponse?.data &&
    userDetailsResponse?.isSuccess
      ? false
      : true;

  React.useEffect(() => {
    fetchUser({
      includeCFA: true,
      sellerWorkspaceId: sellerId,
    });
  }, []);

  React.useEffect(() => {
    if (userDetailsResponse?.data && userDetailsResponse?.isSuccess) {
      setUserDetails({
        username: userDetailsResponse?.data?.firstName,
        emailId:
          userDetailsResponse?.data?.email ??
          userDetailsResponse?.data?.inviteDetails?.inviteDetails?.email ??
          '',
      });
    }
  }, [userDetailsResponse]);

  return (
    <>
      <Text
        style={[
          {
            fontSize: 16,
            color: theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            marginTop: 20,
          },
        ]}
      >
        Personal Details
      </Text>
      <View style={styles.modalContent}>
        <Profile
          userData={userData}
          setDetails={setUserDetails}
          details={userDetails}
          setIsSaveActive={setIsSaveActive}
          setModal={setModal}
        />
        <View
          style={{
            flexDirection: 'row',
            marginTop: 12,
            flexWrap: 'wrap',
            width: '100%',
          }}
        >
          <View
            style={{ flexDirection: 'column', minHeight: 78, maxHeight: 78 }}
          >
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                theme2.fonts.regular,
                {
                  borderColor: theme.input.border,
                  marginBottom: addressErrorMsg?.userName.isShow ? 0 : 20,
                },
              ]}
              placeholderTextstyle={[
                theme2.fonts.regular,
                styles.placeholderTextstyle,
                { color: theme.input.placeHolder },
              ]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                fontConfig.default.segoeRegular,
                { color: theme.text.primary },
              ]}
              title="Full Name*"
              value={userDetails.username}
              onChangeText={(v) => {
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  userName: { isShow: false, msg: '' },
                });
                const s = v.replace(/[^a-zA-Z\s]/g, '');
                setIsSaveActive(true);
                setUserDetails({
                  ...userDetails,
                  username: s,
                });
              }}
            />

            <ErrorMessage
              message={addressErrorMsg?.userName.msg}
              isShow={addressErrorMsg?.userName.isShow}
            />
          </View>

          <View style={{ flexDirection: 'column' }}>
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                theme2.fonts.regular,
                { borderColor: theme.input.border, marginBottom: 0 },
              ]}
              placeholderTextstyle={[
                theme2.fonts.regular,
                styles.placeholderTextstyle,
                { color: '#BFC0C2' },
              ]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                fontConfig.default.segoeRegular,
                { color: '#BFC0C2', paddingTop: 8 },
              ]}
              title="Mobile Number"
              isMobileNumber
              countryCode={userData?.mobile.slice(
                0,
                userData?.mobile.length - 10
              )}
              // onChangeCountryCode={v => v}
              value={userData?.mobile.slice(3)}
              disabled={true}
              editable={false}
              onChangeText={(v) => v}
            />
            <Text
              style={{
                color: theme.enableEdit ? theme.input.label : '#808285',
                fontSize: 12,
                fontFamily: theme.fontConfig.regular.fontFamily,
                marginTop: 0,
                marginLeft: 16,
              }}
            >
              This mobile is used for login
            </Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', minHeight: 76, maxHeight: 76 }}>
          <View style={{ flexDirection: 'column' }}>
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                theme2.fonts.regular,
                {
                  borderColor: theme.input.border,
                  marginBottom: 0,
                  marginTop: screenWidth <= 1017 ? 13 : undefined,
                },
              ]}
              placeholderTextstyle={[
                theme2.fonts.regular,
                styles.placeholderTextstyle,
                {
                  color: isEmailDisabled ? '#BFC0C2' : theme.input.placeHolder,
                },
              ]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                fontConfig.default.segoeRegular,
                { color: isEmailDisabled ? '#BFC0C2' : theme.text.primary },
              ]}
              setErrorMessage={(val) => {
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  emailId: { isShow: true, msg: val },
                });
              }}
              isEmail
              title="Email Id*"
              disabled={isEmailDisabled}
              editable={!isEmailDisabled}
              value={userDetails.emailId}
              onChangeText={(v) => {
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  emailId: { isShow: false, msg: '' },
                });
                setUserDetails({ ...userDetails, emailId: v });
              }}
            />
            {addressErrorMsg?.emailId.isShow ? (
              <ErrorMessage
                message={addressErrorMsg?.emailId.msg}
                isShow={addressErrorMsg?.emailId.isShow}
              />
            ) : (
              <Text
                style={{
                  color: theme.enableEdit ? theme.input.label : '#808285',
                  fontSize: 12,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  marginTop: 0,
                  marginLeft: 16,
                }}
              >
                This email is used for login
              </Text>
            )}
          </View>
        </View>
      </View>
      <View
        style={{
          width: '100%',
          height: 1,
          marginVertical: 20,
          backgroundColor: theme.enableEdit
            ? 'rgb(41, 41, 51)'
            : theme.filter.divider,
        }}
      />
    </>
  );
};

export default UserProfile;

const styles = EStyleSheet.create({
  modalContent: {
    marginRight: 'auto',
    marginTop: 8,
    width: '99%',
    borderRadius: 4,
    position: 'relative',
    zIndex: 0,
  },
  inputContainerStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 50,
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginBottom: 25,
    marginRight: 15,
    width: '400rem',
    zIndex: -1,
  },
  textInputStyle: {
    fontSize: '16rem',
    paddingVertical: 0,
    paddingLeft: '15rem',
  },
  linearGradient: {
    width: '363rem',
    borderRadius: '5rem',
    marginTop: '41rem',
    marginBottom: '18rem',
    justifyContent: 'center',
    marginHorizontal: '30rem',
    alignSelf: 'center',
  },
  linearGradientSaveWeb: {
    width: 363,
    borderRadius: 6,
  },
  linearGradientSave: {
    width: 363,
    borderRadius: 6,
    marginTop: 'auto',
    marginBottom: 'auto',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  saveView: {
    marginTop: 'auto',
    height: 96,
    backgroundColor: '#21222b',
  },
  button: {
    width: '363rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  placeholderTextstyle: {
    marginTop: -18,
    paddingHorizontal: 3,
  },
});
