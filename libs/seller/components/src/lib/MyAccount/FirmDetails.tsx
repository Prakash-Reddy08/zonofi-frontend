import React, { useContext, useState } from 'react';
import {
  getUserData,
  useAppSelector,
  DocumentSubType,
} from '@zonofi/seller-rtk-store';
import { View, Text } from 'react-native';
import { ErrorMessage } from './ErrroMessage';
import { ThemeContext } from '@zonofi/shared';
import { FirmDetailsConstants, allowedDocumentTypes } from './constants';
import EStyleSheet from 'react-native-extended-stylesheet';
import { UploadOption } from '@zonofi/seller-design-system';
import { AddressErrorMsg, FirmDetails_ } from './FirmAddress';
import { ZoInputText, ZoSelect } from '@zonofi/zo-components';
interface FirmDetailsProps {
  firmDetails: FirmDetails_;
  setFirmDetails: React.Dispatch<React.SetStateAction<FirmDetails_>>;
  setIsSaveActive: React.Dispatch<React.SetStateAction<boolean>>;
  addressErrorMsg: AddressErrorMsg;
  setAddressErrorMsg: React.Dispatch<React.SetStateAction<AddressErrorMsg>>;
  screenWidth: number;
  isGstinDisabled?: boolean;
}

export const FirmDetails: React.FC<FirmDetailsProps> = ({
  firmDetails,
  setFirmDetails,
  setIsSaveActive,
  addressErrorMsg,
  setAddressErrorMsg,
  screenWidth,
  isGstinDisabled,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const user = useAppSelector(getUserData);
  const [isFocused, setIsFocused] = useState(false);

  const isDisabled = !user?.workspaceRoles?.includes('adm');

  return (
    <View>
      <Text
        style={{
          fontSize: 20,
          color: theme.enableEdit ? '#9295A5' : theme.text.primary,
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          marginBottom: 24,
        }}
      >
        {FirmDetailsConstants.FIRM_DETAILS}
      </Text>
      <View style={{ flexDirection: 'column' }}>
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            flexWrap: 'wrap',
            marginBottom: 20,
            gap: 16,
          }}
        >
          <View
            style={{ flexDirection: 'column', width: '48.4%', maxWidth: 400 }}
          >
            {/* <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                {
                  borderColor: theme.input.border,
                  marginBottom: addressErrorMsg.firmName.isShow ? 0 : 25,
                  marginTop: screenWidth <= 1431 ? 3 : undefined,
                },
              ]}
              placeholderTextstyle={[
                styles.placeholderTextstyle,
                { color: placeHolderColor },
              ]}
              textInputStyles={[
                styles.textInputStyle,
                fontConfig.default.segoeRegular,
                { color: textColor },
              ]}
              title="Firm Name*"
              disabled={isDisabled}
              value={firmDetails?.firmName}
              onChangeText={(v) => {
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  firmName: { isShow: false, msg: '' },
                });
                setFirmDetails({ ...firmDetails, firmName: v });
                setIsSaveActive(true);
              }}
            />
            <ErrorMessage
              message={addressErrorMsg?.firmName.msg}
              isShow={addressErrorMsg?.firmName.isShow}
            /> */}
            <ZoInputText
              name="firmName"
              title="Company Name"
              value={firmDetails?.firmName}
              disabled={isDisabled}
              required={true}
              onFocus={() => setIsFocused(true)} // Highlight on focus
              onBlur={() => setIsFocused(false)} // Remove highlight on blur
              inputFieldProps={{
                onChange: (e) => {
                  const newValue = e.target.value;

                  const namePattern = /^[a-zA-Z\s]+$/; // Allows only letters and spaces

                  const isValidName = namePattern.test(newValue);

                  if (!isValidName) {
                    setAddressErrorMsg({
                      ...addressErrorMsg,
                      firmName: {
                        isShow: true,
                        msg: 'Firm name can only contain letters and spaces',
                      },
                    });
                  } else {
                    setAddressErrorMsg({
                      ...addressErrorMsg,
                      firmName: { isShow: false, msg: '' },
                    });
                  }

                  // Update firm name
                  setFirmDetails({
                    ...firmDetails,
                    firmName: newValue,
                  });
                  setIsSaveActive(true);
                },
              }}
            />
            {/* Display error message if exists */}
            {addressErrorMsg?.firmName.isShow && (
              <ErrorMessage
                message={addressErrorMsg?.firmName.msg}
                isShow={addressErrorMsg?.firmName.isShow}
              />
            )}
          </View>

          <View
            style={{ flexDirection: 'column', width: '48.4%', maxWidth: 400 }}
          >
            {/* <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              { borderColor: theme.input.border },
            ]}
            placeholderTextstyle={[
              styles.placeholderTextstyle,
              { color: placeHolderColor },
            ]}
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: textColor },
            ]}
            title="Short Name"
            disabled={isDisabled}
            value={firmDetails?.spaceName}
            onChangeText={(v) => {
              setFirmDetails({ ...firmDetails, spaceName: v });
              setIsSaveActive(true);
            }}
          /> */}
            <ZoInputText
              name="spaceName"
              title="Company Short Name"
              value={firmDetails?.spaceName}
              disabled={isDisabled}
              onFocus={() => setIsFocused(true)} // Highlight on focus
              onBlur={() => setIsFocused(false)} // Remove highlight on blur
              inputFieldProps={{
                onChange: (e) => {
                  const newValue = e.target.value;
                  setFirmDetails({
                    ...firmDetails,
                    spaceName: newValue,
                  });
                  setIsSaveActive(true);
                },
              }}
            />
          </View>
          <View
            style={{
              flexDirection: 'column',
              width: '48.4%',
              maxWidth: 400,
            }}
          >
            {/* <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                {
                  borderColor: theme.input.border,
                  marginBottom: addressErrorMsg.firmEmail.isShow ? 0 : 25,
                  marginTop: screenWidth <= 1010 ? 3 : undefined,
                },
              ]}
              placeholderTextstyle={[
                styles.placeholderTextstyle,
                { color: placeHolderColor },
              ]}
              textInputStyles={[
                styles.textInputStyle,
                fontConfig.default.segoeRegular,
                { color: textColor },
              ]}
              title="Firm Email Id*"
              disabled={isDisabled}
              value={firmDetails?.firmEmail}
              setErrorMessage={(val) => {
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  firmEmail: { isShow: true, msg: val },
                });
              }}
              isEmail
              onChangeText={(v) => {
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  firmEmail: { isShow: false, msg: '' },
                });
                setFirmDetails({ ...firmDetails, firmEmail: v });
                setIsSaveActive(true);
              }}
            /> 
           <ErrorMessage
              message={addressErrorMsg?.firmEmail.msg}
              isShow={addressErrorMsg?.firmEmail.isShow}
            />*/}
            <ZoInputText
              name="firmEmail"
              title="Company Email Id"
              value={firmDetails?.firmEmail}
              disabled={isDisabled}
              required={true}
              onFocus={() => setIsFocused(true)} // Highlight on focus
              onBlur={() => setIsFocused(false)} // Remove highlight on blur
              inputFieldProps={{
                onChange: (e) => {
                  const newValue = e.target.value;

                  // Email validation regex pattern
                  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                  // Validate the email format
                  const isValidEmail = emailPattern.test(newValue);

                  // Set error if email is invalid
                  if (!isValidEmail) {
                    setAddressErrorMsg({
                      ...addressErrorMsg,
                      firmEmail: {
                        isShow: true,
                        msg: 'Please enter a valid email address',
                      },
                    });
                  } else {
                    setAddressErrorMsg({
                      ...addressErrorMsg,
                      firmEmail: { isShow: false, msg: '' },
                    });
                  }

                  // Update email value
                  setFirmDetails({
                    ...firmDetails,
                    firmEmail: newValue,
                  });
                  setIsSaveActive(true);
                },
              }}
            />
            {/* Display error message if exists */}
            {addressErrorMsg?.firmEmail.isShow && (
              <ErrorMessage
                message={addressErrorMsg?.firmEmail.msg}
                isShow={addressErrorMsg?.firmEmail.isShow}
              />
            )}
          </View>
          {/* </View>
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            flexWrap: 'wrap',

            gap: 16,
          }}
        > */}
          {/* <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              {
                borderColor: theme.input.border,
                marginTop: screenWidth <= 1010 ? 3 : undefined,
              },
            ]}
            placeholderTextstyle={[
              styles.placeholderTextstyle,
              { color: placeHolderColor },
            ]}
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: textColor },
            ]}
            title="Company Reference Code"
            disabled={isDisabled}
            value={firmDetails?.companyRefCode}
            onChangeText={(v) => {
              setFirmDetails({ ...firmDetails, companyRefCode: v });
              setIsSaveActive(true);
            }}
          /> */}
          <View
            style={{ flexDirection: 'column', width: '48.4%', maxWidth: 400 }}
          >
            <ZoInputText
              name="companyRefCode"
              title="Company Reference Code"
              value={firmDetails?.companyRefCode}
              disabled={isDisabled}
              onFocus={() => setIsFocused(true)} // Highlight on focus
              onBlur={() => setIsFocused(false)} // Remove highlight on blur
              inputFieldProps={{
                onChange: (e) => {
                  const newValue = e.target.value;
                  setFirmDetails({
                    ...firmDetails,
                    companyRefCode: newValue,
                  });
                  setIsSaveActive(true);
                },
              }}
            />
          </View>
          <View
            style={{ flexDirection: 'column', width: '48.4%', maxWidth: 400 }}
          >
            {/* <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                {
                  borderColor: theme.input.border,
                  marginBottom: addressErrorMsg.gstNumber.isShow ? 0 : 25,
                },
              ]}
              placeholderTextstyle={[
                styles.placeholderTextstyle,
                { color: isGstinDisabled ? '#BFC0C2' : placeHolderColor },
              ]}
              textInputStyles={[
                styles.textInputStyle,
                fontConfig.default.segoeRegular,
                { color: isGstinDisabled ? '#BFC0C2' : theme.text.primary },
              ]}
              title="GST Number*"
              value={firmDetails?.gstin}
              disabled={isGstinDisabled}
              onChangeText={(v) => {
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  gstNumber: { isShow: false, msg: '' },
                });
                setFirmDetails({ ...firmDetails, gstin: v });
                setIsSaveActive(true);
              }}
            /> */}
            <ZoInputText
              name="GSTNumber"
              title="GST Number"
              value={firmDetails?.gstin}
              disabled={isGstinDisabled}
              required={true}
              onFocus={() => setIsFocused(true)} // Highlight on focus
              onBlur={() => setIsFocused(false)} // Remove highlight on blur
              inputFieldProps={{
                onChange: (e) => {
                  // Update GST number without special characters, ensuring only alphanumeric input
                  const newValue = e.target.value.replace(/[^a-zA-Z0-9]/g, '');

                  setAddressErrorMsg({
                    ...addressErrorMsg,
                    gstNumber: { isShow: false, msg: '' },
                  });
                  setFirmDetails({
                    ...firmDetails,
                    gstin: newValue,
                  });
                  setIsSaveActive(true);
                },
              }}
            />
            <ErrorMessage
              message={addressErrorMsg?.gstNumber.msg}
              isShow={addressErrorMsg?.gstNumber.isShow}
            />
          </View>
          <View
            style={{
              flexDirection: 'column',
              width: '48.4%',
              maxWidth: 400,
              display: 'none',
            }}
          >
            {user.workspaceRoles?.includes('adm') && (
              <>
                <Text
                  style={{
                    marginBottom: 2,
                    fontSize: 14,
                    fontFamily: 'Segoe-UI-VF',
                  }}
                >
                  GST Document
                </Text>
                <UploadOption
                  label={'GST Document'}
                  docSubType={DocumentSubType.GST}
                  containerStyles={{
                    // marginTop: screenWidth <= 1431 ? 1 : undefined,
                    marginTop: 0,
                    height: 'auto',
                    paddingTop: 3,
                    paddingBottom: 3,
                  }}
                  fileSizeLimit={2}
                  customDownload
                  documentMimeTypes={allowedDocumentTypes}
                  edit={user.workspaceRoles?.includes('adm') ? true : false}
                />
              </>
            )}
          </View>
          <View
            style={{
              flexDirection: 'column',
              width: '48.4%',
              maxWidth: 400,
              marginBottom: 12,
            }}
          >
            <ZoSelect
              title="Language"
              value={firmDetails?.language || ''}
              onSelectValue={(selected) => {
                setIsSaveActive(true);
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  state: { isShow: false, msg: '' },
                });
                setFirmDetails({
                  ...firmDetails,
                  language: selected,
                });
              }}
              disabled={isDisabled}
              placeholder="Select State"
              options={['English', 'Hindi']?.map((i) => {
                return {
                  value: i,
                  label: i,
                };
              })} // Assuming stateOptions is an array of options
              singleSelect={true} // Enabling single select mode
              showAvatar={false}
            />
            <ErrorMessage
              message={addressErrorMsg?.state.msg}
              isShow={addressErrorMsg?.state.isShow}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container2: {
    flexDirection: 'row',
    width: '100%',
    flexWrap: 'wrap',
  },
  dropDownContainerStyles: {
    width: '400rem',
    borderColor: '#29346280',
    marginRight: 15,
  },
  selectContainerStyle: {
    height: 50,
    width: '400rem',
    marginRight: 15,
  },
  inputContainerStyle: {
    borderColor: '#29346280',
    borderWidth: 1,
    height: 50,
    borderRadius: '6rem',
    marginBottom: '25rem',
    marginTop: '-10rem',
    width: '400rem',
    marginRight: 15,
    zIndex: 0,
  },
  textInputStyle: {
    fontSize: '16rem',
  },
  sectionTitle: {
    fontSize: '16rem',
    marginBottom: '10rem',
    color: '#ffffff',
  },
  placeholderTextstyle: {},
});
