import { useRef } from 'react';
import {
  Image,
  ImageResizeMode,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { UploadFile } from '../../types';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { titleTruncate } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { Text } from '../../common';
import { getDocTypeIcon, getFileExtension } from '@zonofi/chats-native';
import { Strings } from '../../locales';

export const DocumentView: React.FC<{
  item: UploadFile;
  onCrossPress?: (item: any) => void;
  onDownloadPress?: (item: UploadFile) => void;
  onViewPress?: (item: UploadFile) => void;
  imageWidth?: number;
  imageHeight?: number;
  needViewComponent?: boolean;
  showViewText?: boolean;
  resizeMode?: ImageResizeMode;
  needCross?: boolean;
  needDownload?: boolean;
  notImageMediaStyle?: ViewStyle;
  needBorder?: boolean;
  viewComponentStyle?: StyleProp<ViewStyle>;
  isDownloading?: boolean;
  isDownloadFileExist?: boolean;
}> = ({
  item,
  onCrossPress,
  onDownloadPress,
  onViewPress,
  imageWidth,
  imageHeight,
  needViewComponent = true,
  showViewText = true,
  resizeMode = 'stretch',
  notImageMediaStyle,
  needCross = true,
  needDownload = false,
  needBorder = true,
  isDownloading,
  isDownloadFileExist,
  viewComponentStyle,
}) => {
  const cacheClear = useRef(new Date().getTime());

  return (
    <View
      style={[
        needBorder && globalStyles.borderWidth1,
        globalStyles.borderRd12,
        {
          borderColor: needBorder
            ? colors['lightTheme'].textSecondaryGRey
            : undefined,
        },
      ]}
    >
      {/* at a time either should be true not both */}
      {needCross !== needDownload && (
        <TouchableOpacity
          style={[
            globalStyles.posAbsolute,
            globalStyles.posTop8,
            globalStyles.posRight8,
            { zIndex: 99 },
          ]}
          onPress={() => {
            if (needCross) onCrossPress?.(item);
            if (needDownload) onDownloadPress?.(item);
          }}
        >
          <View
            style={[
              globalStyles.p4,
              globalStyles.alCentJcCenter,
              globalStyles.borderRd50,
              { backgroundColor: colors['lightTheme'].babyBlue },
            ]}
          >
            {isDownloading && needDownload ? (
              <ActivityIndicator size={15} color={colors['lightTheme'].black} />
            ) : (
              <Icon
                type={'antdesign'}
                name={
                  needCross ? 'close' : isDownloadFileExist ? 'eye' : 'download'
                }
                size={15}
                color={colors['lightTheme'].black}
              />
            )}
          </View>
        </TouchableOpacity>
      )}

      {item?.type?.includes('image') && (
        <Image
          source={{ uri: `${item?.path}?timestamp=${cacheClear.current}` }}
          style={[
            globalStyles.borderRdTop12,
            !needViewComponent && globalStyles.borderRdBottom12,
            {
              width: imageWidth || ACTUAL_WIDTH * 0.38,
              height: imageHeight || ACTUAL_HEIGHT * 0.14,
            },
          ]}
          resizeMode={resizeMode}
        />
      )}
      {!item?.type?.includes('image') && (
        <View
          style={[
            globalStyles.flex1,
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.pH26,
            globalStyles.pV42,
            notImageMediaStyle,
          ]}
        >
          {getDocTypeIcon(getFileExtension(item?.type))}
        </View>
      )}
      {needViewComponent && (
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={!showViewText}
          style={[
            globalStyles.flex1,
            globalStyles.p8,
            globalStyles.borderRdBottom12,
            {
              backgroundColor: colors['lightTheme'].textSecondaryGRey,
            },
            viewComponentStyle,
          ]}
          onPress={() => {
            onViewPress?.(item);
          }}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium8,
              { color: colors['lightTheme'].black },
            ]}
          >
            {`${titleTruncate(String(item?.name), 20)}.${getFileExtension(
              item?.type
            )}`}
          </Text>
          {showViewText && (
            <Text
              style={[
                globalStyles.ttHovesMedium8,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {Strings.VIEW}
            </Text>
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};
