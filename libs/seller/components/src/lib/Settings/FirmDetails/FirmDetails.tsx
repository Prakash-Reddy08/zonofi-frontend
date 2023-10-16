//@ts-nocheck
import React, { useState, useContext, useEffect } from 'react';
import { View, ScrollView, Text, Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme, Button } from 'react-native-paper';
import { FloatingTextInput } from '../../FloatingTextInput';
import SelectDropDown from '../selectDropDown';
import UserProfile from '../UserProfile/Container';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  useUpdateUserMutation,
  getWorkspaceId,
  useAppSelector,
  useUploadWorkspaceDocumentsMutation,
  useLazyDeleteDocumentQuery,
  useLazyGetDocumentsQuery,
  getWorkspace,
  getUserData,
} from '@zonofi/seller-rtk-store';
import { WarningModal } from '../warningModal';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import {
  ThemeContext,
  fontConfig,
  LinearGradientCard,
  isWeb,
  UploadOption,
  downloadFile,
  RemoveFromS3,
} from '@zonofi/shared';
import {
  stateOptions,
  currencyOptions,
  timeZoneOptions,
} from '../../FirmDetails/constants';
import {
  GST_NAME,
  ADDRESS_DETAILS,
  CURRENCY_TIME,
  HIERARCHY,
  FIRM_DETAILS,
  FIRM_LICENSE_DETAILS,
  OTHER_DETAILS,
} from '../constants';

const isWebPlatform = isWeb();
const LABEL_FONT_SIZE = isWebPlatform ? 12 : 16;
const TEXT_INPUT_SIZE = 16;

enum DocumentSubType {
  GST = 'gst',
  DRUG_LICENSE = 'drugLicense',
}

