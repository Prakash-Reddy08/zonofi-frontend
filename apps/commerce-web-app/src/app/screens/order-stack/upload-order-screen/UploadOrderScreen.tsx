import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  ThemeContext,
  Strings,
  Button,
  colors,
  getFileSize,
} from '@zonofi/shared';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';
import _ from 'lodash';

export interface UploadOrderScreenProps {
  fileUploaded: boolean;
  uploadedFileDetails: File;
  openFileSelector: () => void;
  uploadFile: () => void;
  cancelUpload: () => void;
}

const ALLOWED_MIME_TYPES = [
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/csv',
  'text/plain',
  'application/vnd.ms-excel.sheet.binary.macroEnabled.12',
  'application/pdf',
];

export const UploadOrderScreen: React.FC<UploadOrderScreenProps> = ({
  fileUploaded,
  uploadedFileDetails,
  openFileSelector,
  uploadFile,
  cancelUpload,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const textStyle = {
    color: theme.text.primary,
  };
  const [error, setError] = useState('');
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });

  useEffect(() => {
    if (uploadedFileDetails) {
      const fileSize = getFileSize(uploadedFileDetails.size);
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      } else if (!ALLOWED_MIME_TYPES.includes(uploadedFileDetails.type)) {
        setError(Strings.INVALID_FILE_FORMAT_ERROR);
      } else {
        setFileSize(fileSize);
        setError('');
      }
    }
  }, [uploadedFileDetails]);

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
        <View style={styles.contentMain}>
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
                  type="feather"
                  name="upload"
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
                <Text
                  style={{
                    ...theme.fontConfig.bold,
                    color: colors.steelBlue.color,
                    fontSize: 14,
                  }}
                  onPress={cancelUpload}
                >
                  Cancel Order
                </Text>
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
            textStyle={[
              theme.fontConfig.bold,
              {
                color:
                  fileUploaded && _.isEmpty(error)
                    ? colors.white.color
                    : theme.disabledButton.text,
              },
            ]}
          />
        </View>
      </View>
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
    textAlign: 'center',
  },
  contentMain: {
    width: '40%',
    height: '100%',
    alignSelf: 'center',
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
    flex: 1,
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
    padding: 15,
    borderRadius: 6,
    backgroundColor: '#DFE0E0',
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
});
