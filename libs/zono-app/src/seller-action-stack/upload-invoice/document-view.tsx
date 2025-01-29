import {
  Image,
  ImageResizeMode,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { UploadFile } from '../../types';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { titleTruncate } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { Text } from '../../common';
import { getDocTypeIcon, getFileExtension } from '@zonofi/chats-native';

export const DocumentView: React.FC<{
  item: UploadFile;
  onCrossPress?: (item: any) => void;
  onViewPress?: (item: UploadFile) => void;
  imageWidth?: number;
  imageHeight?: number;
  needViewComponent?: boolean;
  showViewText?: boolean;
  resizeMode?: ImageResizeMode;
  needCross?: boolean;
  notImageMediaStyle?: ViewStyle;
  needBorder?: boolean;
  viewComponentStyle?: StyleProp<ViewStyle>;
}> = ({
  item,
  onCrossPress,
  onViewPress,
  imageWidth,
  imageHeight,
  needViewComponent = true,
  showViewText = true,
  resizeMode = 'stretch',
  notImageMediaStyle,
  needCross = true,
  needBorder = true,
  viewComponentStyle,
}) => {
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
      {needCross && (
        <TouchableOpacity
          style={[
            globalStyles.posAbsolute,
            globalStyles.posTop8,
            globalStyles.posRight8,
            { zIndex: 99 },
          ]}
          onPress={onCrossPress}
        >
          <View
            style={[
              globalStyles.p4,
              globalStyles.alCentJcCenter,
              globalStyles.borderRd50,
              { backgroundColor: colors['lightTheme'].babyBlue },
            ]}
          >
            <Icon
              type={'antdesign'}
              name={'close'}
              size={15}
              color={colors['lightTheme'].black}
            />
          </View>
        </TouchableOpacity>
      )}

      {item?.type?.includes('image') && (
        <Image
          source={{ uri: item?.path }}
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
