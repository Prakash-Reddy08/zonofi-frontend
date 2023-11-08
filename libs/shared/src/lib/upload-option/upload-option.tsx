import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { fontConfig } from '../fonts/fonts';
import { colors } from '../colors/colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import { Strings, getDocumentAsync, titleTruncate } from '../helpers';
import { FileUploadOutput } from '../types';
import { UploadToS3 } from '../helpers';
import { ProgressBar } from 'react-native-paper';
import _ from 'lodash';
import CustomPopUp from '../custom-pop-up/custom-pop-up';
import { ThemeContext } from '../contexts/ThemeContext';

/* eslint-disable-next-line */
export interface UploadOptionProps {
  label: string;
  getPresignedUrl: (mimeType: string) => Promise<string>;
  checkUpload?: (state: boolean) => void;
  input?: boolean;
  docIcon?: any;
  onDownload?: () => void;
  isFileUploded?: boolean;
  docType?: string;
  edit?: boolean;
  onDelete?: () => void;
  customDownload?: boolean;
}

const ALLOWED_MIME_TYPES = [
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/csv',
  'text/plain',
  'application/vnd.ms-excel.sheet.binary.macroEnabled.12',
  'application/pdf',
];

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
  getPresignedUrl,
  checkUpload,
  input,
  docIcon,
  onDownload,
  isFileUploded,
  docType,
  edit = false,
  onDelete,
  customDownload = false,
}) => {
  const [fileUploaded, setFileuploaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<boolean>();
  const [output, setOutPut] = useState<FileUploadOutput>();
  const [status, setStatus] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const position = useRef(new Animated.Value(1)).current;

  const [percentCompleted, setPercentCompleted] = useState(0);

  const onUploadProgress = (e: any) => {
    setPercentCompleted(Math.round((e.loaded * 100) / e.total));
  };

  useEffect(() => {
    setFileuploaded(isFileUploded ? isFileUploded : false);
  }, [isFileUploded]);

  const upload = async () => {
    setLoading(true);
    try {
      const result = await getDocumentAsync({});
      if (result) {
        const success = result.type === 'success';
        if (success && result?.output) {
          const file = result?.output[0];
          setOutPut(file);
          const fileSize = getFileSize(file.size);
          if (fileSize.size > 5 && fileSize.unit === 'mb') {
            setStatus(Strings.FILE_SIZE_EXCEEDED_ERROR);
            setSuccess(false);
          } else if (
            !ALLOWED_MIME_TYPES.includes(file.file.type) ||
            file.name.split('.').length !== 2
          ) {
            setStatus(Strings.INVALID_FILE_FORMAT_ERROR);
            setSuccess(false);
          } else {
            const presignedUrl = await getPresignedUrl(file.file.type);
            await UploadToS3(
              presignedUrl,
              { ...file, ...file.file },
              onUploadProgress
            );
            setSuccess(success);
            setStatus(success ? Strings.UPLOADED : Strings.UPLOAD_ERROR);
          }
          setFileuploaded(true);
        }
      } else {
        setStatus(Strings.UPLOAD_ERROR);
        setSuccess(false);
      }
    } catch (error) {
      console.error(error);
      setSuccess(false);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (checkUpload) {
      checkUpload(success ?? false);
    }
  }, [success]);

  const fileSize = getFileSize(output ? output.file.size : 0);

  const _returnAnimatedTitleStyles = () => {
    return {
      top: position.interpolate({
        inputRange: [0, 1],
        outputRange: [34, 10],
      }),
      fontSize: 12,
      color: '#9295a5',
      backgroundColor: theme.enableEdit ? '#1c1d27' : theme.primary,
    };
  };

  const renderFileUpload = (containerStyles: StyleProp<ViewStyle>) => (
    <TouchableOpacity style={containerStyles} onPress={upload}>
      <View
        style={[
          styles.row,
          {
            justifyContent: 'center',
          },
        ]}
      >
        <Icon
          type="feather"
          name="upload"
          size={14}
          color={colors.eerieBlack.teritiary}
        />
        <Text style={[styles.regularText, { color: theme.input.label }]}>
          {Strings.UPLOAD}
        </Text>
      </View>
      <Text style={styles.italicText}>
        {_.isUndefined(success)
          ? customDownload
            ? Strings.UPLOAD_PDF_FORMAT
            : Strings.UPLOAD_FORMAT_LIMIT
          : status}
      </Text>
    </TouchableOpacity>
  );

  const renderTitle = () => (
    <View>
      {output
        ? output.name &&
          (output.name.length < 25 ? (
            <Text style={[styles.regularText, { color: theme.text.primary }]}>
              {output?.name}
            </Text>
          ) : (
            <CustomPopUp
              icon={
                <Text
                  style={[styles.regularText, { color: theme.text.primary }]}
                >
                  {titleTruncate(output.name, 25)}
                </Text>
              }
              arrow={true}
              color={colors.manatee.primary}
              event={'hover'}
              content={
                <Text
                  style={[
                    styles.regularTextWhite,
                    { color: theme.text.primary },
                  ]}
                >
                  {output.name}
                </Text>
              }
              padding={3}
              border={{
                borderRadius: 3,
              }}
            />
          ))
        : docType && (
            <Text style={[styles.regularText, { color: theme.text.primary }]}>
              {docType}
            </Text>
          )}
    </View>
  );

  return (
    <View>
      {input ? (
        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: theme.enableEdit ? 'transparent' : '#F7F9FD',
              borderColor: theme.input.border,
            },
          ]}
        >
          <Animated.Text
            style={[
              { color: theme.input.placeHolder, marginLeft: 10 },
              _returnAnimatedTitleStyles(),
              styles.titleStyles,
            ]}
          >
            {label}
          </Animated.Text>
          {fileUploaded ? (
            <View
              style={{
                flexDirection: 'row',
                marginTop: -6,
                alignItems: 'center',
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
                <Image
                  source={{ uri: docIcon }}
                  style={{
                    height: 15,
                    width: 15,
                    marginHorizontal: 6,
                  }}
                />
                {renderTitle()}
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  marginRight: 6,
                  height: '100%',
                  alignItems: 'center',
                }}
              >
                <TouchableOpacity
                  style={{ marginRight: 6 }}
                  onPress={() => onDownload && onDownload()}
                >
                  <Icon
                    type={'antdesign'}
                    name={'download'}
                    size={15}
                    color={
                      theme.enableEdit ? theme.input.placeHolder : '#a1a3b4'
                    }
                  />
                </TouchableOpacity>
                {edit && (
                  <TouchableOpacity
                    onPress={() => {
                      onDelete && onDelete();
                    }}
                  >
                    <Icon
                      type={'material'}
                      name={'delete-outline'}
                      size={18}
                      color={
                        theme.enableEdit ? theme.input.placeHolder : '#a1a3b4'
                      }
                    />
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ) : (
            renderFileUpload({ marginTop: -18 })
          )}
        </View>
      ) : (
        <View style={styles.outerContainer}>
          <Text style={styles.boldText}>{label}</Text>
          {!fileUploaded ? (
            renderFileUpload(styles.container)
          ) : (
            <View>
              <View
                style={[
                  styles.container,
                  !success && {
                    borderColor: colors.mediumCarmine.opacity50,
                    backgroundColor: colors.mediumCarmine.opacity5,
                  },
                ]}
              >
                <View style={[styles.row, { justifyContent: 'space-between' }]}>
                  <View>
                    <View style={styles.row}>
                      <Icon
                        type="antdesign"
                        name="file1"
                        size={16}
                        color={colors.eerieBlack.teritiary}
                        style={{ paddingRight: 10 }}
                      />
                      {renderTitle()}
                    </View>
                    <View style={styles.row}>
                      <Text style={styles.italicText}>
                        {`${fileSize.size} ${fileSize.unit} `}
                      </Text>
                      <Text
                        style={[
                          styles.italicText,
                          {
                            color: success
                              ? colors.apple.color
                              : colors.venetianRed.color,
                          },
                        ]}
                      >
                        {status}
                      </Text>
                    </View>
                  </View>
                  {success ? (
                    <CustomPopUp
                      icon={
                        <Icon
                          type="ionicon"
                          name="close"
                          color={colors.gray.primary}
                          size={16}
                          onPress={() => {
                            setFileuploaded(false);
                            setSuccess(undefined);
                          }}
                        />
                      }
                      arrow={true}
                      color={colors.manatee.primary}
                      event={'hover'}
                      content={
                        <Text style={styles.regularTextWhite}>Remove</Text>
                      }
                      padding={'10px'}
                      border={{
                        borderRadius: 3,
                      }}
                    />
                  ) : (
                    <CustomPopUp
                      icon={
                        <Icon
                          type="ionicon"
                          name="reload"
                          color={colors.apple.color}
                          size={16}
                          onPress={upload}
                        />
                      }
                      arrow={true}
                      color={colors.manatee.primary}
                      event={'hover'}
                      content={
                        <Text style={styles.regularTextWhite}>Reupload</Text>
                      }
                      padding={'10px'}
                      border={{
                        borderRadius: 3,
                      }}
                    />
                  )}
                </View>
              </View>
              {loading && percentCompleted > 0 && (
                <ProgressBar
                  progress={percentCompleted}
                  style={{
                    backgroundColor: colors.lightMossGreen.opacity50,
                    marginBottom: hp(-1),
                  }}
                  color={colors.apple.color}
                />
              )}
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: { paddingVertical: hp(1) },
  boldText: {
    ...fontConfig.default.segoeBold,
    fontSize: 14,
    lineHeight: 20,
    color: colors.manatee.color,
  },
  container: {
    marginTop: hp(1),
    paddingVertical: hp(1),
    backgroundColor: colors.antiFlashWhite.color,
    borderColor: colors.gainsBoro.color,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderRadius: 4,
    paddingHorizontal: wp(2),
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  regularText: {
    ...fontConfig.default.segoeRegular,
    fontSize: 16,
    lineHeight: 20,
    color: colors.eerieBlack.teritiary,
    textAlign: 'center',
  },
  regularTextWhite: {
    ...fontConfig.default.segoeRegular,
    fontSize: 16,
    lineHeight: 20,
    color: colors.white.color,
    textAlign: 'center',
  },
  italicText: {
    ...fontConfig.default.segoeItalic,
    fontSize: 12,
    lineHeight: 16,
    color: colors.manatee.color,
    textAlign: 'center',
  },
  titleStyles: {
    position: 'absolute',
    left: 3,
    fontSize: 12,
    marginLeft: 11,
    marginTop: -18,
    paddingHorizontal: 3,
  },
  inputContainer: {
    borderStyle: 'solid',
    marginVertical: 4,
    paddingTop: 20,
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
