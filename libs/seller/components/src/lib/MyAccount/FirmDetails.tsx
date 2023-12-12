import React, { useContext, useEffect, useState } from 'react';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyDeleteDocumentQuery,
  useLazyGetDocumentsQuery,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import FloatingTextInput from '../FloatingTextInput';
import { useTheme } from 'react-native-paper';
import { View, Text } from 'react-native';
import { ErrorMessage } from './ErrroMessage';
import {
  fontConfig,
  UploadOption,
  downloadFile,
  RemoveFromS3,
  getS3FileSize,
  ThemeContext,
} from '@zonofi/shared';
import { FirmDetailsConstants } from './constants';
import EStyleSheet from 'react-native-extended-stylesheet';
import WarningModal from './warningModal';
import _ from 'lodash';
import { DocumentSubType } from './constants';
import {
  FirmAddressProps as FirmDetailsProps,
  FirmAddress,
} from './FirmAddress';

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
  isGstinDisabled
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [gstDocument, gstDocumentRes] = useLazyGetDocumentsQuery();
  const [dlDocument, dlDocumentRes] = useLazyGetDocumentsQuery();
  const theme2 = useTheme() as any;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const user = useAppSelector(getUserData);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const userType = useGetLoggedInUserType();
  const [cancelUpload, setCancelUpload] = useState(false);

  const [upload] = useUploadWorkspaceDocumentsMutation();
  const [deleteDocument, deleteDocumentResponse] = useLazyDeleteDocumentQuery();

  const [fileUploaded, setFileUploaded] = useState({
    [DocumentSubType.DRUG_LICENSE]: false,
    [DocumentSubType.GST]: false,
  });
  const [fileSize, setFileSize] = useState({
    [DocumentSubType.DRUG_LICENSE]: 0,
    [DocumentSubType.GST]: 0,
  });
  const [selectedDoc, setSelectedDoc] = useState<DocumentSubType>();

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

  const getFileSize = async (url: string, docType: DocumentSubType) => {
    const size = await getS3FileSize(url);
    setFileSize({ ...fileSize, [docType]: Number(size) });
  };

  useEffect(() => {
    if (dlDocumentRes?.data?.length > 0) {
      setFileUploaded({
        ...fileUploaded,
        [DocumentSubType.DRUG_LICENSE]: true,
      });
      getFileSize(dlDocumentRes?.data[0]?.url, DocumentSubType.DRUG_LICENSE);
    } else {
      setFileUploaded({
        ...fileUploaded,
        [DocumentSubType.DRUG_LICENSE]: false,
      });
    }
  }, [dlDocumentRes]);

  useEffect(() => {
    if (gstDocumentRes?.data?.length > 0) {
      setFileUploaded({ ...fileUploaded, [DocumentSubType.GST]: true });
      getFileSize(gstDocumentRes?.data[0]?.url, DocumentSubType.GST);
    } else {
      setFileUploaded({ ...fileUploaded, [DocumentSubType.GST]: false });
    }
  }, [gstDocumentRes]);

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

  const onDelete = async (
    type: DocumentSubType,
    entityId: string,
    deleteWithoutWarning: boolean
  ) => {
    const response = await deleteDocument({
      documentType: 'customer',
      entityId,
      subType: type,
      sequenceNo: '1',
      workspaceId,
    });
    deleteWithoutWarning &&
      response?.data?.forEach(async (x) => {
        await RemoveFromS3(x?.url);
      });
  };

  const handleDeleteDocument = () => {
    if (deleteDocumentResponse?.data?.length > 0) {
      deleteDocumentResponse?.data?.forEach(async (x) => {
        try {
          const res = await RemoveFromS3(x?.url);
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
        } catch (e) {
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
                getPresignedUrl={(mimeType: string) =>
                  onUpload(
                    DocumentSubType.GST,
                    `${DocumentSubType.GST}-${workspaceId}`,
                    mimeType
                  )
                }
                cancelUpload={cancelUpload}
                setCancelUpload={setCancelUpload}
                isFileUploded={fileUploaded.gst}
                checkUpload={(value) =>
                  setFileUploaded({
                    ...fileUploaded,
                    [DocumentSubType.GST]: value,
                  })
                }
                containerStyles={{
                  marginTop: screenWidth <= 1431 ? 1 : undefined,
                }}
                fileSizeLimit={2}
                fileSize_={fileSize[DocumentSubType.GST]}
                docType={'GST_doc.pdf'}
                customDownload
                edit={user.workspaceRoles?.includes('adm') ? true : false}
                onDelete={(val: boolean) => {
                  setWarningMessage(
                    'Are you sure, want to remove gst document'
                  );
                  onDelete(
                    DocumentSubType.GST,
                    `${DocumentSubType.GST}-${workspaceId}`,
                    !val
                  );
                  setSelectedDoc(DocumentSubType.GST);
                  setOpenWarningModal(val);
                }}
                onDownload={() => onDownload(DocumentSubType.GST, gstDocument)}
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
              label={'DL Document'}
              getPresignedUrl={(mimeType: string) =>
                onUpload(
                  DocumentSubType.DRUG_LICENSE,
                  `${DocumentSubType.DRUG_LICENSE}-${workspaceId}`,
                  mimeType
                )
              }
              containerStyles={{
                marginTop: screenWidth <= 1010 ? 0 : undefined,
              }}
              isFileUploded={fileUploaded.drugLicense}
              checkUpload={(value) =>
                setFileUploaded({
                  ...fileUploaded,
                  [DocumentSubType.DRUG_LICENSE]: value,
                })
              }
              cancelUpload={cancelUpload}
              setCancelUpload={setCancelUpload}
              fileSizeLimit={2}
              customDownload
              edit={user.workspaceRoles?.includes('adm') ? true : false}
              docType={'drug_license.pdf'}
              fileSize_={fileSize[DocumentSubType.DRUG_LICENSE]}
              onDelete={(val) => {
                setWarningMessage('Are you sure, want to remove DL document');
                onDelete(
                  DocumentSubType.DRUG_LICENSE,
                  `${DocumentSubType.DRUG_LICENSE}-${workspaceId}`,
                  !val
                );
                setSelectedDoc(DocumentSubType.DRUG_LICENSE);
                setOpenWarningModal(val);
              }}
              onDownload={() =>
                onDownload(DocumentSubType.DRUG_LICENSE, dlDocument)
              }
            />
          </View>
        </View>
      )}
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