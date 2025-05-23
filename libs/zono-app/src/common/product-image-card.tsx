import React from 'react';
import { View, Image } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';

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
  backgroundColor = colors['lightTheme'].whiteSmoke,
}) => {
  return (
    <View
      style={[
        globalStyles.borderRd8,
        globalStyles.borderWidth1,
        globalStyles.height110,
        { borderColor: colors['lightTheme'].snowColor },
      ]}
    >
      {iconRequire && (
        <View
          style={[globalStyles.posAbsolute, { top: 6, left: 6, zIndex: 999 }]}
        >
          {isSelected ? <SVGS.SquareSelected /> : <SVGS.SquareUnselected />}
        </View>
      )}
      {!source ? (
        <View
          style={[
            globalStyles.pH22,
            globalStyles.pV31,
            globalStyles.borderRd8,
            { backgroundColor },
          ]}
        >
          <SVGS.PackageDelivery />
        </View>
      ) : (
        <Image
          source={{ uri: source }}
          style={[
            globalStyles.width92,
            globalStyles.height110,
            globalStyles.borderRd8,
          ]}
          resizeMode="cover"
        />
      )}
    </View>
  );
};
