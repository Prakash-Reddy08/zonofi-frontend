import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { fontConfig } from '../fonts/fonts';
import { colors } from '../colors/colors';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import { getDocumentAsync } from '../helpers';
import { FileUploadOutput } from '../types';

/* eslint-disable-next-line */
export interface UploadOptionProps {
  label: string;
  title: string;
  info: string;
  onUpload: () => void;
}

export const UploadOption: React.FC<UploadOptionProps> = ({
  label,
  title,
  info,
  onUpload,
}) => {
  const [fileUploaded, setFileuploaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<boolean>();
  const [output, setOutPut] = useState<FileUploadOutput[]>();

  const getFileSize = (bytes: number) => {
    if (bytes < 1024) {
      return `${bytes} bytes`;
    } else {
      const kb = bytes / 1024;
      if (kb < 1024) {
        return `${kb.toFixed(2)} kb`;
      } else {
        const mb = kb / 1024;
        return `${mb.toFixed(2)} mb`;
      }
    }
  };

  const upload = async () => {
    setLoading(true);
    const result = await getDocumentAsync({});
    if (result) {
      const success = result.type === 'success';
      if (success) {
        setOutPut(result?.output);
        setSuccess(success);
        onUpload();
        setFileuploaded(true);
      }
    } else {
      setSuccess(false);
    }
    setLoading(false);
  };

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
              size={16}
              color={colors.eerieBlack.teritiary}
            />
            <Text style={styles.regularText}>{title}</Text>
          </View>
          <Text style={styles.italicText}>{info}</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.container}>
          <View style={[styles.row, { justifyContent: 'space-between' }]}>
            <View>
              <View style={styles.row}>
                <Icon
                  type="antdesign"
                  name="file1"
                  size={16}
                  color={colors.eerieBlack.teritiary}
                />
                <Text style={[styles.regularText, { paddingLeft: 10 }]}>
                  {output && output[0].name}
                </Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.italicText}>
                  {`${getFileSize(output ? output[0].file.size : 0)} - `}
                </Text>
                <Text
                  style={[styles.italicText, { color: colors.apple.color }]}
                >
                  {success ? 'Uploaded' : 'Upload Error'}
                </Text>
              </View>
            </View>
            {success ? (
              <Icon
                type="ionicon"
                name="close"
                color={colors.gray.primary}
                size={16}
                onPress={() => setFileuploaded(false)}
              />
            ) : (
              <Icon
                type="ionicon"
                name="reload"
                color={colors.apple.color}
                size={16}
                onPress={upload}
              />
            )}
          </View>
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
    borderWidth: 1,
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
  italicText: {
    ...fontConfig.default.segoeItalic,
    fontSize: 12,
    lineHeight: 16,
    color: colors.manatee.color,
    textAlign: 'center',
  },
});

export default UploadOption;
