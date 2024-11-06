import {
  ACTUAL_WIDTH,
  colors,
  globalStyles,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

const PRODUCT_IMG_SIZE = ACTUAL_WIDTH / 4;

interface ImageUploadSectionProps {
  onPress: () => void;
}

export const ImageUploadSection: React.FC<ImageUploadSectionProps> = ({
  onPress,
}) => {
  const { images } = useAddProductContext();
  return (
    <View style={[globalStyles.gap12, globalStyles.pH16]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        PRODUCT IMAGES
      </Text>
      <View
        style={[
          globalStyles.flexRowAlCenterJcFlexStart,
          globalStyles.flexWrap,
          globalStyles.gap12,
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={onPress}
          style={[
            styles.productImage,
            globalStyles.alCentJcCenter,
            globalStyles.borderRd12,
          ]}
        >
          <Icon
            name="image"
            type={'evilicon'}
            size={24}
            color={colors['lightTheme'].brandiesBlue}
          />
        </TouchableOpacity>
        {images.map((img) => (
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => {}}
            style={[
              styles.productImage,
              globalStyles.alCentJcCenter,
              globalStyles.borderRd12,
            ]}
          >
            <Image
              source={{ uri: img?.path }}
              style={[
                {
                  width: PRODUCT_IMG_SIZE * 0.8,
                  height: PRODUCT_IMG_SIZE * 0.8,
                  resizeMode: 'cover',
                },
              ]}
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  productImage: {
    height: PRODUCT_IMG_SIZE,
    width: PRODUCT_IMG_SIZE,
    backgroundColor: colors['lightTheme'].white,
  },
});
