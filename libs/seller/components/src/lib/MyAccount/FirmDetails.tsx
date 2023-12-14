import React, { useContext } from 'react';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  getUserData,
  useAppSelector,
  DocumentSubType,
  DocumentMimeTypes,
} from '@zonofi/seller-rtk-store';
import FloatingTextInput from '../FloatingTextInput';
import { useTheme } from 'react-native-paper';
import { View, Text } from 'react-native';
import { ErrorMessage } from './ErrroMessage';
import { fontConfig, ThemeContext } from '@zonofi/shared';
import { FirmDetailsConstants } from './constants';
import EStyleSheet from 'react-native-extended-stylesheet';
import {
  FirmAddressProps as FirmDetailsProps,
  FirmAddress,
} from './FirmAddress';
import { UploadOption } from '@zonofi/seller-design-system';

export const FirmDetails: React.FC<FirmDetailsProps> = ({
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
  isGstinDisabled,
}) => {
  const theme2 = useTheme() as any;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const user = useAppSelector(getUserData);
  const userType = useGetLoggedInUserType();

  const placeHolderColor = user?.workspaceRoles?.includes('adm')
    ? theme.input.placeHolder
    : '#BFC0C2';
  const textColor = user?.workspaceRoles?.includes('adm')
    ? theme.text.primary
    : '#BFC0C2';
  const isDisabled = !user?.workspaceRoles?.includes('adm');

  const allowedDocumentTypes = [
    DocumentMimeTypes.PDF,
    DocumentMimeTypes.PNG,
    DocumentMimeTypes.JPEG,
  ]

  return (
    <>
      <View>
        <Text
          style={{
            fontSize: 16,
            color: theme.enableEdit ? '#9295A5' : theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
            marginBottom: 20,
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
              marginBottom: 12,
            }}
          >
            <View style={{ flexDirection: 'column' }}>
              <FloatingTextInput
                containerStyle={[
                  styles.inputContainerStyle,
                  theme2.fonts.regular,
                  {
                    borderColor: theme.input.border,
                    marginBottom: addressErrorMsg.gstNumber.isShow ? 0 : 25,
                  },
                ]}
                placeholderTextstyle={[
                  theme2.fonts.regular,
                  styles.placeholderTextstyle,
                  { color: isGstinDisabled ? '#BFC0C2' : placeHolderColor },
                ]}
                titleActiveColor="#9295a5"
                titleInactiveColor="#9295a5"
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
              />
              <ErrorMessage
                message={addressErrorMsg?.gstNumber.msg}
                isShow={addressErrorMsg?.gstNumber.isShow}
              />
            </View>

            <View
              style={{
                flexDirection: 'column',
              }}
            >
              <FloatingTextInput
                containerStyle={[
                  styles.inputContainerStyle,
                  theme2.fonts.regular,
                  {
                    borderColor: theme.input.border,
                    marginBottom: addressErrorMsg.firmEmail.isShow ? 0 : 25,
                    marginTop: screenWidth <= 1010 ? 3 : undefined,
                  },
                ]}
                placeholderTextstyle={[
                  theme2.fonts.regular,
                  styles.placeholderTextstyle,
                  { color: placeHolderColor },
                ]}
                titleActiveColor="#9295a5"
                titleInactiveColor="#9295a5"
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
              />
            </View>
            <View style={{ flexDirection: 'column' }}>
              <FloatingTextInput
                containerStyle={[
                  styles.inputContainerStyle,
                  theme2.fonts.regular,
                  {
                    borderColor: theme.input.border,
                    marginBottom: addressErrorMsg.firmName.isShow ? 0 : 25,
                    marginTop: screenWidth <= 1431 ? 3 : undefined,
                  },
                ]}
                placeholderTextstyle={[
                  theme2.fonts.regular,
                  styles.placeholderTextstyle,
                  { color: placeHolderColor },
                ]}
                titleActiveColor="#9295a5"
                titleInactiveColor="#9295a5"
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
              />
            </View>
          </View>
          <View
            style={{ flexDirection: 'row', width: '100%', flexWrap: 'wrap' }}
          >
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                theme2.fonts.regular,
                { borderColor: theme.input.border },
              ]}
              placeholderTextstyle={[
                theme2.fonts.regular,
                styles.placeholderTextstyle,
                { color: placeHolderColor },
              ]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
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
            />
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                theme2.fonts.regular,
                {
                  borderColor: theme.input.border,
                  marginTop: screenWidth <= 1010 ? 3 : undefined,
                },
              ]}
              placeholderTextstyle={[
                theme2.fonts.regular,
                styles.placeholderTextstyle,
                { color: placeHolderColor },
              ]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                fontConfig.default.segoeRegular,
                { color: textColor },
              ]}
              title="Company Reference Code"
              disabled={false}
              value={firmDetails?.companyRefCode}
              onChangeText={(v) => {
                setFirmDetails({ ...firmDetails, companyRefCode: v });
                setIsSaveActive(true);
              }}
            />
            {user.workspaceRoles?.includes('adm') && (
              <UploadOption
                label={'GST Document'}
                docSubType={DocumentSubType.GST}
                containerStyles={{
                  marginTop: screenWidth <= 1431 ? 1 : undefined,
                }}
                fileSizeLimit={2}
                docType={'GST_doc.pdf'}
                customDownload
                documentMimeTypes={allowedDocumentTypes}
                edit={user.workspaceRoles?.includes('adm') ? true : false}
              />
            )}
          </View>
        </View>
      </View>
      <FirmAddress
        workspaceData={workspaceData}
        firmDetails={firmDetails}
        setFirmDetails={setFirmDetails}
        setEffects={setEffects}
        setIsSaveActive={setIsSaveActive}
        setShowState={setShowState}
        showState={showState}
        addressErrorMsg={addressErrorMsg}
        setAddressErrorMsg={setAddressErrorMsg}
        screenWidth={screenWidth}
      />
      {userType === 'distributor' && user.workspaceRoles?.includes('adm') && (
        <View>
          <Text
            style={{
              fontSize: 16,
              color: theme.enableEdit ? theme.input.label : '#808285',
              marginVertical: 20,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            }}
          >
            {FirmDetailsConstants.FIRM_LICENSE_DETAILS}
          </Text>
          <View style={styles.container2}>
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                theme2.fonts.regular,
                { borderColor: theme.input.border, maxWidth: 192.5 },
              ]}
              placeholderTextstyle={[
                theme2.fonts.regular,
                styles.placeholderTextstyle,
                { color: '#BFC0C2' },
              ]}
              overflow
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                fontConfig.default.segoeRegular,
                { color: '#BFC0C2' },
              ]}
              editable={false}
              disabled={true}
              title="DL Number"
              value={
                workspaceData?.principal?.length > 0
                  ? workspaceData?.principal[0]?.dlNumber
                  : ''
              }
            />
            <FloatingTextInput
              containerStyle={[
                styles.inputContainerStyle,
                theme2.fonts.regular,
                { borderColor: theme.input.border, maxWidth: 192.5 },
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
                { color: '#BFC0C2' },
              ]}
              overflow
              editable={false}
              disabled={true}
              title="Expiry Date"
              value={
                workspaceData?.principal?.length > 0
                  ? workspaceData?.principal[0]?.dlExpiry
                  : ''
              }
            />
            <UploadOption
              docSubType={DocumentSubType.DRUG_LICENSE}
              label={'DL Document'}
              containerStyles={{
                marginTop: screenWidth <= 1010 ? 0 : undefined,
              }}
              fileSizeLimit={2}
              customDownload
              documentMimeTypes={allowedDocumentTypes}
              edit={user.workspaceRoles?.includes('adm') ? true : false}
              docType={'drug_license.pdf'}
            />
          </View>
        </View>
      )}
    </>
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
