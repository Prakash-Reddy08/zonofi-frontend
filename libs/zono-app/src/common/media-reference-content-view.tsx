import React from 'react';
import { Image, Platform, TouchableOpacity, View } from 'react-native';
import { OrderSourceFiles } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { SVGS } from '../assets';
import { Text } from '../common';
import { ActivityIndicator } from 'react-native-paper';
import { getFileNameFromUrl } from '../helpers';
import { MediaReferenceType } from '../types';

interface MediaReferenceContentViewProps {
  sourceFileItem: OrderSourceFiles | undefined;
  onDownloadPress: () => void;
  onViewPress: () => void;
  isLoading?: boolean;
  isFileExists?: boolean;
}

export const MediaReferenceContentView: React.FC<
  MediaReferenceContentViewProps
> = ({
  sourceFileItem,
  onDownloadPress,
  onViewPress,
  isLoading,
  isFileExists,
}) => {
  if (!sourceFileItem?.mediaType) return null;

  const { mediaType, url, parsedOutput } = sourceFileItem;

  switch (mediaType) {
    case MediaReferenceType.IMAGE:
      return (
        <View style={[globalStyles.flex1, globalStyles.alCentJcCenter]}>
          <Image
            source={{ uri: url }}
            style={[
              {
                width: ACTUAL_WIDTH * 0.92,
                height:
                  Platform.OS === 'ios'
                    ? ACTUAL_HEIGHT * 0.7
                    : ACTUAL_HEIGHT * 0.72,
              },
            ]}
            resizeMode="contain"
          />
        </View>
      );
    case MediaReferenceType.DOC:
      return (
        <View style={[globalStyles.flex1, globalStyles.alCentJcCenter]}>
          <SVGS.Document width={120} height={120} />
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              globalStyles.mB8,
              globalStyles.mT16,
              { color: colors['lightTheme'].black },
            ]}
          >
            {getFileNameFromUrl(String(url))}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular12,
              { color: colors['lightTheme'].black },
            ]}
          >
            {Strings.CLICK_TO_OPEN}
          </Text>
          <TouchableOpacity
            activeOpacity={0.7}
            style={[
              isLoading ? globalStyles.pV10 : globalStyles.pV12,
              isLoading ? globalStyles.pH18 : globalStyles.pH12,
              globalStyles.borderRd4,
              globalStyles.mT20,
              { backgroundColor: colors['lightTheme'].black },
            ]}
            onPress={isFileExists ? onViewPress : onDownloadPress}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator
                size={'small'}
                color={colors['lightTheme'].white}
              />
            ) : (
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  { color: colors['lightTheme'].white },
                ]}
              >
                {isFileExists ? Strings.VIEW : Strings.DOWNLOAD}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      );
    default:
      return (
        <View
          style={[
            globalStyles.p12,
            globalStyles.mH20,
            globalStyles.mV20,
            globalStyles.borderRd12,
            globalStyles.shadowEffect,
            {
              backgroundColor: colors['lightTheme'].white,
              alignSelf: 'flex-start',
            },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              { color: colors['lightTheme'].jetBlack },
            ]}
          >
            {parsedOutput}
          </Text>
        </View>
      );
  }
};