export default (props) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [gstDocument, gstDocumentRes] = useLazyGetDocumentsQuery();
  const [dlDocument, dlDocumentRes] = useLazyGetDocumentsQuery();
  const [username, setUsername] = useState('');
  const [emailId, setEmailId] = useState('');
  const connectedPOD = useGetConnectedPOD();

  const [contentType, setContentType] = useState('');
  const theme2 = useTheme() as any;
  const { colors, fonts, fontSize } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [modal, setModal] = useState<boolean>(false);
  const user = useAppSelector(getUserData);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');

  const userType = useGetLoggedInUserType();
  const {
    gst,
    name,
    spaceName,
    apartment,
    city,
    state,
    postcode,
    currency,
    timeZone,
    hierarchyName,
    setName,
    setSpaceName,
    setApartment,
    setCity,
    setState,
    setPostCode,
    setCurrency,
    setTimeZone,
    setHierarchyName,
    setIsSaveActive,
    isSaveActive,
    onSaveClick,
    hierarchyData,
    firmEmail,
    setFirmEmail,
    routesHierarchyName,
    setRoutesHieararchyName,
    setGst,
    userData,
    setIsLoading,
    throwError,
    country,
  } = props;
  const [updateUserToServer] = useUpdateUserMutation();
  const hiearachyData = hierarchyData?.length > 0;
  const [showCurrency, setShowCurrency] = useState(false);
  const [showTimeZone, setShowTimeZone] = useState(false);
  const [showHierarchy, setShowHierarchy] = useState(false);
  const [showRoutesHierarchy, setShowRoutesHierarchy] = useState(false);
  const [showState, setShowState] = useState(false);
  const [upload] = useUploadWorkspaceDocumentsMutation();
  const [deleteDocument, deleteDocumentResponse] = useLazyDeleteDocumentQuery();
  const [fileUploaded, setFileUploaded] = useState({
    [DocumentSubType.DRUG_LICENSE]: false,
    [DocumentSubType.GST]: false,
  });
  const [selectedDoc, setSelectedDoc] = useState<DocumentSubType>();
  const workspaceData = useAppSelector(getWorkspace);

  const renderWarningMessage = (
    <Text>
      <strong>{warningMessage}</strong>
    </Text>
  );

  const placeHolderColor = user?.workspaceRoles?.includes('adm')
    ? theme.input.placeHolder
    : '#BFC0C2';
  const textColor = user?.workspaceRoles?.includes('adm')
    ? theme.text.primary
    : '#BFC0C2';
  const isDisabled = !user?.workspaceRoles?.includes('adm');

  

  useEffect(() => {
    const payload = {
      documentType: 'customer',
      sequenceNo: '1',
      workspaceId,
    };
    gstDocument({
      ...payload,
      subType: DocumentSubType.GST,
      entityId: `${DocumentSubType.GST}-${workspaceId}`,
    });
    dlDocument({
      ...payload,
      subType: DocumentSubType.DRUG_LICENSE,
      entityId: `${DocumentSubType.DRUG_LICENSE}-${workspaceId}`,
    });
  }, []);

  useEffect(() => {
    if (dlDocumentRes?.data?.length > 0) {
      setFileUploaded({
        ...fileUploaded,
        [DocumentSubType.DRUG_LICENSE]: true,
      });
    }
  }, [dlDocumentRes]);

  useEffect(() => {
    if (gstDocumentRes?.data?.length > 0) {
      setFileUploaded({ ...fileUploaded, [DocumentSubType.GST]: true });
    }
  }, [gstDocumentRes]);

  const onChangeText = (v, callBack) => {
    console.log(v, '#####');
    setIsSaveActive(true);
    callBack(v);
    setShowCurrency(false);
    setShowHierarchy(false);
    setShowRoutesHierarchy(false);
    setShowState(false);
    setShowTimeZone(false);
  };
  React.useEffect(() => {
    setIsSaveActive(true);
  }, [username, emailId]);

  const onUpload = async (
    type: DocumentSubType,
    entityId: string,
    mimeType: string
  ) => {
    const response = await upload({
      workspaceId: workspaceId,
      documentType: 'customer',
      entityId: entityId,
      mimeType: mimeType,
      subType: type,
      sequenceNo: '1',
    }).unwrap();
    return response.presignedUrl;
  };

  const onDelete = async (type: DocumentSubType, entityId: string) => {
    deleteDocument({
      documentType: 'customer',
      entityId,
      subType: type,
      sequenceNo: '1',
      workspaceId,
    });
  };

  const handleDeleteDocument = () => {
    if (deleteDocumentResponse?.data?.length > 0) {
      deleteDocumentResponse?.data?.forEach(async (x) => {
        try {
          const res = await RemoveFromS3(x?.url);
          setTimeout(() => {
            if (res) {
              if (selectedDoc === DocumentSubType.DRUG_LICENSE) {
                setFileUploaded({
                  ...fileUploaded,
                  [DocumentSubType.DRUG_LICENSE]: false,
                });
              } else if (selectedDoc === DocumentSubType.GST) {
                setFileUploaded({
                  ...fileUploaded,
                  [DocumentSubType.GST]: false,
                });
              }
            }
          }, 1000);
        } catch (e) {
          setImages([]);
          console.log('error', e);
        }
      });
    }
    setOpenWarningModal(false);
  };

  const onDownload = async (type: DocumentSubType, getDocument) => {
    const response = await getDocument({
      documentType: 'customer',
      sequenceNo: '1',
      workspaceId,
      subType: type,
      entityId: `${type}-${workspaceId}`,
    });

    const url = response?.data ? response?.data[0].url : '';
    if (url.length > 0) {
      downloadFile(url, `${type}-document.pdf`);
    }
  };

  const saveUserProfile = async () => {
    setIsLoading(true);
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (username.length < 2) {
      AlertMessage('INVALID NAME', 'Please enter a valid name');
    } else if (!emailPattern.test(emailId)) {
      AlertMessage('INVALID EMAIL', 'Please enter a valid email');
    } else {
      const userObj: any = {
        email: emailId,
        firstName: username,
        contentType: contentType,
      };
      const response = await updateUserToServer(userObj);
      if (response?.data?.isProfileUpdate !== true) {
        setUserProfileInitialValues();
        throwError();
      }
    }
    setIsLoading(false);
  };

  const renderButton = () => {
    const gradientColor = isSaveActive
      ? ['#4481B4', '#22415A']
      : ['#999', '#999'];
    return (
      <LinearGradient
        colors={gradientColor}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 1.0 }}
        style={styles.linearGradient}
      >
        <Button
          uppercase={false}
          style={[styles.button]}
          disabled={!isSaveActive}
          onPress={() => {
            saveUserProfile();
            onSaveClick();
          }}
        >
          <Text
            style={[
              fonts.semiBold,
              fontSize.p3,
              { color: colors.white, letterSpacing: 0 },
            ]}
          >
            Save Changes
          </Text>
        </Button>
      </LinearGradient>
    );
  };

  return (
    <LinearGradientCard cardStyle={[styles.cardStyle]}>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="always"
        contentContainerStyle={[styles.container, props.containerStyle]}
        scrollEnabled={
          (showCurrency && currency?.length > 0) ||
          (showHierarchy && hierarchyName?.length > 0) ||
          (showRoutesHierarchy && routesHierarchyName?.length > 0) ||
          (showState && state?.length > 0) ||
          (showTimeZone && timeZone?.length > 0) ||
          modal
            ? false
            : true
        }
      >
        <Text
          style={[
            fonts.reglar,
            {
              fontSize: 16,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              marginBottom: 10,
            },
          ]}
        >
          Personal Details
        </Text>
        <UserProfile
          setIsLoading={setIsLoading}
          userData={userData}
          throwError={throwError}
          username={username}
          setUsername={setUsername}
          emailId={emailId}
          setEmailId={setEmailId}
          contentType={contentType}
          setContentType={setContentType}
          setModal={setModal}
          updateUserToServer={updateUserToServer}
        />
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
        <View>
          <Text
            style={{
              fontSize: 16,
              color: theme.enableEdit ? '#9295A5' : theme.text.primary,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              marginBottom: 20,
            }}
          >
            {FIRM_DETAILS}
          </Text>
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
              title="GST Number"
              value={gst}
              disabled={isDisabled}
              onChangeText={(v) => onChangeText(v, setGst)}
            />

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
              title="Firm Email Id"
              disabled={isDisabled}
              value={firmEmail}
              onChangeText={(v) => onChangeText(v, setFirmEmail)}
            />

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
              title="Firm Name"
              disabled={isDisabled}
              value={name}
              onChangeText={(v) => onChangeText(v, setName)}
            />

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
              value={spaceName}
              onChangeText={(v) => onChangeText(v, setSpaceName)}
            />
            {user.workspaceRoles?.includes('adm') && (
              <UploadOption
                label={'GST Document'}
                getPresignedUrl={(mimeType: string) =>
                  onUpload(
                    DocumentSubType.GST,
                    `${DocumentSubType.GST}-${workspaceId}`,
                    mimeType
                  )
                }
                docIcon={Z_SVGS.Document}
                isFileUploded={fileUploaded.gst}
                checkUpload={(value) =>
                  setFileUploaded({
                    ...fileUploaded,
                    [DocumentSubType.GST]: value,
                  })
                }
                docType={'GST_doc.pdf'}
                input={true}
                customDownload
                edit={user.workspaceRoles?.includes('adm') ? true : false}
                onDelete={() => {
                  setWarningMessage(
                    'Are you sure, want to remove gst document'
                  );
                  onDelete(
                    DocumentSubType.GST,
                    `${DocumentSubType.GST}-${workspaceId}`
                  );
                  setSelectedDoc(DocumentSubType.GST);
                  setOpenWarningModal(true);
                }}
                onDownload={() => onDownload(DocumentSubType.GST, gstDocument)}
              />
            )}
          </View>
        </View>
        <View>
          <Text
            style={{
              fontSize: 16,
              color: theme.enableEdit ? theme.input.label : '#808285',
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              marginVertical: 20,
            }}
          >
            {ADDRESS_DETAILS}
          </Text>
          <View style={styles.container2}>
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
              title="Address*"
              value={apartment}
              disabled={isDisabled}
              onChangeText={(v) => onChangeText(v, setApartment)}
            />
            <FloatingTextInput
              maxLength={6}
              containerStyle={[
                styles.inputContainerStyle,
                theme2.fonts.regular,
                { borderColor: theme.input.border, maxWidth: 192.5 },
              ]}
              placeholderTextstyle={[
                theme2.fonts.regular,
                styles.placeholderTextstyle,
                { color: placeHolderColor},
              ]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                fontConfig.default.segoeRegular,
                { color: textColor },
              ]}
              title="Pincode*"
              value={postcode}
              disabled={isDisabled}
              onChangeText={(v) => onChangeText(v, setPostCode)}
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
                { color: placeHolderColor },
              ]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                fontConfig.default.segoeRegular,
                { color: textColor },
              ]}
              title="City*"
              value={city}
              disabled={isDisabled}
              onChangeText={(v) => onChangeText(v, setCity)}
            />

            <View style={{ flexDirection: 'row', width: '400rem' }}>
              <SelectDropDown
                data={stateOptions}
                title="State*"
                showDropdown={showState}
                containerStyles={[
                  styles.selectContainerStyle,
                  { width: 192.5, paddingRight: 10 },
                ]}
                dropDownContainerStyles={[
                  styles.dropDownContainerStyles,
                  { width: 192.5 },
                ]}
                textStyles={{ color: textColor }}
                labelStyles={{ color: placeHolderColor }}
                setShowDropdown={setShowState}
                selectedValue={state}
                changeSelected={(v) => onChangeText(v, setState)}
                disabled={isDisabled}
                onOpen={() => {
                  setShowCurrency(false);
                  setShowHierarchy(false);
                  setShowRoutesHierarchy(false);
                  setShowTimeZone(false);
                }}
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
                editable={false}
                disabled={true}
                title="Country"
                value={country}
              />
            </View>
          </View>
        </View>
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
              {FIRM_LICENSE_DETAILS}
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
                label={'DL Document'}
                getPresignedUrl={(mimeType: string) =>
                  onUpload(
                    DocumentSubType.DRUG_LICENSE,
                    `${DocumentSubType.DRUG_LICENSE}-${workspaceId}`,
                    mimeType
                  )
                }
                docIcon={Z_SVGS.Document}
                isFileUploded={fileUploaded.drugLicense}
                checkUpload={(value) =>
                  setFileUploaded({
                    ...fileUploaded,
                    [DocumentSubType.DRUG_LICENSE]: value,
                  })
                }
                customDownload
                edit={user.workspaceRoles?.includes('adm') ? true : false}
                docType={'drug_license.pdf'}
                input={true}
                onDelete={() => {
                  setWarningMessage('Are you sure, want to remove DL document');
                  onDelete(
                    DocumentSubType.DRUG_LICENSE,
                    `${DocumentSubType.DRUG_LICENSE}-${workspaceId}`
                  );
                  setSelectedDoc(DocumentSubType.DRUG_LICENSE);
                  setOpenWarningModal(true);
                }}
                onDownload={() =>
                  onDownload(DocumentSubType.DRUG_LICENSE, dlDocument)
                }
              />
            </View>
          </View>
        )}

        <View
          style={{
            width: '100%',
            height: 1,
            backgroundColor: theme.enableEdit
              ? 'rgb(41, 41, 51)'
              : theme.filter.divider,
          }}
        />
        <View>
          <Text
            style={{
              fontSize: 16,
              color: theme.enableEdit ? '#9295A5' : theme.text.primary,
              marginTop: 10,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            }}
          >
            {OTHER_DETAILS}
          </Text>

          <Text
            style={{
              fontSize: 16,
              color: theme.enableEdit ? theme.input.label : '#808285',
              marginVertical: 20,
              fontFamily: theme.fontConfig.semiBold.fontFamily,
            }}
          >
            {CURRENCY_TIME}
          </Text>
          <View style={styles.container2}>
            <SelectDropDown
              data={currencyOptions}
              title="Currency"
              showDropdown={showCurrency}
              setShowDropdown={setShowCurrency}
              containerStyles={styles.selectContainerStyle}
              dropDownContainerStyles={styles.dropDownContainerStyles}
              selectedValue={currency}
              changeSelected={(v) => onChangeText(v, setCurrency)}
              disabled={true}
              textStyles={{ color: '#BFC0C2' }}
              labelStyles={{ color: '#BFC0C2' }}
              onOpen={() => {
                setShowState(false);
                setShowHierarchy(false);
                setShowTimeZone(false);
              }}
            />
            <SelectDropDown
              data={timeZoneOptions}
              title="Time Zone"
              showDropdown={showTimeZone}
              setShowDropdown={setShowTimeZone}
              containerStyles={styles.selectContainerStyle}
              dropDownContainerStyles={styles.dropDownContainerStyles}
              selectedValue={timeZone}
              changeSelected={(v) => onChangeText(v, setTimeZone)}
              onOpen={() => {
                setShowCurrency(false);
                setShowHierarchy(false);
                setShowRoutesHierarchy(false);
                setShowState(false);
              }}
            />
          </View>
        </View>
        <View>
          {connectedPOD?.pod === 'Zono' && (
            <>
              <Text
                style={{
                  fontSize: 16,
                  marginVertical: 20,
                  color: theme.enableEdit ? theme.input.label : '#808285',
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                }}
              >
                {HIERARCHY}
              </Text>
              <View style={styles.container2}>
                <SelectDropDown
                  data={hierarchyData}
                  title="Communication Hierarchy"
                  showDropdown={showHierarchy && hiearachyData}
                  setShowDropdown={setShowHierarchy}
                  containerStyles={styles.selectContainerStyle}
                  dropDownContainerStyles={styles.dropDownContainerStyles}
                  selectedValue={hierarchyName}
                  changeSelected={(v) => onChangeText(v, setHierarchyName)}
                  onOpen={() => {
                    setShowCurrency(false);
                    setShowState(false);
                    setShowTimeZone(false);
                  }}
                />
                <SelectDropDown
                  data={hierarchyData}
                  containerStyles={styles.selectContainerStyle}
                  dropDownContainerStyles={styles.dropDownContainerStyles}
                  title="Routes Hierarchy"
                  showDropdown={showRoutesHierarchy && hiearachyData}
                  setShowDropdown={setShowRoutesHierarchy}
                  selectedValue={routesHierarchyName}
                  changeSelected={(v) =>
                    onChangeText(v, setRoutesHieararchyName)
                  }
                  onOpen={() => {
                    setShowCurrency(false);
                    setShowState(false);
                    setShowTimeZone(false);
                  }}
                />
              </View>
            </>
          )}
        </View>
        {renderButton()}
      </ScrollView>
      <WarningModal
        open={openWarningModal}
        warningText={''}
        warningMessage={renderWarningMessage}
        buttonText={'Remove'}
        onClose={() => setOpenWarningModal(false)}
        deleteHandler={() => {
          handleDeleteDocument();
        }}
      />
    </LinearGradientCard>
  );
};

