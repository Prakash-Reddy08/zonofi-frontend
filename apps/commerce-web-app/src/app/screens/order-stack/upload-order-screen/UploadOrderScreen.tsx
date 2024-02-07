import React, { useContext, useEffect, useRef, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  ThemeContext,
  Strings,
  Button,
  colors,
  getFileSize,
  Modal,
  checkIsValidFile,
  SHARED_SVGS,
  ExcelPreview,
} from '@zonofi/shared';
import { Animated, Image, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import IframeComm from 'react-iframe-comm';
interface fileData {
  uri: string;
  type: string;
  data: any;
}

export interface UploadOrderScreenProps {
  fileUploaded: boolean;
  uploadedFileDetails: File;
  openFileSelector: () => void;
  uploadFile: () => void;
  cancelUpload: () => void;
  fileData: fileData;
}

export const UploadOrderScreen: React.FC<UploadOrderScreenProps> = ({
  fileUploaded,
  uploadedFileDetails,
  openFileSelector,
  uploadFile,
  cancelUpload,
  fileData,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const textStyle = {
    color: theme.text.primary,
  };
  const [error, setError] = useState('');
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [cancelUploadWarningModal, setCancelUploadWarningModal] =
    useState(false);
  const slideAnim = useRef(new Animated.Value(0)).current;

  const animations = () => {
    if (fileUploaded) {
      Animated.timing(slideAnim, {
        toValue: -200,
        duration: 170,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 0, // center
        duration: 170,
        useNativeDriver: true,
      }).start();
    }
  };

  useEffect(() => {
    animations();
  }, [fileUploaded]);

  useEffect(() => {
    if (uploadedFileDetails) {
      const fileSize = getFileSize(uploadedFileDetails.size);
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      } else if (!checkIsValidFile(uploadedFileDetails)) {
        setError(Strings.INVALID_FILE_FORMAT_ERROR);
      } else {
        setFileSize(fileSize);
        setError('');
      }
    }
  }, [uploadedFileDetails]);

  const renderPdfPreview = (uri: string) => {
    const attributes = {
      src: `${uri}`,
      width: '100%',
      height: '100%',
      frameBorder: 0,
    };
    return (
      <View style={{ width: 500, minHeight: 600 }}>
        <IframeComm
          attributes={{ ...attributes }}
          handleReceiveMessage={() => {}}
        />
      </View>
    );
  };

  const renderCancelUploadModal = () => {
    return (
      <View>
        <View style={styles.warningModalContentSectionOne}>
          <View style={styles.warningModalIconContainer}>
            <Image
              source={{ uri: SHARED_SVGS.WarningIcon }}
              style={{
                height: 100,
                width: 100,
              }}
            />
          </View>
          <View style={[styles.warningModalTitleContainer]}>
            <Text
              style={[
                styles.warningModalTitle,
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              Warning!
            </Text>
          </View>
          <View style={[styles.warningModalDescriptionContainer, {}]}>
            <Text
              style={[
                styles.warningModalDescription,
                {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              Do you want to cancel upload order ?
            </Text>
          </View>
        </View>
        <View style={styles.warningModalButtonContainer}>
          <TouchableOpacity
            style={[styles.warningModalReturnButton]}
            onPress={() => {
              cancelUpload();
              setCancelUploadWarningModal(false);
            }}
          >
            <Text
              style={[
                styles.warningCancelButtonText,
                {
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  color: theme.text.primary,
                },
              ]}
            >
              Yes (confirm)
            </Text>
          </TouchableOpacity>
          <Button
            variant={'gradient'}
            text={'No'}
            onPress={() => setCancelUploadWarningModal(false)}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              {
                fontFamily: theme.fontConfig.medium.fontFamily,
                color: colors.white.color,
              },
              { ...styles.warningModalButton },
            ]}
            outerStyle={styles.warningModalButtonOuterStyle}
          />
        </View>
      </View>
    );
  };

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <View
        style={[
          styles.contentContainer,
          {
            backgroundColor: theme.dropDown.background,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.contentMain,
            {
              transform: [
                {
                  translateX: slideAnim,
                },
              ],
            },
          ]}
        >
          <View style={styles.contentSectionOne}>
            <Text
              style={[
                textStyle,
                styles.title,
                {
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              {Strings.UPLOAD_ORDER}
            </Text>
            <Text
              style={[
                textStyle,
                {
                  fontFamily: theme.fontConfig.light.fontFamily,
                },
              ]}
            >
              {Strings.UPLOAD_ORDER_DESC}
            </Text>
          </View>
          <View style={styles.contentSectionTwo}>
            {fileUploaded ? (
              <View
                style={[
                  styles.fileBox,
                  { backgroundColor: theme.dropDown.primary },
                ]}
              >
                <Icon
                  type="antdesign"
                  name="file1"
                  color={textStyle.color}
                  size={24}
                  style={styles.uploadIcon}
                />
                <Text
                  style={[
                    textStyle,
                    styles.fileName,
                    {
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    },
                  ]}
                >
                  {uploadedFileDetails?.name}
                </Text>
                <View style={styles.flexRow}>
                  <Text style={[styles.fileTypes, theme.fontConfig.italic]}>
                    {`${fileSize.size} ${fileSize.unit} - `}
                  </Text>
                  <Text
                    style={[
                      styles.fileTypes,
                      {
                        ...theme.fontConfig.italic,
                        color: !_.isEmpty(error)
                          ? theme.status.danger
                          : theme.status.success,
                      },
                    ]}
                  >
                    {!_.isEmpty(error) ? error : `Uploaded`}
                  </Text>
                </View>
                <View
                  style={{
                    backgroundColor: !_.isEmpty(error)
                      ? theme.status.danger
                      : theme.status.success,
                    height: 3,
                    borderRadius: 5,
                    width: 150,
                    alignSelf: 'center',
                    marginVertical: 10,
                  }}
                />
                {!_.isEmpty(error) ? (
                  <Text
                    style={{
                      ...theme.fontConfig.bold,
                      color: colors.steelBlue.color,
                      fontSize: 14,
                    }}
                    onPress={() => cancelUpload()}
                  >
                    Reupload File
                  </Text>
                ) : (
                  <Text
                    style={{
                      ...theme.fontConfig.bold,
                      color: colors.steelBlue.color,
                      fontSize: 14,
                    }}
                    onPress={() => setCancelUploadWarningModal(true)}
                  >
                    Cancel Upload
                  </Text>
                )}
              </View>
            ) : (
              <TouchableOpacity
                style={[
                  styles.fileBox,
                  { backgroundColor: theme.dropDown.primary },
                ]}
                onPress={openFileSelector}
              >
                <Icon
                  type="feather"
                  name="upload"
                  color={textStyle.color}
                  size={24}
                  style={styles.uploadIcon}
                />
                <Text
                  style={[
                    textStyle,
                    {
                      fontFamily: theme.fontConfig.regular.fontFamily,
                    },
                  ]}
                >
                  Upload Order File
                </Text>
                <Text
                  style={[
                    styles.fileTypes,
                    {
                      fontFamily: theme.fontConfig.italic.fontFamily,
                    },
                  ]}
                >
                  {Strings.UPLOAD_ORDER_FILE_TYPES}
                </Text>
              </TouchableOpacity>
            )}
          </View>
          <Button
            disabled={!(fileUploaded && _.isEmpty(error))}
            variant={fileUploaded && _.isEmpty(error) ? 'gradient' : 'plain'}
            text={'Continue'}
            onPress={uploadFile}
            gradientColors={Object.values(theme.gradientButton)}
            plainColor={theme.disabledButton.background}
            style={styles.button}
            textStyle={[
              theme.fontConfig.bold,
              {
                alignSelf: 'center',
                color:
                  fileUploaded && _.isEmpty(error)
                    ? colors.white.color
                    : theme.disabledButton.text,
              },
            ]}
          />
        </Animated.View>
        {fileUploaded && <ExcelPreview fileData={fileData} />}
      </View>
      <Modal
        open={cancelUploadWarningModal}
        onClickClose={() =>
          setCancelUploadWarningModal(!cancelUploadWarningModal)
        }
        modalContent={renderCancelUploadModal()}
        customModalStyle={{
          width: '30%',
          padding: '2%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    margin: 10,
    marginTop: 0,
    paddingHorizontal: '2%',
    paddingVertical: '2%',
    borderRadius: 6,
    flex: 1,
    minHeight: '89vh',
    maxHeight: '89vh',
    flexDirection: 'row',
    textAlign: 'center',
    justifyContent: 'center',
  },
  contentMain: {
    width: '40%',
    height: '100%',
    alignSelf: 'center',

    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '80vh',
  },
  contentSectionOne: {
    // flex: 1,
    height: '30%',
  },
  title: {
    fontWeight: '800',
    fontSize: 30,
  },
  contentSectionTwo: {
    // flex: 1,
    height: '62.5%',
    textAlign: 'left',
  },
  fileBox: {
    width: '100%',
    height: '50%',
    border: '2px dashed #D5DBE8',
    padding: '5%',
    textAlign: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  button: {
    marginBottom: 10,
    minHeight: 54,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    borderRadius: 8,
  },
  nextStep: {
    color: '#9295A5',
  },
  fileTypes: {
    color: '#9295A5',
  },
  buttonText: {
    color: '#808285',
  },
  uploadIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1%',
  },
  fileName: {
    marginBottom: 6,
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },

  warningModalContentSectionOne: {
    width: '80%',
    marginHorizontal: 'auto',
    alignItems: 'center',
  },
  warningModalIconContainer: {
    marginVertical: '5%',
  },
  warningModalTitleContainer: {
    marginVertical: '3%',
  },
  warningModalTitle: {
    fontSize: 26,
  },
  warningModalDescriptionContainer: {
    marginVertical: '8%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  warningModalDescription: {
    fontSize: 15,
    marginBottom: '2%',
  },
  warningModalButtonContainer: {
    marginVertical: '2%',
    fontSize: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  warningModalReturnButton: {
    width: '45%',
    marginRight: '1%',
    paddingVertical: '1%',
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'center',
  },
  warningModalButton: {
    fontSize: 15,
  },
  warningModalButtonOuterStyle: {
    width: '45%',
  },
  warningCancelButtonText: {
    color: '#5281B0',
  },
});
