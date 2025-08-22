import React from 'react';
import { UploadFile } from '../../types';
import { colors, globalStyles } from '../../styles';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

const IMAGE_SIZE = 60;

interface ImageBoxProps {
  item: UploadFile;
  index: number;
  currentImageIndex: number;
  onLongPress: (id: string) => void;
  onUpdateCurrentImgIndex?: (index: number) => void;
  showRemoveButton?: boolean;
}

export const ImageBox: React.FC<ImageBoxProps> = ({
  item,
  index,
  onLongPress,
  onUpdateCurrentImgIndex,
  currentImageIndex,
  showRemoveButton,
}) => {
  return (
    <TouchableOpacity
      key={index}
      onPress={() => onUpdateCurrentImgIndex?.(index)}
      onLongPress={() => onLongPress(item?.id || '')}
      style={[
        globalStyles.borderRd4,
        currentImageIndex === index && {
          borderWidth: 3,
          borderColor: colors['lightTheme'].white,
        },
      ]}
      onFocus={() => {
        onUpdateCurrentImgIndex?.(index);
      }}
    >
      <Image
        source={{ uri: item.path }}
        style={[
          globalStyles.borderRd4,
          {
            width: IMAGE_SIZE,
            height: IMAGE_SIZE,
            opacity: currentImageIndex === index ? 0.5 : 1,
          },
        ]}
      />
      {showRemoveButton && currentImageIndex === index && (
        <View
          style={[StyleSheet.absoluteFillObject, globalStyles.alCentJcCenter]}
        >
          <Icon
            name={'delete'}
            type="antdesign"
            size={25}
            color={colors['lightTheme'].white}
          />
        </View>
      )}
    </TouchableOpacity>
  );
};
