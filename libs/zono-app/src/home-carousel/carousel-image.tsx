import { Skeleton } from '@rneui/themed';
import React from 'react';
import type {
  StyleProp,
  ViewStyle,
  ImageStyle,
  ImageSourcePropType,
} from 'react-native';
import { StyleSheet, Image, View, TouchableOpacity } from 'react-native';
import { colors } from '../styles';

interface CarouselImageProps {
  style?: StyleProp<ViewStyle>;
  imageStyle?: StyleProp<ImageStyle>;
  index?: number;
  img?: ImageSourcePropType;
  isLoading?: boolean;
  handleCampaign?: () => void;
}

export const CarouselImage: React.FC<CarouselImageProps> = ({
  style,
  imageStyle,
  index: _index,
  img,
  isLoading = false,
  handleCampaign,
}) => {
  const index = _index ?? 0;

  return (
    <>
      {isLoading ? (
        <View style={[style || styles.container]}>
          <Skeleton
            width={'100%'}
            height={'100%'}
            style={[
              styles.image,
              imageStyle,
              { backgroundColor: colors['lightTheme'].grey25Opacity },
            ]}
            skeletonStyle={{
              backgroundColor: colors['lightTheme'].grey50Opacity,
            }}
          />
        </View>
      ) : (
        <TouchableOpacity
          key={index}
          activeOpacity={0.8}
          onPress={handleCampaign}
          style={[style || styles.container]}
        >
          <Image key={index} style={[styles.image, imageStyle]} source={img} />
        </TouchableOpacity>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    resizeMode: 'stretch',
    borderRadius: 16,
  },
});
