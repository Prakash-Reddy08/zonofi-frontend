import React, { useContext, useState } from 'react';
import {
  getUserData,
  useAppSelector,
  useLazyGetUserV2Query,
  getLinkedWorkspaces,
  getWorkspace,
  getSelectedPrincipal,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, fontConfig } from '@zonofi/shared';
import { View, Text } from 'react-native';
import FloatingTextInput from '../FloatingTextInput';
import { Profile } from './Profile';
import EStyleSheet from 'react-native-extended-stylesheet';
import { ErrorMessage } from './ErrroMessage';
import { AddressErrorMsg } from './FirmAddress';
import _ from 'lodash';
// import { InputText } from '@zonofi/shared';
// import { InputText } from '../../../../../ui-components/src/lib/Inputs/InputText'
import { ZoInputText } from '@zonofi/zo-components';
import { SVGS } from '../Assets';

export interface UserDetails {
  username: string;
  emailId: string;
  contentType?: string;
}

const getImageIcon = (src: string, marginLeft?: string, marginRight?: string, size?: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={size || '20px'}
      height={size || '20px'}
      style={{ marginLeft: marginLeft || '0px', marginRight: marginRight || '0px' }}
    />
  );
};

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

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isFocused, setIsFocused] = useState(false);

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
            fontSize: 20,
            color: theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            marginTop: 24,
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
            gap: 16,
          }}
        >
          <View
            style={{ flexDirection: 'column', width: '50%', maxWidth: 400 }}
          >
            {/* <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                {
                  borderColor: theme.input.border,
                  marginBottom: addressErrorMsg?.userName.isShow ? 0 : 20,
                },
              ]}
              placeholderTextstyle={[
                styles.placeholderTextstyle,
                { color: theme.input.placeHolder },
              ]}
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
            /> */}

            <View style={{ flexDirection: 'column' }}>
              <ZoInputText
                name="fullname"
                title="Seller Name"
                value={userDetails.username}
                placeholder="Seller Name"
                required={true}
                // startAdornment={getImageIcon(SVGS.InputPlaceHolder)}
                // endAdornment={getImageIcon(SVGS.InputPlaceHolder)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                inputFieldProps={{
                  onChange: (e) => {
                    const newValue = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                    setIsSaveActive(true);
                    setUserDetails({
                      ...userDetails,
                      username: newValue,
                    });
                  },
                }}
              // helperText='Help text'
              // showIcon={true}
              />
              <ErrorMessage
                message={addressErrorMsg?.userName.msg}
                isShow={addressErrorMsg?.userName.isShow}
              />
            </View>
          </View>

          <View
            style={{ flexDirection: 'column', width: '50%', maxWidth: 400 }}
          >
            {/* <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                { borderColor: theme.input.border, marginBottom: 0 },
              ]}
              placeholderTextstyle={[
                styles.placeholderTextstyle,
                { color: '#BFC0C2' },
              ]}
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
            </Text> */}
            {/* Main input field for the mobile number */}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <ZoInputText
                name="mobileNumber"
                title="Mobile Number"
                value={userData?.mobile.slice(3)}
                placeholder="Mobile Number"
                startAdornment={
                  <span className='m_country_code'>
                    +{userData?.mobile.slice(1, userData?.mobile.length - 10)}
                  </span>
                }
                editable={false}
                disabled={true}
                inputFieldProps={{
                  onChange: () => { }, // No-op function since input is disabled
                }}
                onBlur={() => { }}
                helperText="This mobile is used for login"
                showIcon={false}
              />
            </View>
          </View>
          <View
            style={{ flexDirection: 'column', width: '50%', maxWidth: 400 }}
          >
            {/* <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                {
                  borderColor: theme.input.border,
                  marginBottom: 0,
                  marginTop: screenWidth <= 1017 ? 13 : undefined,
                },
              ]}
              placeholderTextstyle={[
                styles.placeholderTextstyle,
                {
                  color: isEmailDisabled ? '#BFC0C2' : theme.input.placeHolder,
                },
              ]}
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
            )} */}
            <ZoInputText
              name="emailId"
              title="Email Id"
              value={userDetails.emailId}
              placeholder="Email Id"
              required={true}
              disabled={isEmailDisabled}
              editable={!isEmailDisabled}
              inputFieldProps={{
                onChange: (e) => {
                  const newValue = e.target.value;
                  setAddressErrorMsg({
                    ...addressErrorMsg,
                    emailId: { isShow: false, msg: '' },
                  });
                  setUserDetails({ ...userDetails, emailId: newValue });
                },
              }}
              helperText={
                addressErrorMsg?.emailId.isShow
                  ? addressErrorMsg.emailId.msg
                  : 'This email is used for login'
              }
              showIcon={false} // Assuming no icon for email field
              error={addressErrorMsg?.emailId.isShow} // Display error state if needed
              onBlur={function (val: string): void {
                throw new Error('Function not implemented.');
              }}
            />

            {addressErrorMsg?.emailId.isShow && (
              <ErrorMessage
                message={addressErrorMsg.emailId.msg}
                isShow={addressErrorMsg.emailId.isShow}
              />
            )}
          </View>
        </View>
      </View>
      {/* <View
        style={{
          width: '100%',
          height: 1,
          marginVertical: 20,
          backgroundColor: theme.enableEdit
            ? 'rgb(41, 41, 51)'
            : theme.filter.divider,
        }}
      /> */}
      {/* <div className='myaccount_form'>
        <div style={{ width: '100%', maxWidth: 816, paddingBottom: 20, }}>
          <div style={{ display: 'flex', flexFlow: 'wrap', gap: '16px', }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4', flexShrink: 0, width: 400, }}>
              <InputText
              name={'fullname'}
              title='Full Name'
              onFocus={() => setIsFocused(true)} // Highlight on focus
              onBlur={() => setIsFocused(false)} // Remove highlight on blur
              value='userDetails.username'
              placeholder="Full Name"
              startAdornment={getImageIcon(SVGS.InputPlaceHolder)}
              endAdornment={getImageIcon(SVGS.InputPlaceHolder)}
              inputFieldProps={{
                style: {
                  ...theme.fontConfig.regular,
                  fontSize: '16px',
                  color: '#091E42',
                  padding: '4px 8px',
                  height: '32px',
                  // border: `1px solid ${isFocused ? '#3498db' : '#D9D9D9'}`, // Change border color based on focus
                  outline: 'none', // Prevent default outline
                  borderRadius: 6,
                  zIndex: 99,
                },
                // onChange: (e) => {
                //   onChange('userDetails', e.target.value);
                // },
              }}
              textFeildStyleProps={{
                // height: '60px',
              }}
            // helperText='Help Text'
            />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4', flexShrink: 0, width: 400, }}>
              <InputText
                name={'mobilenumber'}
                title='Mobile Number'
                onFocus={() => setIsFocused(true)} // Highlight on focus
                onBlur={() => setIsFocused(false)} // Remove highlight on blur
                // value='FirstName'
                placeholder="Mobile Number"
                startAdornment={getImageIcon(SVGS.InputPlaceHolder)}
                endAdornment={getImageIcon(SVGS.InputPlaceHolder)}
                inputFieldProps={{
                  // style: {
                  //   ...theme.fontConfig.regular,
                  //   fontSize: '16px',
                  //   color: '#091E42',
                  //   padding: '4px 8px',
                  //   height: '32px',
                  //   // border: `1px solid ${isFocused ? '#3498db' : '#D9D9D9'}`, // Change border color based on focus
                  //   outline: 'none', // Prevent default outline
                  //   borderRadius: 6,
                  //   zIndex: 99,
                  // },
                  // onChange: (e) => {
                  //   onChange('awbLrDocketNumber', e.target.value);
                  // },
                }}
                textFeildStyleProps={{
                  // height: '60px',
                }}
              // helperText='Help Text'
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4', flexShrink: 0, width: 400, }}>
              <InputText
                name={'emailid'}
                title='Email ID'
                onFocus={() => setIsFocused(true)} // Highlight on focus
                onBlur={() => setIsFocused(false)} // Remove highlight on blur
                // value='FirstName'
                placeholder="Email ID"
                startAdornment={getImageIcon(SVGS.InputPlaceHolder)}
                endAdornment={getImageIcon(SVGS.InputPlaceHolder)}
                inputFieldProps={{
                  // style: {
                  //   ...theme.fontConfig.regular,
                  //   fontSize: '16px',
                  //   color: '#091E42',
                  //   padding: '4px 8px',
                  //   height: '32px',
                  //   // border: `1px solid ${isFocused ? '#3498db' : '#D9D9D9'}`, // Change border color based on focus
                  //   outline: 'none', // Prevent default outline
                  //   borderRadius: 6,
                  //   zIndex: 99,
                  // },
                  // onChange: (e) => {
                  //   onChange('awbLrDocketNumber', e.target.value);
                  // },
                }}
                textFeildStyleProps={{
                  // height: '60px',
                }}
                helperText='Help Text'
              />
            </div>
          </div>
        </div>

      </div> */}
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
