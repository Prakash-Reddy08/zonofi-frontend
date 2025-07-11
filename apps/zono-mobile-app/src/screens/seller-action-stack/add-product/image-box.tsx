import { TouchableOpacity, View } from 'react-native';
import { PhotoProps } from './type';
import { ACTUAL_WIDTH, colors, globalStyles, SVGS } from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { Image } from 'react-native';
import { StyleSheet } from 'react-native';

interface ImageBox {
  photo: PhotoProps;
  onPress: (photo: PhotoProps) => void;
}

export const ImageBox: React.FC<ImageBox> = ({ photo, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onPress(photo)}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      style={[
        globalStyles.mL6,
        globalStyles.alCentJcCenter,
        globalStyles.borderRd8,
        globalStyles.borderWidth1,
        {
          width: ACTUAL_WIDTH * 0.24,
          height: ACTUAL_WIDTH * 0.24,
          backgroundColor: colors['lightTheme'].white,
          borderColor: colors['lightTheme'].grayishblue,
        },
      ]}
    >
      {photo.isEmpty ? (
        <SVGS.GalleryBlack />
      ) : (
        <>
          <View
            style={[
              StyleSheet.absoluteFill,
              {
                zIndex: 9999999999999,
                top: 8,
                left: 8,
              },
            ]}
          >
            {photo.isSelected ? (
              <Icon
                name={'checkcircle'}
                type="antdesign"
                color={colors['lightTheme'].brandiesBlue}
                style={[
                  globalStyles.alignSelfFlexStart,
                  globalStyles.borderRd100,
                  {
                    backgroundColor: colors['lightTheme'].white,
                  },
                ]}
                size={18}
              />
            ) : (
              <View
                style={[
                  globalStyles.borderWidth2,
                  globalStyles.borderRd100,
                  {
                    backgroundColor: colors['lightTheme'].transparent,
                    width: 20,
                    height: 20,
                    borderColor: colors['lightTheme'].black,
                  },
                ]}
              />
            )}
          </View>
          <Image
            source={{ uri: photo.path }}
            style={[
              {
                width: ACTUAL_WIDTH * 0.2,
                height: ACTUAL_WIDTH * 0.2,
                borderRadius: 4,
                resizeMode: 'contain',
              },
            ]}
          />
        </>
      )}
    </TouchableOpacity>
  );
};
