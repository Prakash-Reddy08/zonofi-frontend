import {
  ACTUAL_WIDTH,
  colors,
  globalStyles,
  Strings,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import DraggableFlatList from 'react-native-draggable-flatlist';

const PRODUCT_IMG_SIZE = ACTUAL_WIDTH / 4;

interface ImageUploadSectionProps {
  onUploadImage: () => void;
  onEditImage: (index: number) => void;
}

export const ImageUploadSection: React.FC<ImageUploadSectionProps> = ({
  onUploadImage,
  onEditImage,
}) => {
  const { images, setImages } = useAddProductContext();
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
          <Icon
            name="image"
            type={'evilicon'}
            size={24}
            color={colors['lightTheme'].brandiesBlue}
          />
        </TouchableOpacity>
        <DraggableFlatList
          scrollEnabled
          data={images}
          numColumns={3}
          containerStyle={[globalStyles.gap16, {columnGap: 16, p}]}
          contentContainerStyle={[

            globalStyles.gap16,
            {
              rowGap: 16,
              columnGap: 16,
            },
          ]}
          keyExtractor={(item) => item.path}
          onDragEnd={({ data }) => {
            setImages(data);
          }}
          renderItem={({ item: img, getIndex, drag }) => (
            //   <TouchableOpacity onLongPress={drag}>
            //     <Image
            //       source={{ uri: item.uri }}
            //       style={{ width: 100, height: 100 }}
            //     />
            //   </TouchableOpacity>
            //   <Button title="Remove" onPress={() => removeImage(item.id)} />
            // </View>
            <TouchableOpacity
              key={img.path}
              style={[
                styles.uploadImage,
                globalStyles.alCentJcCenter,
                globalStyles.borderRd12,
              ]}
              onLongPress={drag}
            >
              <Image
                source={{ uri: img?.path }}
                style={styles.imageDimension}
              />
              <TouchableOpacity
                onPress={() => onEditImage(getIndex()!)}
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
              >
                <Icon
                  name={'dots-three-vertical'}
                  type={'entypo'}
                  size={14}
                  color={colors['lightTheme'].white}
                />
              </TouchableOpacity>
              {getIndex() === 0 && (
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
          )}
        />
        {images.map((img, index) => (
          <View
            key={index}
            style={[
              styles.uploadImage,
              globalStyles.alCentJcCenter,
              globalStyles.borderRd12,
            ]}
          >
            <Image source={{ uri: img?.path }} style={styles.imageDimension} />
            <TouchableOpacity
              onPress={() => onEditImage(index)}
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
          </View>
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
