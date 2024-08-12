import React, { useContext, useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  StyleProp,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  Strings,
  getDocumentAsync,
  SHARED_SVGS,
  ThemeContext,
  CustomPopUp,
  colors,
  fontConfig,
  downloadFile,
} from '@zonofi/shared';
import _ from 'lodash';
import { LoadingSpinner, WarningModal } from '@zonofi/shared';
import {
  useLazyDeleteDocumentQuery,
  useUploadWorkspaceDocumentsMutation,
  DocumentSubType,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDocumentsQuery,
  DocumentMimeTypes,
} from '@zonofi/seller-rtk-store';
import {
  FileUploadOutput,
  ResizeImages,
  UploadToS3,
  checkIsValidFile,
  RemoveFromS3,
  getS3FileSize,
} from '@zonofi/common';

/* eslint-disable-next-line */
export interface UploadOptionProps {
  label: string;
  docSubType: DocumentSubType;
  edit?: boolean;
  customDownload?: boolean;
  fileSizeLimit?: number;
  containerStyles?: StyleProp<ViewStyle>;
  documentMimeTypes: DocumentMimeTypes[];
}

export const getFileSize = (bytes: number) => {
  if (bytes < 1024) {
    return { size: bytes, unit: 'bytes' };
  }
  const kb = bytes / 1024;
  if (kb < 1024) {
    return { size: Math.round(kb * 100) / 100, unit: 'kb' };
  }
  const mb = kb / 1024;
  return { size: Math.round(mb * 100) / 100, unit: 'mb' };
};