const deviceWidth = Dimensions.get('window').width;
const mobileWidth = deviceWidth > 387 ? 363 : deviceWidth - 48;

const styles = EStyleSheet.create({
  cardStyle: {
    marginLeft: 10,
    marginRight: 'auto',
    borderRadius: 5,
    marginTop: isWebPlatform ? 10 : 30,
    paddingHorizontal: 20,
    width: '98.6%',
    height: '99%',
    borderRadius: 4,
    // marginHorizontal: 10,
    position: 'relative',
    zIndex: 0,
  },
  labelView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: '54rem',
  },
  label: {
    color: '#dee6e9',
    fontSize: `${LABEL_FONT_SIZE}rem`,
    marginTop: isWeb() ? '10rem' : '20rem',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    marginLeft: '5rem',
  },
  number: {
    fontSize: '72rem',
    lineHeight: '112rem',
    color: '#34343c',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    width: '100%',
    marginBottom: '40rem',
    paddingTop: 20,
  },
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
    fontSize: `${TEXT_INPUT_SIZE}rem`,
  },
  sectionTitle: {
    fontSize: `${TEXT_INPUT_SIZE}rem`,
    marginBottom: '10rem',
    color: '#ffffff',
  },
  // linearGradientWeb: {
  //   width,
  //   borderRadius: 6,
  // },
  // linearGradient: {
  //   width,
  //   borderRadius: 6,
  //   marginTop: 'auto',
  //   marginBottom: 'auto',
  //   justifyContent: 'center',
  //   alignSelf: 'center',
  // },
  loginButton: {
    // marginTop: 84,
    width: isWeb() ? '511rem' : '360rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  linearGradient: {
    borderRadius: '5rem',
    marginVertical: '30rem',
    justifyContent: 'center',
    alignItems: 'center',
    height: 56,
    width: 281,
  },
  saveView: {
    marginTop: 'auto',
    height: 96,
    backgroundColor: '#21222b',
  },
  button: {
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
    // backgroundColor: 'red',
  },
  placeholderTextstyle: {
    // marginTop: isWebPlatform ? undefined : -4,
  },
  imageStyle: {
    marginTop: '25rem',
  },
});
