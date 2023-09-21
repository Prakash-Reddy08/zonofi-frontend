import React, { useEffect, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator } from 'react-native-paper';
// import ReactNativeBlobUtil from 'react-native-blob-util';

interface InvoiceItemProps {
  invoiceNo: string;
  onDownload: () => void;
  isLoading?: boolean;
  disabled?: boolean;
}

export const InvoiceItem: React.FC<InvoiceItemProps> = ({
  invoiceNo,
  onDownload,
  isLoading = false,
  disabled = false,
}) => {
  const [isFileExists, setIsFileExists] = useState<boolean | null>(null);
  // const filePath = `${ReactNativeBlobUtil.fs.dirs.DownloadDir}/${invoiceNo}.csv`;
  // const checkFileExists = async () => {
  //   const fileExists = await ReactNativeBlobUtil.fs.exists(filePath);
  //   setIsFileExists(fileExists);
  // };

  // const onPressViewDocument = () => {
  //   if (isFileExists) {
  //     ReactNativeBlobUtil.android.actionViewIntent(filePath, 'text/csv');
  //   } else {
  //     onDownload();
  //   }
  // };

  // useEffect(() => {
  //   checkFileExists();
  // }, [invoiceNo, isLoading]);

  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pV6]}>
      <Text
        style={[
          globalStyles.poppinMedium16,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {invoiceNo}
      </Text>
      <TouchableOpacity
        // onPress={onPressViewDocument}
        disabled={disabled && isLoading}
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