export const UploadOption: React.FC<UploadOptionProps> = ({
  label,
  docSubType,
  edit = false,
  customDownload = false,
  fileSizeLimit = 5,
  containerStyles,
  documentMimeTypes,
}) => {
  const [fileUploaded, setFileuploaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<boolean>();
  const [output, setOutPut] = useState<FileUploadOutput>();
  const [status, setStatus] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isUploaded, setIsUploaded] = useState(false);
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();
  const [deleteDocument, deleteDocumentResponse] = useLazyDeleteDocumentQuery();
  const [getDocument, getDocumentResponse] = useLazyGetDocumentsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const [cancelUpload, setCancelUpload] = useState(false);
  const [docName, setDocName] = useState('');

  const getfileSize_ = async (url: string) => {
    const size_ = await getS3FileSize(url);
    if (Number(size_) !== 0) {
      const { size, unit } = getFileSize(Number(size_));
      setStatus(`File size ${size}${unit}`);
    }
  };

  const [percentCompleted, setPercentCompleted] = useState(0);

  const onUploadProgress = (e: any) => {
    setPercentCompleted(Math.round((e.loaded * 100) / e.total));
  };
  const entityId = `${docSubType}-${workspaceId}`;

  const snakeToNormal = (snakeCaseString: string): string => {
    return snakeCaseString.replace(/_/g, ' ');
  };

  const renderWarningMessage = (
    <Text>
      <strong>{warningMessage}</strong>
    </Text>
  );

  useEffect(() => {
    const payload = {
      documentType: 'customer',
      sequenceNo: '1',
      workspaceId,
    };
    getDocument({
      ...payload,
      subType: docSubType,
      entityId,
    });
  }, []);

  React.useEffect(() => {
    if (
      getDocumentResponse?.isSuccess &&
      getDocumentResponse?.data?.length > 0
    ) {
      setFileuploaded(true);
      const url = getDocumentResponse?.data[0]?.url;
      getfileSize_(url);
      const fileName = url.substring(
        url.lastIndexOf('/') + 1,
        url.indexOf('?')
      );
      const fileExtension = fileName.substring(fileName.lastIndexOf('.') + 1);
      setDocName(`${docSubType}.${fileExtension}`);
    }
  }, [getDocumentResponse]);

  const getPresignedUrl = async (mimeType: string) => {
    const response = await uploadDocument({
      workspaceId,
      documentType: 'customer',
      entityId,
      mimeType: mimeType,
      subType: docSubType,
      sequenceNo: '1',
    }).unwrap();
    return response.presignedUrl;
  };

  const onDelete = async (deleteWithoutWarning: boolean) => {
    setWarningMessage(
      `Are you sure, want to remove ${snakeToNormal(docSubType)} document`
    );
    const response = await deleteDocument({
      documentType: 'customer',
      entityId,
      subType: docSubType,
      sequenceNo: '1',
      workspaceId,
    });
    deleteWithoutWarning
      ? response?.data?.forEach(async (x) => {
          await RemoveFromS3(x?.url);
        })
      : setOpenWarningModal(true);
    if (!_.isEmpty(response?.data && deleteWithoutWarning)) {
      setCancelUpload(false);
      setFileuploaded(false);
    } else {
      setCancelUpload(false);
    }
  };

  const handleDeleteDocument = () => {
    if (!_.isEmpty(deleteDocumentResponse?.data)) {
      deleteDocumentResponse?.data?.forEach(async (x) => {
        try {
          const res = await RemoveFromS3(x?.url);
          if (res) {
            setFileuploaded(false);
          }
        } catch (e) {
          console.log('error', e);
        }
      });
    }
    setOpenWarningModal(false);
  };

  const onDownload = async () => {
    const response = await getDocument({
      documentType: 'customer',
      sequenceNo: '1',
      workspaceId,
      subType: docSubType,
      entityId,
    });

    const url = response?.data ? response?.data[0].url : '';

    const fileName = url.substring(url.lastIndexOf('/') + 1, url.indexOf('?'));
    const fileExtension = fileName.substring(fileName.lastIndexOf('.') + 1);
    if (url.length > 0) {
      downloadFile(url, `${docSubType}-document.${fileExtension}`);
    }
  };

  useEffect(() => {
    if (fileUploaded && cancelUpload) {
      setFileuploaded(false);
      onDelete(true);
    }
  }, [fileUploaded]);

  const upload = async () => {
    try {
      const result = await getDocumentAsync({});
      if (result) {
        setLoading(true);
        setSuccess(undefined);
        const success = result.type === 'success';
        if (success && result?.output) {
          const file = result?.output[0];
          const resizedPics: any = await ResizeImages([file]);
          setOutPut(file);
          console.log('type', file.file.type);
          const extension = file.name?.split('.')[1];
          setDocName(`${docSubType}.${extension}`);
          const fileSize = getFileSize(file.size);

          const path =
            file.file.type === DocumentMimeTypes.JPEG ||
            file.file.type === DocumentMimeTypes.PNG
              ? resizedPics[0].path
              : file.uri;

          if (fileSize.size > fileSizeLimit && fileSize.unit === 'mb') {
            setStatus(
              fileSizeLimit === 2
                ? Strings.FILE_SIZE_EXCEEDED_ERROR_
                : Strings.FILE_SIZE_EXCEEDED_ERROR
            );
            setSuccess(false);
          } else if (!checkIsValidFile(file.file, documentMimeTypes)) {
            setStatus(Strings.INVALID_FILE_FORMAT_ERROR);
            setSuccess(false);
            setFileuploaded(true);
          } else {
            const presignedUrl = await getPresignedUrl(file.file.type);
            const mediaItem = {
              uri: path,
              type: file.file.type,
            };
            await UploadToS3({
              presignedUrl,
              file: { ...mediaItem },
              onUploadProgress,
            });
            setIsUploaded(true);
            setSuccess(success);
            setStatus(
              success
                ? `File size ${fileSize.size}${fileSize.unit}`
                : Strings.UPLOAD_ERROR
            );
            setLoading(false);
            setPercentCompleted(0);
          }
          setFileuploaded(true);
        }
      } else {
        setStatus(Strings.UPLOAD_ERROR);
        setSuccess(false);
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
      setSuccess(false);
    }
    setLoading(false);
  };

  useEffect(() => {
    setFileuploaded(success ?? false);
  }, [success]);

  const renderLabel = () => {
    return (
      <Text style={[styles.regularText, { color: theme.input.label }]}>
        {`${Strings.UPLOAD} ${label}`}
      </Text>
    );
  };

  const renderReUpload = () => (
    <CustomPopUp
      icon={
        <Icon
          type="ionicon"
          name="reload"
          color={colors.apple.color}
          size={16}
          onPress={upload}
          style={{ marginRight: 5 }}
        />
      }
      arrow={true}
      color={colors.manatee.primary}
      event={'hover'}
      content={
        <Text style={[styles.regularTextWhite, { fontSize: 14 }]}>
          Re-Upload
        </Text>
      }
      padding={'5px'}
      border={{
        borderRadius: 3,
      }}
    />
  );

  const renderFileUpload = (containerStyles: StyleProp<ViewStyle>) => (
    <TouchableOpacity
      style={containerStyles}
      onPress={upload}
      disabled={cancelUpload}
    >
      <View style={[styles.row]}>
        <Image
          source={{ uri: SHARED_SVGS.UploadIcon }}
          style={{
            height: 32,
            width: 32,
            marginHorizontal: 9,
          }}
        />
        <View style={styles.column}>
          {renderLabel()}
          <Text style={[styles.italicText, { textAlign: 'left' }]}>
            {cancelUpload
              ? 'Cancelling...'
              : customDownload
              ? Strings.UPLOAD_PDF_FORMAT
              : Strings.UPLOAD_FORMAT_LIMIT}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const isSuccess = success || _.isUndefined(success);

  return (
    <>
      <View
        style={[
          styles.inputContainer,
          {
            backgroundColor: theme.enableEdit ? 'transparent' : '#F7F9FD',
            borderColor: theme.input.border,
            borderStyle: 'dashed',
          },
          containerStyles,
        ]}
      >
        {fileUploaded || loading ? (
          <View
            style={{
              flexDirection: 'row',
              height: '100%',
              alignItems: 'center',
              width: '100%',
              justifyContent: 'space-between',
              zIndex: 1000,
            }}
          >
            <View
              style={{
                height: '100%',
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              {loading ? (
                <LoadingSpinner
                  size={'small'}
                  color="#6ABE4D"
                  containerStyle={{ marginHorizontal: 10 }}
                />
              ) : (
                <Image
                  source={{
                    uri: isSuccess
                      ? SHARED_SVGS.DocIcon
                      : SHARED_SVGS.UploadIcon,
                  }}
                  style={{
                    height: isSuccess ? 26 : 32,
                    width: isSuccess ? 19.81 : 32,
                    marginRight: 10,
                    marginLeft: 13,
                  }}
                />
              )}
              <View style={{ flexDirection: 'column' }}>
                <Text
                  style={[styles.regularText, { color: theme.text.primary }]}
                >
                  {docName}
                </Text>
                <Text
                  style={[
                    styles.italicText,
                    {
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      color: isSuccess
                        ? colors.grey.primary
                        : colors.venetianRed.color,
                      textAlign: 'left',
                    },
                  ]}
                >
                  {loading ? `Uploading ${percentCompleted}% of 100%` : status}
                </Text>
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                marginRight: 6,
                height: '100%',
                alignItems: 'center',
              }}
            >
              {isSuccess && !loading && (
                <>
                  {customDownload && (
                    <TouchableOpacity
                      style={{ marginRight: 10 }}
                      onPress={() => onDownload && onDownload()}
                    >
                      <Icon
                        type={'antdesign'}
                        name={'download'}
                        size={16}
                        color={
                          theme.enableEdit ? theme.input.placeHolder : '#a1a3b4'
                        }
                      />
                    </TouchableOpacity>
                  )}

                  {edit && (
                    <TouchableOpacity
                      onPress={() => {
                        onDelete(false);
                      }}
                      style={{ marginRight: 5 }}
                    >
                      <Image
                        source={{ uri: SHARED_SVGS.DeleteIcon }}
                        style={{ height: 17, width: 17 }}
                      />
                    </TouchableOpacity>
                  )}
                </>
              )}
              {isSuccess === false && !loading && renderReUpload()}
              {loading && (
                <TouchableOpacity
                  onPress={() => {
                    setCancelUpload(true);
                    setFileuploaded(false);
                    setLoading(false);
                  }}
                  style={{ marginRight: 3 }}
                >
                  <Icon
                    type="antdesign"
                    name="closecircle"
                    color={'#808285'}
                    size={16}
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>
        ) : (
          renderFileUpload({ marginTop: 0 })
        )}
      </View>
      <WarningModal
        open={openWarningModal}
        heading={''}
        content={renderWarningMessage}
        cancelButton={{
          text: 'Cancel',
          onPress: () => setOpenWarningModal(false),
        }}
        primaryButton={{
          text: 'Remove',
          onPress: handleDeleteDocument,
        }}
        onClose={() => setOpenWarningModal(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  column: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  regularText: {
    ...fontConfig.default.segoeRegular,
    fontSize: 16,
    lineHeight: 20,
    color: colors.eerieBlack.teritiary,
  },
  regularTextWhite: {
    ...fontConfig.default.segoeRegular,
    fontSize: 16,
    lineHeight: 20,
    color: colors.white.color,
    textAlign: 'center',
  },
  italicText: {
    ...fontConfig.default.segoeRegular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.grey.primary,
    textAlign: 'center',
  },
  inputContainer: {
    borderStyle: 'solid',
    marginVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#29346280',
    borderWidth: 1,
    height: 50,
    borderRadius: 6,
    marginBottom: 25,
    marginTop: -10,
    width: 400,
    marginRight: 15,
    zIndex: 0,
  },
});

export default UploadOption;
