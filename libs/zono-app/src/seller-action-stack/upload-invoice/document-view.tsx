import { Image, TouchableOpacity, View } from 'react-native';
import { UploadFile } from '../../types';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { getDocTypeIcon, getFileExtension } from '../../helpers';
import { Text } from 'react-native';
import { titleTruncate } from '@zonofi/common';

export const DocumentView: React.FC<{ item: UploadFile }> = ({ item }) => {
  return (
    <TouchableOpacity
      style={[
        globalStyles.borderWidth1,
        globalStyles.borderRd12,
        {
          borderColor: colors['lightTheme'].textSecondaryGRey,
          // minWidth: 140,
        },
      ]}
    >
      {item?.type?.includes('image') && (
        <Image
          source={{ uri: item.path }}
          style={[
            globalStyles.borderRdTop12,
            {
              width: ACTUAL_WIDTH * 0.38,
              height: ACTUAL_HEIGHT * 0.14,
            },
          ]}
          resizeMode="stretch"
        />
      )}
      {!item?.type?.includes('image') && (
        <View
          style={[
            globalStyles.flex1,
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.pH26,
            globalStyles.pV42,
          ]}
        >
          {getDocTypeIcon(getFileExtension(item.type))}
        </View>
      )}
      <View
        style={[
          globalStyles.p8,
          globalStyles.borderRdBottom12,
          {
            backgroundColor: colors['lightTheme'].textSecondaryGRey,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium8,
            { color: colors['lightTheme'].black },
          ]}
        >
          {`${titleTruncate(item.name, 20)}.${getFileExtension(item.type)}`}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium8,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.VIEW}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
