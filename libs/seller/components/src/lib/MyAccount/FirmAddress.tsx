import React, { useContext, useState } from 'react';
import {
  Workspace,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import FloatingTextInput from '../FloatingTextInput';
import { View, Text } from 'react-native';
import { SelectDropDown } from './selectDropDown';
import { ErrorMessage } from './ErrroMessage';
import { fontConfig, ThemeContext } from '@zonofi/shared';
import { FirmDetailsConstants, stateOptions } from './constants';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Effects } from './TimeZoneAndHierarchyDetails';
import { ZoInputText } from '@zonofi/zo-components';
import { ZoSelect } from '@zonofi/zo-components';

export interface FirmDetails_ {
  gstin: string;
  firmEmail: string;
  firmName: string;
  spaceName: string;
  companyRefCode: string;
  physicalAddress: {
    postcode: string;
    city: string;
    state: string;
    neighborhood: string;
    formatted: string;
    suburb: string;
  };
}
interface Msg {
  isShow: boolean;
  msg: string;
}
export interface AddressErrorMsg {
  userName: Msg;
  emailId: Msg;
  gstNumber: Msg;
  address: Msg;
  pincode: Msg;
  city: Msg;
  state: Msg;
  firmEmail: Msg;
  firmName: Msg;
}

export interface FirmAddressProps {
  workspaceData: Workspace;
  firmDetails: FirmDetails_;
  setFirmDetails: React.Dispatch<React.SetStateAction<FirmDetails_>>;
  setIsSaveActive: React.Dispatch<React.SetStateAction<boolean>>;
  showState: boolean;
  setShowState: React.Dispatch<React.SetStateAction<boolean>>;
  setEffects: React.Dispatch<React.SetStateAction<Effects>>;
  addressErrorMsg: AddressErrorMsg;
  setAddressErrorMsg: React.Dispatch<React.SetStateAction<AddressErrorMsg>>;
  screenWidth: number;
  isGstinDisabled?: boolean;
}

