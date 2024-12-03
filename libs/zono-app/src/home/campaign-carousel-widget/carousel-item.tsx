import React from 'react';
import type {
  StyleProp,
  ViewStyle,
  ImageStyle,
  ImageSourcePropType,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { CarouselImage } from './carousel-image';
import { globalStyles } from '../../styles';

interface CarouselItemProps {
  style?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  index?: number;
  img?: ImageSourcePropType;
  isLoading?: boolean;
  handlePress?: () => void;
}

export const CarouselItem: React.FC<CarouselItemProps> = (props) => {
  const { style, imageStyle, index, img, isLoading, handlePress } = props;
  return (
    <Animated.View style={[globalStyles.flex1]}>
      <CarouselImage
        style={style}
        imageStyle={imageStyle}
        index={index}
        img={img}
        isLoading={isLoading}
        handlePress={handlePress}
      />
    </Animated.View>
  );
};
