import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator } from 'react-native-paper';
import ReactNativeBlobUtil from 'react-native-blob-util';
import _ from 'lodash';

interface DownloadItemProps {
  displayText?: string;
  fileName: string;
  onDownload: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  format: string;
  isDownloadComplete?: boolean;
  subText?: string;
}

const mimeMap = {
  csv: 'text/csv',
  pdf: 'application/pdf',
};

export const DownloadItem: React.FC<DownloadItemProps> = ({
  fileName,
  displayText,
  onDownload,
  isLoading = false,
  disabled = false,
  format,
  isDownloadComplete,
  subText = '',
}) => {
  const [isFileExists, setIsFileExists] = useState<boolean | null>(null);
  const filename = `${fileName?.replace(/\//g, '_')}.${format}`;
  const filePath = `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${filename}`;

  const checkFileExists = async () => {
    const fileExists = await ReactNativeBlobUtil.fs.exists(filePath);
    setIsFileExists(fileExists);
  };

  const onPressViewDocument = () => {
    if (isFileExists) {
      ReactNativeBlobUtil.android.actionViewIntent(filePath, mimeMap[format]);
    } else {
      onDownload();
      checkFileExists();
    }
  };

  useEffect(() => {
    checkFileExists();
  }, [filename, isLoading, isDownloadComplete]);

  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV6]}>
      <View style={[globalStyles.flexColumn]}>
        <Text
          style={[
            globalStyles.poppinMedium16,
            {
              color: disabled
                ? colors['lightTheme'].textSecondary
                : colors['lightTheme'].textPrimary,
            },
          ]}
        >
          {displayText || fileName}
        </Text>
        {!_.isEmpty(subText) && (
          <Text
            style={[
              globalStyles.poppinMedium12,
              {
                color: colors['lightTheme'].textSecondary,
              },
            ]}
          >
            {subText}
          </Text>
        )}
      </View>
      <TouchableOpacity
        onPress={onPressViewDocument}
        disabled={disabled || isLoading}
        style={[globalStyles.pH4]}
      >
        {isLoading ? (
          <ActivityIndicator
            size={'small'}
            color={colors['lightTheme'].brandiesBlue}
          />
        ) : (
          <Icon
            type="feather"
            name={isFileExists ? 'eye' : 'download'}
            size={22}
            color={
              disabled
                ? colors['lightTheme'].textSecondary
                : colors['lightTheme'].brandiesBlue
            }
          />
        )}
      </TouchableOpacity>
    </View>
  );
};
