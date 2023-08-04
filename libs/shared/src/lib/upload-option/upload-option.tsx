import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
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

/* eslint-disable-next-line */
export interface UploadOptionProps {
  label: string;
  getPresignedUrl: (mimeType: string) => Promise<string>;
  checkUpload?: (state: boolean) => void;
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
}) => {
  const [fileUploaded, setFileuploaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<boolean>();
  const [output, setOutPut] = useState<FileUploadOutput>();
  const [status, setStatus] = useState('');

  const [percentCompleted, setPercentCompleted] = useState(0);

  const onUploadProgress = (e: any) => {
    setPercentCompleted(Math.round((e.loaded * 100) / e.total));
  };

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
          } else if (!ALLOWED_MIME_TYPES.includes(file.file.type)) {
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

  return (
    <View style={styles.outerContainer}>
      <Text style={styles.boldText}>{label}</Text>
      {!fileUploaded ? (
        <TouchableOpacity style={styles.container} onPress={upload}>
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
            <Text style={styles.regularText}>{Strings.UPLOAD}</Text>
          </View>
          <Text style={styles.italicText}>
            {_.isUndefined(success) ? Strings.UPLOAD_FORMAT_LIMIT : status}
          </Text>
        </TouchableOpacity>
      ) : (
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
                {output &&
                  output.name &&
                  (output.name.length < 25 ? (
                    <Text style={styles.regularText}>{output.name}</Text>
                  ) : (
                    <CustomPopUp
                      icon={
                        <Text style={styles.regularText}>
                          {titleTruncate(output.name, 25)}
                        </Text>
                      }
                      arrow={true}
                      color={colors.manatee.primary}
                      event={'hover'}
                      content={
                        <Text style={styles.regularTextWhite}>
                          {output.name}
                        </Text>
                      }
                      padding={3}
                      border={{
                        borderRadius: 3,
                      }}
                    />
                  ))}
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
                content={<Text style={styles.regularTextWhite}>Remove</Text>}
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
                content={<Text style={styles.regularTextWhite}>Reupload</Text>}
                padding={'10px'}
                border={{
                  borderRadius: 3,
                }}
              />
            )}
          </View>
        </View>
      )}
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
});

export default UploadOption;
