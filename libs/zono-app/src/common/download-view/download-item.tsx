import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH } from '../../constants';
import Icon from 'react-native-easy-icon';
import { DownloadFileUrlData, useDownloadFile } from '../../hooks';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { isEmpty } from 'lodash';

export interface DownloadItemProps {
  onClose: () => void;
  generateDownloadPayload: (id: string, name: string) => DownloadFileUrlData;
}

export interface DownloadItemData {
  id: string;
  itemName: string;
  subText?: string;
  downloadFormat?: string;
}

interface Props extends DownloadItemProps, DownloadItemData {}

export const DownloadItem: React.FC<Props> = ({
  id: itemId,
  onClose,
  itemName,
  subText,
  generateDownloadPayload,
  downloadFormat = 'csv',
}) => {
  const saveFilePath = ReactNativeBlobUtil.fs.dirs.DownloadDir;

  const downloadPayload = generateDownloadPayload(itemId, itemName);

  const { checkFileExists, downloadFile, isFileExists, isLoading } =
    useDownloadFile({
      saveFilePath,
      downloadFormat,
      onClose,
    });

  const onDownloadPress = () => {
    downloadFile(downloadPayload);
  };

  React.useEffect(() => {
    checkFileExists(itemName);
  }, [itemName]);

  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pV6,
        globalStyles.pH24,
      ]}
    >
      <View>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            {
              color: colors['lightTheme'].textPrimary,
              maxWidth: ACTUAL_WIDTH * 0.8,
            },
          ]}
        >
          {itemName}
        </Text>
        {!isEmpty(subText) && (
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              {
                color: colors['lightTheme'].textSecondary,
                maxWidth: ACTUAL_WIDTH * 0.8,
              },
            ]}
          >
            {subText}
          </Text>
        )}
      </View>
      <TouchableOpacity
        onPress={onDownloadPress}
        disabled={isLoading}
        style={[globalStyles.pH4]}
        activeOpacity={0.7}
        hitSlop={globalStyles.hitSlopStyle}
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
            color={colors['lightTheme'].brandiesBlue}
          />
        )}
      </TouchableOpacity>
    </View>
  );
};
