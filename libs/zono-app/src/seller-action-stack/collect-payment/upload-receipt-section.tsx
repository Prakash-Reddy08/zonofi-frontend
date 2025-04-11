import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { CollectMediaItem, CollectPaymentModalRef } from '../../types';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../constants';
import { SVGS } from '../../assets';
import { MediaFileItem } from './media-file-item';

interface UploadReceiptSectionProps {
  mediaState: {
    files: CollectMediaItem[];
    error: string;
  };
  mediaFileState: {
    selectedFile: CollectMediaItem | null;
    isParse: boolean;
    isParsingLoader: boolean;
    isMenuSelection: boolean;
  };
  collectPaymentModalRef: React.RefObject<CollectPaymentModalRef>;
  onSelectMediaPress: (item: CollectMediaItem) => void;
  onMediaThreeDotPress: (item: CollectMediaItem) => void;
}

export const UploadReceiptSection: React.FC<UploadReceiptSectionProps> =
  React.memo(
    ({
      mediaState,
      mediaFileState,
      collectPaymentModalRef,
      onSelectMediaPress,
      onMediaThreeDotPress,
    }) => {
      return (
        <View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {Strings.UPLOAD_PAYMENT_RECEIPT}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.mT4,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.UPLOAD_PAYMENT_REQUEST}
          </Text>

          <View
            style={[
              globalStyles.mT24,
              globalStyles.borderRd12,
              globalStyles.p16,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                globalStyles.borderWidth1,
                globalStyles.borderRd4,
                globalStyles.flexRowAlCenterJcCenter,
                globalStyles.pV8,
                {
                  borderColor: colors['lightTheme'].ashGray,
                  borderStyle: 'dashed',
                },
              ]}
              onPress={() => collectPaymentModalRef.current?.uploadFilesModal()}
            >
              <SVGS.UploadFile />
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  globalStyles.mL4,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {Strings.UPLOAD}
              </Text>
            </TouchableOpacity>

            {mediaState.error && (
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  globalStyles.mT6,
                  { color: colors['lightTheme'].red70Opacity },
                ]}
              >
                {mediaState.error}
              </Text>
            )}
            {mediaState.files?.map((item, index) => (
              <View key={index}>
                <MediaFileItem
                  item={item}
                  onSelectMediaPress={onSelectMediaPress}
                  onMediaThreeDotPress={onMediaThreeDotPress}
                  selectedFileName={mediaFileState.selectedFile?.name}
                  isParse={mediaFileState.isParse}
                />
              </View>
            ))}
          </View>
        </View>
      );
    }
  );
