import React from 'react';
import { View, Image } from 'react-native';
import { globalStyles } from '../styles';
import { SVGS } from '../assets';
import { Grayscale } from 'react-native-color-matrix-image-filters';

interface ProductImageCardProps {
  isSelected: boolean;
  iconRequire: boolean;
  source: string | null | undefined;
  backgroundColor?: string;
}

export const ProductImageCard: React.FC<ProductImageCardProps> = ({
  isSelected = false,
  iconRequire = false,
  source = null,
  backgroundColor = '#F5F5F5',
}) => {
  return (
    <View>
      {iconRequire && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posLeft0,
            globalStyles.posTop0,
            { zIndex: 99 },
          ]}
        >
          {isSelected ? <SVGS.SquareSelected /> : <SVGS.SquareUnselected />}
        </View>
      )}
      {!source ? (
        <View
          style={[
            globalStyles.pH22,
            globalStyles.pV31,
            globalStyles.borderRd12,
            { backgroundColor },
          ]}
        >
          <SVGS.PackageDelivery />
        </View>
      ) : isSelected ? (
        <Image
          source={{ uri: source }}
          style={[
            globalStyles.width92,
            globalStyles.height110,
            globalStyles.borderRd8,
          ]}
          resizeMode="cover"
        />
      ) : (
        <Grayscale>
          <Image
            source={{ uri: source }}
            style={[
              globalStyles.width92,
              globalStyles.height110,
              globalStyles.borderRd8,
            ]}
            resizeMode='cover'
          />
        </Grayscale>
      )}
    </View>
  );
};
