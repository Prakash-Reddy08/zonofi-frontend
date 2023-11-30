import React, { useContext, useEffect, useState } from 'react';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  Workspace,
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
import { SelectDropDown } from './selectDropDown';
import {
  fontConfig,
  isWeb,
  UploadOption,
  downloadFile,
  RemoveFromS3,
  ThemeContext,
} from '@zonofi/shared';
import { FirmDetailsConstants, stateOptions } from './constants';
import EStyleSheet from 'react-native-extended-stylesheet';
import WarningModal from './warningModal';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { Effects } from './TimeZoneAndHierarchyDetails';

enum DocumentSubType {
  GST = 'gst',
  DRUG_LICENSE = 'drugLicense',
}

interface FirmDetails {
  gstin: string;
  firmEmail: string;
  firmName: string;
  spaceName: string;
  physicalAddress: {
    postcode: string;
    city: string;
    state: string;
    neighborhood: string;
    apartment: string;
    suburb: string;
  };
}

interface FirmDetailsProps {
  workspaceData: Workspace;
  firmDetails: FirmDetails;
  setFirmDetails: React.Dispatch<React.SetStateAction<FirmDetails>>;
  setIsSaveActive: React.Dispatch<React.SetStateAction<boolean>>;
  showState: boolean;
  setShowState: React.Dispatch<React.SetStateAction<boolean>>;
  setEffects: React.Dispatch<React.SetStateAction<Effects>>;
}

export const FirmDetails: React.FC<FirmDetailsProps> = ({
  workspaceData,
  firmDetails,
  setFirmDetails,
  setIsSaveActive,
  showState,
  setShowState,
  setEffects,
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

  const [upload] = useUploadWorkspaceDocumentsMutation();
  const [deleteDocument, deleteDocumentResponse] = useLazyDeleteDocumentQuery();

  const [fileUploaded, setFileUploaded] = useState({
    [DocumentSubType.DRUG_LICENSE]: false,
    [DocumentSubType.GST]: false,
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
        <View style={{ flexDirection: 'row', width: '100%', flexWrap: 'wrap' }}>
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
            value={firmDetails?.gstin}
            disabled={isDisabled}
            onChangeText={(v) => {
              setFirmDetails({ ...firmDetails, gstin: v });
              setIsSaveActive(true);
            }}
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
            value={firmDetails?.firmEmail}
            onChangeText={(v) => {
              setFirmDetails({ ...firmDetails, firmEmail: v });
              setIsSaveActive(true);
            }}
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
            value={firmDetails?.firmName}
            onChangeText={(v) => {
              setFirmDetails({ ...firmDetails, firmName: v });
              setIsSaveActive(true);
            }}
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
            value={firmDetails?.spaceName}
            onChangeText={(v) => {
              setFirmDetails({ ...firmDetails, firmName: v });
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
                setWarningMessage('Are you sure, want to remove gst document');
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
          {FirmDetailsConstants.ADDRESS_DETAILS}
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
            value={firmDetails?.physicalAddress?.apartment}
            disabled={isDisabled}
            onChangeText={(v) => {
              setIsSaveActive(true);
              setFirmDetails({
                ...firmDetails,
                physicalAddress: {
                  ...firmDetails.physicalAddress,
                  apartment: v,
                },
              });
            }}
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
              { color: placeHolderColor },
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              fontConfig.default.segoeRegular,
              { color: textColor },
            ]}
            title="Pincode*"
            value={firmDetails?.physicalAddress?.postcode}
            disabled={isDisabled}
            onChangeText={(v) => {
              setIsSaveActive(true);
              setFirmDetails({
                ...firmDetails,
                physicalAddress: {
                  ...firmDetails.physicalAddress,
                  apartment: v,
                },
              });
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
            value={firmDetails?.physicalAddress?.city}
            disabled={isDisabled}
            onChangeText={(v) => {
              setIsSaveActive(true);
              setFirmDetails({
                ...firmDetails,
                physicalAddress: {
                  ...firmDetails.physicalAddress,
                  apartment: v,
                },
              });
            }}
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
              selectedValue={firmDetails?.physicalAddress?.state}
              changeSelected={(v) => {
                setIsSaveActive(true);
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
              value={
                workspaceData?.businessDetails?.physicalAddress?.country ??
                workspaceData?.address?.country ??
                'India'
              }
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
  cardStyle: {
    marginLeft: 10,
    marginRight: 'auto',
    marginTop: 10,
    paddingHorizontal: 20,
    width: '98.6%',
    height: '99%',
    borderRadius: 4,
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
    fontSize: '12rem',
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
    fontSize: '16rem',
  },
  sectionTitle: {
    fontSize: '16rem',
    marginBottom: '10rem',
    color: '#ffffff',
  },
  loginButton: {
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
  },
  placeholderTextstyle: {},
  imageStyle: {
    marginTop: '25rem',
  },
});
