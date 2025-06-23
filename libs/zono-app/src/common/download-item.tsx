import React, { useState } from 'react';
import {
  Alert,
  PermissionsAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator } from 'react-native-paper';
import ReactNativeBlobUtil from 'react-native-blob-util';
import _ from 'lodash';
import { getConfigValue, isAndroid } from '@zonofi/common';
import { getToken, useAppSelector } from '@zonofi/seller-rtk-store';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import { Text } from './text';
interface DownloadItemProps {
  displayText?: string;
  fileName: string;
  onDownload?: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  format: string;
  isDownloadComplete?: boolean;
  subText?: string;
  apiEndPoint?: string;
  onClose: () => void;
  requestBody?: object;
  isUrl?: boolean;
  isShowText?: boolean;
  iconColor?: string;
  isSignedUrl?: boolean;
}

const mimeMap = {
  csv: 'text/csv',
  pdf: 'application/pdf',
};

const reqNotificationObj = {
  title: 'Storage Permission',
  message: 'This app needs access to your storage to download files.',
  buttonNeutral: 'Ask Me Later',
  buttonNegative: 'Cancel',
  buttonPositive: 'OK',
};

const requestPermission = async () => {
  try {
    let granted;
    if (isAndroid()) {
      granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        reqNotificationObj
      );
      granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        reqNotificationObj
      );
    }
    return true;
  } catch (err) {
    console.warn(err);
    return false;
  }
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
  apiEndPoint = '',
  requestBody,
  isUrl = false,
  onClose,
  isShowText = true,
  iconColor,
  isSignedUrl = false,
}) => {
  const [isFileExists, setIsFileExists] = useState<boolean | null>(null);
  const [isDownloading, setIsDownloading] = React.useState(false);
  const filename = `${fileName?.replace(/\//g, '_')}.${format}`;
  const accessToken = useAppSelector(getToken);
  const setLoading = (state: boolean) => {
    setIsDownloading(state);
  };
  const dirs = ReactNativeBlobUtil.fs.dirs;
  const filePath = `${dirs.DownloadDir}/${fileName}.${format}`;
  const checkFileExists = async () => {
    const fileExists = await ReactNativeBlobUtil.fs.exists(filePath);
    setIsFileExists(fileExists);
  };

  const onPressViewDocument = async () => {
    if (isFileExists) {
      if (isAndroid()) {
        await ReactNativeBlobUtil.android.actionViewIntent(
          filePath,
          mimeMap[format]
        );
      } else {
        await ReactNativeBlobUtil.ios.openDocument(filePath);
      }
    } else {
      await shareFile(
        isUrl ? apiEndPoint : `${getConfigValue('API_ENDPOINT')}${apiEndPoint}`,
        accessToken,
        setLoading,
        true,
        format,
        isSignedUrl,
        requestBody
      );
    }
  };

  const shareFile = async (
    url: string,
    accessToken: string,
    setLoading: (state: boolean) => void,
    download = false,
    type = 'pdf',
    isSignedUrl = false,
    requestBody?: any
  ) => {
    setLoading(true);
    const getMimeType = (type: string) => {
      switch (type) {
        case 'csv':
          return 'text/csv';
        case 'pdf':
          return 'application/pdf';
        case 'image/jpeg':
          return 'image/jpeg';
        default:
          return '**/**';
      }
    };

    const hasPermission = await requestPermission();
    if (!hasPermission) {
      setLoading && setLoading(false);
      onClose?.();
      Alert.alert(
        'Permission denied',
        'Storage permission is required to download the file.'
      );
      return;
    }
    const reqMethod = requestBody ? 'POST' : 'GET';
    const reqHeaders = isSignedUrl
      ? {
          'Content-Type': 'application/json',
        }
      : {
          Accept: '*/*',
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        };
    const reqBody = requestBody ? JSON.stringify(requestBody) : null;
    ReactNativeBlobUtil.config({
      fileCache: true,
      appendExt: 'csv',
      path: filePath,
      ...(!requestBody
        ? {
            addAndroidDownloads: {
              useDownloadManager: true,
              notification: true,
              mime: getMimeType(type),
              path: filePath,
            },
          }
        : {}),
    })
      .fetch(reqMethod, url, reqHeaders, reqBody)
      .then(async (res) => {
        if (!download) {
          const base64 = await res.base64();
          const base64Data = `data:${getMimeType(type)};base64,` + base64;
          //const base64Data = `data:application/pdf;base64,` + base64;
          // To Do
          // Share.open({ url: base64Data });
        }
        setLoading && setLoading(false);
        // onClose?.();
        checkFileExists();
      })
      .catch((ex) => {
        setLoading && setLoading(false);
        console.log(ex, 'DOWLOAD ERROR');
        onClose?.();
        Alert.alert('Something went wrong, please try again');
      });
  };

  React.useEffect(() => {
    checkFileExists();
  }, [filename, isLoading, isDownloadComplete]);

  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV6]}>
      <View style={[globalStyles.flexColumn]}>
        {isShowText && (
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              {
                color: disabled
                  ? colors['lightTheme'].textSecondary
                  : colors['lightTheme'].textPrimary,
                maxWidth: SCREEN_WIDTH * 0.8,
              },
            ]}
          >
            {displayText || fileName}
          </Text>
        )}
        {!_.isEmpty(subText) && (
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              {
                color: colors['lightTheme'].textSecondary,
                maxWidth: SCREEN_WIDTH * 0.8,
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
        activeOpacity={0.7}
      >
        {isDownloading ? (
          <ActivityIndicator
            size={'small'}
            color={iconColor || colors['lightTheme'].brandiesBlue}
          />
        ) : (
          <Icon
            type="feather"
            name={isFileExists ? 'eye' : 'download'}
            size={22}
            color={
              disabled
                ? colors['lightTheme'].textSecondary
                : iconColor || colors['lightTheme'].brandiesBlue
            }
          />
        )}
      </TouchableOpacity>
    </View>
  );
};
