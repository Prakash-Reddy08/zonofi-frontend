import React, { useContext, useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  ThemeContext,
  Strings,
  // getDocumentAsync,
  Button,
  colors,
  FileUploadOutput,
} from '@zonofi/shared';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';
// import {
//   getPrincipalWorkspaceDetails,
//   getSelectedPrincipal,
//   useAppSelector,
//   useUploadOrderFileMutation,
// } from '@zonofi/seller-rtk-store';

export interface UploadOrderScreenProps {
  fileUploaded: boolean;
  uploadedFileDetails: FileUploadOutput;
  openFileSelector: ()=>void;
  uploadFile: () => void;
}

export const UploadOrderScreen: React.FC<UploadOrderScreenProps> = ({
  fileUploaded,
  uploadedFileDetails,
  openFileSelector,
  uploadFile,

}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const textStyle = {
    color: theme.text.primary,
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
                <View
                  style={styles.flexRow}
                >
                  <Text
                    style={[
                      styles.fileTypes,
                      {
                        fontFamily: theme.fontConfig.italic.fontFamily,
                      },
                    ]}
                  >
                    {uploadedFileDetails?.size}
                    {' - '}
                  </Text>
                  <Text
                    style={[
                      styles.fileTypes,
                      {
                        fontFamily: theme.fontConfig.italic.fontFamily,
                        color: theme.status.success,
                      },
                    ]}
                  >
                    Uploaded
                  </Text>
                </View>
              </View>
            ) : (
              <TouchableOpacity
                style={[
                  styles.fileBox,
                  { backgroundColor: theme.dropDown.primary },
                ]}
                onPress={openFileSelector}
              >
                {/* <View
                  style={[
                    styles.fileBox,
                    { backgroundColor: theme.dropDown.primary },
                  ]}
                > */}{' '}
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
                {/* </View> */}
              </TouchableOpacity>
            )}
          </View>
          {fileUploaded ? (
            <Button
              variant={'gradient'}
              text={'Continue'}
              onPress={uploadFile}
              gradientColors={Object.values(theme.gradientButton)}
              textStyle={[
                {
                  fontFamily: theme.fontConfig.bold.fontFamily,
                  color: colors.white.color,
                },
              ]}
              outerStyle={{}}
            />
          ) : (
            <TouchableOpacity style={[styles.button]} onPress={null}>
              <Text
                style={[
                  styles.buttonText,
                  {
                    fontFamily: theme.fontConfig.bold.fontFamily,
                  },
                ]}
              >
                Continue
              </Text>
            </TouchableOpacity>
          )}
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
  }
});