export const FirmAddress: React.FC<FirmAddressProps> = ({
  workspaceData,
  firmDetails,
  setFirmDetails,
  setIsSaveActive,
  showState,
  setShowState,
  setEffects,
  addressErrorMsg,
  setAddressErrorMsg,
  screenWidth,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const user = useAppSelector(getUserData);
  const [isFocused, setIsFocused] = useState(false);

  const placeHolderColor = user?.workspaceRoles?.includes('adm')
    ? theme.input.placeHolder
    : '#BFC0C2';
  const textColor = user?.workspaceRoles?.includes('adm')
    ? theme.text.primary
    : '#BFC0C2';
  const isDisabled = !user?.workspaceRoles?.includes('adm');

  // const stateOptions = [
  //   { id: '1', name: 'Andhra Pradesh' },
  //   { id: '2', name: 'Maharashtra' },
  //   { id: '3', name: 'Telangana' },
  //   // Other states
  // ];

  return (
    <View>
      <Text
        style={{
          fontSize: 20,
          color: theme.enableEdit ? theme.input.label : '#808285',
          fontFamily: theme.fontConfig.regular.fontFamily,
          marginBottom: 24,
        }}
      >
        {FirmDetailsConstants.ADDRESS_DETAILS}
      </Text>
      {/* <View style={styles.container2}> */}
      <View style={{
        flexDirection: 'row',
        width: '100%',
        flexWrap: 'wrap',
        marginBottom: 20,
        gap: 16,
      }}>
        <View style={{ flexDirection: 'column', width: '50%', maxWidth: 400 }}>
          {/* <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              { borderColor: theme.input.border, marginBottom: 0 },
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
            title="Address*"
            value={firmDetails?.physicalAddress?.formatted}
            disabled={isDisabled}
            onChangeText={(v) => {
              setIsSaveActive(true);
              setAddressErrorMsg({
                ...addressErrorMsg,
                address: { isShow: false, msg: '' },
              });
              setFirmDetails({
                ...firmDetails,
                physicalAddress: {
                  ...firmDetails.physicalAddress,
                  formatted: v,
                },
              });
            }}
          /> */}
          <ZoInputText
            name="address"
            title="Address"
            value={firmDetails?.physicalAddress?.formatted}
            disabled={isDisabled}
            required={true}
            onFocus={() => setIsFocused(true)} // Highlight on focus
            onBlur={() => setIsFocused(false)} // Remove highlight on blur
            inputFieldProps={{
              onChange: (e) => {
                const newValue = e.target.value;
                setIsSaveActive(true);
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  address: { isShow: false, msg: '' },
                });
                setFirmDetails({
                  ...firmDetails,
                  physicalAddress: {
                    ...firmDetails.physicalAddress,
                    formatted: newValue,
                  },
                });
              },
            }}
          />
          <ErrorMessage
            message={addressErrorMsg?.address.msg}
            isShow={addressErrorMsg?.address.isShow}
          />
        </View>
        <View style={{ flexDirection: 'column', width: '50%', maxWidth: 400 }}>
          {/* <FloatingTextInput
            maxLength={6}
            containerStyle={[
              styles.inputContainerStyle,
              {
                borderColor: theme.input.border,
                maxWidth: 192.5,
                marginBottom: 0,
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
            title="Pincode*"
            value={firmDetails?.physicalAddress?.postcode}
            disabled={isDisabled}
            onChangeText={(v) => {
              setAddressErrorMsg({
                ...addressErrorMsg,
                pincode: { isShow: false, msg: '' },
              });
              setIsSaveActive(true);
              const pincode = v.match(/\d+/g) || [];
              let pin = pincode[0] || '';
              if (pin.length >= 6) {
                pin = pin.substring(0, 6);
              }
              setFirmDetails({
                ...firmDetails,
                physicalAddress: {
                  ...firmDetails.physicalAddress,
                  postcode: pin,
                },
              });
            }}
          /> */}
          <ZoInputText
            name="pincode"
            title="Pincode"
            value={firmDetails?.physicalAddress?.postcode}
            disabled={isDisabled}
            required={true}
            onFocus={() => setIsFocused(true)} // Highlight on focus
            onBlur={() => setIsFocused(false)} // Remove highlight on blur
            inputFieldProps={{
              onChange: (e) => {
                let newValue = e.target.value.replace(/\D/g, ''); // Removes non-numeric characters
                if (newValue.length > 6) {
                  newValue = newValue.slice(0, 6); // Limits to 6 digits
                }
                setIsSaveActive(true);
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  pincode: { isShow: false, msg: '' },
                });
                setFirmDetails({
                  ...firmDetails,
                  physicalAddress: {
                    ...firmDetails.physicalAddress,
                    postcode: newValue,
                  },
                });
              },
            }}

          />
          <ErrorMessage
            message={addressErrorMsg?.pincode.msg}
            isShow={addressErrorMsg?.pincode.isShow}
          />
        </View>
        <View style={{ flexDirection: 'column', width: '50%', maxWidth: 400 }}>
          {/* <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              {
                borderColor: theme.input.border,
                maxWidth: 192.5,
                marginBottom: addressErrorMsg.city.isShow ? 0 : 25,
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
            title="City*"
            value={firmDetails?.physicalAddress?.city}
            disabled={isDisabled}
            onChangeText={(v) => {
              setIsSaveActive(true);
              setAddressErrorMsg({
                ...addressErrorMsg,
                city: { isShow: false, msg: '' },
              });
              setFirmDetails({
                ...firmDetails,
                physicalAddress: {
                  ...firmDetails.physicalAddress,
                  city: v,
                },
              });
            }}
          /> */}
          <ZoInputText
            name="city"
            title="City"
            value={firmDetails?.physicalAddress?.city}
            disabled={isDisabled}
            required={true}
            onFocus={() => setIsFocused(true)} // Highlight on focus
            onBlur={() => setIsFocused(false)} // Remove highlight on blur
            inputFieldProps={{
              onChange: (e) => {
                let newValue = e.target.value.replace(/[^a-zA-Z\s]/g, ''); // Allows only letters and spaces
                setIsSaveActive(true);
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  city: { isShow: false, msg: '' },
                });
                setFirmDetails({
                  ...firmDetails,
                  physicalAddress: {
                    ...firmDetails.physicalAddress,
                    city: newValue,
                  },
                });
              },
            }}
          />
          <ErrorMessage
            message={addressErrorMsg?.city.msg}
            isShow={addressErrorMsg?.city.isShow}
          />
        </View>

        <View
          // @ts-ignore
          style={{
            flexDirection: 'row',
            // width: '400rem',
            width: '100%',
            gap: 16,
            marginBottom: 10,
            marginTop: screenWidth <= 1010 ? 10 : undefined,
          }}
        >
          <View style={{ flexDirection: 'column', width: '50%', maxWidth: 400 }}>
            {/* <SelectDropDown
              data={stateOptions}
              title="State*"
              showDropdown={showState}
              containerStyles={[
                styles.selectContainerStyle,
                { width: 192.5, paddingRight: 10, marginBottom: -24 },
              ]}
              dropDownContainerStyles={[
                styles.dropDownContainerStyles,
                { width: 192.5 },
              ]}
              textStyles={{ color: textColor }}
              labelStyles={{ color: placeHolderColor }}
              setShowDropdown={setShowState}
              selectedValue={firmDetails?.physicalAddress?.state}
              changeSelected={(v) => {
                setIsSaveActive(true);
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  state: { isShow: false, msg: '' },
                });
                setFirmDetails({
                  ...firmDetails,
                  physicalAddress: {
                    ...firmDetails.physicalAddress,
                    state: v,
                  },
                });
              }}
              disabled={isDisabled}
              onOpen={() => {
                setEffects({
                  showCurrency: false,
                  showRoutesHierarchy: false,
                  showHierarchy: false,
                  showTimeZone: false,
                });
              }}
            />

            <ErrorMessage
              message={addressErrorMsg?.state.msg}
              isShow={addressErrorMsg?.state.isShow}
            /> */}
            <ZoSelect
              title="State"
              value={firmDetails?.physicalAddress?.state || ""}
              onSelectValue={(selected) => {
                setIsSaveActive(true);
                setAddressErrorMsg({
                  ...addressErrorMsg,
                  state: { isShow: false, msg: '' },
                });
                setFirmDetails({
                  ...firmDetails,
                  physicalAddress: {
                    ...firmDetails.physicalAddress,
                    state: selected,
                  },
                });
              }}
              disabled={isDisabled}
              placeholder="Select State"
              required={true}
              options={stateOptions?.map((i) => {
                return {
                  value: i,
                  label: i
                }
              })} // Assuming stateOptions is an array of options
              singleSelect={true} // Enabling single select mode
              showAvatar={false}
            />
            <ErrorMessage
              message={addressErrorMsg?.state.msg}
              isShow={addressErrorMsg?.state.isShow}
            />

          </View>
          <View style={{ flexDirection: 'column', width: '50%', maxWidth: 400 }}>
            {/* <FloatingTextInput
            containerStyle={[
              styles.inputContainerStyle,
              { borderColor: theme.input.border, maxWidth: 192.5 },
            ]}
            placeholderTextstyle={[
              styles.placeholderTextstyle,
              { color: '#BFC0C2' },
            ]}
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: '#BFC0C2' },
            ]}
            editable={false}
            disabled={true}
            title="Country"
            value={
              workspaceData?.businessDetails?.physicalAddress?.country ??
              workspaceData?.address?.country ??
              'India'
            }
          /> */}
            <ZoInputText
              name="country"
              title="Country"
              onFocus={() => setIsFocused(true)} // Highlight on focus
              onBlur={() => setIsFocused(false)} // Remove highlight on blur
              disabled={true}
              value={
                workspaceData?.businessDetails?.physicalAddress?.country ??
                workspaceData?.address?.country ??
                'India'
              }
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
  placeholderTextstyle: {},
});
