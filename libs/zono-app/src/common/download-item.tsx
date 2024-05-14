import React, { useEffect, useState } from 'react';
import {
  Alert,
  PermissionsAndroid,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator } from 'react-native-paper';
import ReactNativeBlobUtil from 'react-native-blob-util';
import _ from 'lodash';
import { getConfigValue } from '../helpers';
import Share from 'react-native-share';
import {
  getSelectedPrincipalAccount,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SCREEN_WIDTH } from '@gorhom/bottom-sheet';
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
  const accessToken = useAppSelector(getUserData)?.token;
  const setLoading = (state: boolean) => {
    setIsDownloading(state);
  };

  const onPressViewDocument = async () => {
    await shareFile(
      fileName,
      isUrl ? apiEndPoint : `${getConfigValue('API_ENDPOINT')}${apiEndPoint}`,
      accessToken,
      setLoading,
      true,
      format,
      isSignedUrl,
      requestBody
    );
  };

  const shareFile = async (
    fileName: string,
    url: string,
    accessToken: string,
    setLoading: (state: boolean) => void,
    download = false,
    type = 'pdf',
    isSignedUrl = false,
    requestBody?: any
  ) => {
    setLoading(true);
    const dirs = ReactNativeBlobUtil.fs.dirs;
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

    const requestPermission = async () => {
      if (Platform.OS === 'android') {
        await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS['WRITE_EXTERNAL_STORAGE']
        );
        await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS['READ_EXTERNAL_STORAGE']
        );
      }
    };

    requestPermission();

    ReactNativeBlobUtil.config({
      fileCache: true,
      appendExt: type,
      path: `${dirs.DownloadDir}/${filename}`,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        mime: getMimeType(type),
        path: `${dirs.DownloadDir}/${filename}`,
      },
    })
      .fetch(
        requestBody ? 'POST' : 'GET',
        url,
        isSignedUrl
          ? {
              'Content-Type': getMimeType(type),
            }
          : {
              Accept: getMimeType(type),
              'Content-Type': getMimeType(type),
              Authorization: `Bearer ${accessToken}`,
            },
        requestBody ? JSON.stringify(requestBody) : null
      )
      .then(async (res) => {
        if (!download) {
          const base64 = await res.base64();
          const base64Data = `data:${getMimeType(type)};base64,` + base64;
          //const base64Data = `data:application/pdf;base64,` + base64;
          // To Do
          // Share.open({ url: base64Data });
        }
        setLoading && setLoading(false);
        onClose?.();
      })
      .catch((ex) => {
        setLoading && setLoading(false);
        console.log(ex, 'DOWLOAD ERROR');
        onClose?.();
        Alert.alert('Something went wrong, please try again');
      });
  };

  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV6]}>
      <View style={[globalStyles.flexColumn]}>
        {isShowText && (
          <Text
            style={[
              globalStyles.poppinMedium16,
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
              globalStyles.poppinMedium12,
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
