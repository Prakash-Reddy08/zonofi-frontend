import {
  ACTUAL_WIDTH,
  colors,
  globalStyles,
  Strings,
  SVGS,
  Text,
  UploadFile,
  useAddProductContext,
} from '@zonofi/zono-app';
import { cloneDeep } from 'lodash';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';

const PRODUCT_IMG_SIZE = ACTUAL_WIDTH / 4;

interface ImageUploadSectionProps {
  onUploadImage: () => void;
  onEditImage: (imgId: string) => void;
  onOpenCropPress: (
    imgs: UploadFile[],
    isAppend: boolean,
    imgId: string | null,
  ) => void;
}

export const ImageUploadSection: React.FC<ImageUploadSectionProps> = ({
  onUploadImage,
  onEditImage,
  onOpenCropPress,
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
        {Strings.PRODUCT_IMAGES}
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
          onPress={onUploadImage}
          style={[
            styles.uploadImage,
            globalStyles.alCentJcCenter,
            globalStyles.borderRd12,
          ]}
        >
          <SVGS.UploadImagePlus />
        </TouchableOpacity>
        {images
          .filter((img) => !img?.isArchive)
          .map((img, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => {
                if (img.id) onOpenCropPress(cloneDeep(images), false, img?.id);
              }}
              style={[
                styles.uploadImage,
                globalStyles.alCentJcCenter,
                globalStyles.borderRd12,
              ]}
              activeOpacity={0.4}
            >
              <Image
                source={{ uri: img?.path }}
                style={styles.imageDimension}
              />
              <TouchableOpacity
                onPress={() => {
                  if (img?.id) onEditImage(img?.id);
                }}
                activeOpacity={0.4}
                style={[
                  globalStyles.posAbsolute,
                  globalStyles.borderRd20,
                  globalStyles.p4,
                  {
                    backgroundColor: colors['lightTheme'].black16,
                    right: 2,
                    bottom: 6,
                  },
                ]}
                hitSlop={globalStyles.hitSlopStyle}
              >
                <Icon
                  name={'dots-three-vertical'}
                  type={'entypo'}
                  size={14}
                  color={colors['lightTheme'].white}
                />
              </TouchableOpacity>
              {index === 0 && (
                <Text
                  style={[
                    globalStyles.posAbsolute,
                    globalStyles.borderRd4,
                    globalStyles.ttHovesMedium8,
                    globalStyles.alCentJcCenter,
                    globalStyles.pV2,
                    globalStyles.pH4,
                    styles.mainTag,
                  ]}
                >
                  {Strings.MAIN}
                </Text>
              )}
            </TouchableOpacity>
          ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  uploadImage: {
    height: PRODUCT_IMG_SIZE,
    width: PRODUCT_IMG_SIZE,
    backgroundColor: colors['lightTheme'].white,
  },
  mainTag: {
    color: colors['lightTheme'].white,
    backgroundColor: colors['lightTheme'].black,
    left: 4,
    top: 4,
  },
  imageDimension: {
    width: PRODUCT_IMG_SIZE * 0.8,
    height: PRODUCT_IMG_SIZE * 0.8,
    resizeMode: 'cover',
  },
});
