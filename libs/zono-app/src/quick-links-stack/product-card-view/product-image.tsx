import React from 'react';
import { View, Image, ImageSourcePropType } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { PNGS } from '../../assets';

interface ProductImageProps {
  imageUrl: string;
  size?: number;
}

export const ProductImage: React.FC<ProductImageProps> = ({
  imageUrl,
  size = 46,
}) => {
  const source: ImageSourcePropType = imageUrl
    ? { uri: imageUrl }
    : (PNGS.DefaultProductImg as ImageSourcePropType);

  return (
    <View
      style={[
        globalStyles.p6,
        globalStyles.borderRd4,
        globalStyles.borderWidth1,
        globalStyles.alignSelfFlexStart,
        { borderColor: colors['lightTheme'].snowColor },
      ]}
    >
      <Image
        style={{ width: size, height: size }}
        source={source}
        resizeMode="contain"
      />
    </View>
  );
};
