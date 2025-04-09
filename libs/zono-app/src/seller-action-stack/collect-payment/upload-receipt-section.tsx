import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { CollectMediaItem, CollectPaymentModalRef } from '../../types';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { SVGS } from '../../assets';
import Icon from 'react-native-easy-icon';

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

export const UploadReceiptSection: React.FC<UploadReceiptSectionProps> = ({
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
            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                mediaFileState.selectedFile?.id === item?.id
                  ? globalStyles.borderWidth2
                  : globalStyles.borderWidth1,
                globalStyles.borderRd4,
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.pL8,
                globalStyles.pR6,
                globalStyles.pV6,
                globalStyles.mT12,
                {
                  borderColor:
                    mediaFileState.selectedFile?.id === item?.id
                      ? colors['lightTheme'].brandiesBlue
                      : colors['lightTheme'].mistGray,
                },
              ]}
              onPress={() => onSelectMediaPress(item)}
            >
              <View style={[globalStyles.flexRowAlCenter]}>
                {mediaFileState.selectedFile?.id === item?.id &&
                mediaFileState.isParse ? (
                  <Icon
                    type={'ionicon'}
                    name={'checkmark-circle'}
                    size={16}
                    color={colors['lightTheme'].checkGreen}
                  />
                ) : (
                  <SVGS.ImageFrame />
                )}

                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    globalStyles.mL4,
                    {
                      color: colors['lightTheme'].jetBlack,
                      maxWidth: ACTUAL_WIDTH * 0.5,
                    },
                  ]}
                >
                  {item?.path?.split('/').pop() || ''}
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.7}
                hitSlop={globalStyles.hitSlopStyle}
                onPress={() => onMediaThreeDotPress(item)}
              >
                <SVGS.MenuList />
              </TouchableOpacity>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
};
