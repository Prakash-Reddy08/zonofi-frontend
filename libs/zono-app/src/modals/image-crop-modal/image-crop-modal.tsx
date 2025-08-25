import React, { useMemo } from 'react';
import { Image, StatusBar, StyleSheet, Vibration, View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { isNumber } from 'lodash';
import Icon from 'react-native-easy-icon';
import ImageCropPicker, {
  Image as CropImage,
} from 'react-native-image-crop-picker';
import Carousel, { ICarouselInstance } from 'react-native-reanimated-carousel';
import { BottomSheetModalWrapper } from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { UploadFile } from '../../types';
import { Footer } from './footer';
import { Header } from './header';
import { IHeaderAction } from './type';
import { v4 as uuidv4 } from 'uuid';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props {
  media: UploadFile[];
  currentMediaId?: string | null;
  onSubmit: (media: UploadFile[]) => void;
}

export const ImageCropModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const { media, currentMediaId, onSubmit } = props;
    const snapPoints = useMemo(() => ['100%'], []);
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY: [number, number] = [-300, 300];

    const carouselRef = React.useRef<ICarouselInstance>(null);
    const [localImages, setLocalImages] = React.useState<UploadFile[]>([]);
    const undeletedImgs = React.useMemo(
      () => localImages.filter((img) => !img?.isArchive) || [],
      [localImages],
    );

    const [currentImageIndex, setCurrentImageIndex] = React.useState<number>(0);

    const onClose = () => {
      setCurrentImageIndex(0);
      setLocalImages([]);
      ref?.current?.close();
    };

    const onUpdateCurrentImgIndex = (index: number) => {
      carouselRef.current?.scrollTo({ index, animated: true });
      setCurrentImageIndex(index);
    };

    const onUpdateImages = (imgs: UploadFile[]) => {
      setLocalImages(imgs);
    };

    const onCropPress = (imgId: string | undefined, path: string) => {
      try {
        ImageCropPicker.openCropper({
          mediaType: 'photo',
          path,
          freeStyleCropEnabled: true,
        })
          .then((image: CropImage) => {
            const tempImages = [...localImages];
            const imageIndex = localImages?.findIndex(
              (img) => img?.id === imgId,
            );
            if (tempImages?.[imageIndex]) {
              if (tempImages[imageIndex]?.isNew) {
                tempImages[imageIndex].path = image?.path;
                tempImages[imageIndex].type = image?.mime;
              } else {
                tempImages[imageIndex].isArchive = true;
                tempImages.splice(imageIndex, 0, {
                  id: uuidv4(),
                  path: image?.path,
                  isNew: true,
                  type: image?.mime,
                });
              }
              onUpdateImages(tempImages);
            }
          })
          .catch((e) => {
            console.log('crop error1 => ', e);
          });
      } catch (e) {
        onClose();
        console.log('crop error2 => ', e);
      }
    };

    const onRemoveImage = (id: string) => {
      if (localImages.length <= 1) return;
      Vibration.vibrate(200);
      const curImgIndex = localImages.findIndex((img) => img?.id === id)!;
      let updatedImages: UploadFile[];

      if (localImages[curImgIndex]?.isNew) {
        updatedImages = localImages.filter((_, i) => i !== curImgIndex);
      } else {
        updatedImages = [...localImages];
        updatedImages[curImgIndex].isArchive = true;
      }

      const updatedUndeleted = updatedImages.filter((img) => !img?.isArchive);
      onUpdateImages(updatedImages);

      // Delay carousel scroll until after re-render
      setTimeout(() => {
        if (updatedUndeleted.length === 0) {
          onUpdateCurrentImgIndex(0);
          return;
        }

        if (curImgIndex >= updatedUndeleted.length) {
          onUpdateCurrentImgIndex(0);
        } else {
          onUpdateCurrentImgIndex(curImgIndex);
        }
      }, 50);
    };

    const onSubmitPress = () => {
      onClose();
      onSubmit?.(localImages);
    };

    const actions: IHeaderAction[] = [
      {
        icon: (
          <View
            style={[
              globalStyles.borderRd50,
              globalStyles.p4,
              { backgroundColor: colors['lightTheme'].blackOlive },
            ]}
          >
            <Icon
              name="plus"
              type={'antdesign'}
              size={20}
              color={colors['lightTheme'].white}
              style={globalStyles.rotate45deg}
            />
          </View>
        ),
        onPress: onClose,
      },
      {
        icon: (
          <View
            style={[
              globalStyles.borderRd50,
              globalStyles.p8,
              { backgroundColor: colors['lightTheme'].blackOlive },
            ]}
          >
            <Icon
              name="crop"
              type="entypo"
              size={16}
              color={colors['lightTheme'].white}
            />
          </View>
        ),
        onPress: () => {
          onCropPress(
            undeletedImgs?.[currentImageIndex]?.id,
            undeletedImgs?.[currentImageIndex]?.path,
          );
        },
      },
    ];

    React.useEffect(() => {
      onUpdateImages(media);
    }, [media]);

    React.useEffect(() => {
      if (currentMediaId) {
        const imgIndex = media
          .filter((item) => !item?.isArchive)
          .findIndex((item) => item?.id === currentMediaId);
        if (isNumber(imgIndex)) {
          setTimeout(() => onUpdateCurrentImgIndex(imgIndex), 20);
        }
      }
    }, [currentMediaId]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        enablePanDownToClose={false}
        handleComponent={null}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
      >
        <StatusBar
          backgroundColor={colors['lightTheme'].black}
          barStyle={'light-content'}
        />
        <View
          style={[
            globalStyles.flex1,
            globalStyles.flexColJcSpaceBetn,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <Header actions={actions} />
          <View style={[globalStyles.alignSelfCenter, styles.carousal]}>
            <Carousel
              {...styles.carousal}
              ref={carouselRef}
              style={[globalStyles.width100]}
              autoPlay={false}
              data={undeletedImgs}
              pagingEnabled={true}
              onSnapToItem={(index: number) => setCurrentImageIndex(index)}
              renderItem={({ item }) => {
                return (
                  <Image
                    key={item.id}
                    src={item.path}
                    source={{ uri: item.path }}
                    style={[globalStyles.height100, globalStyles.width100]}
                    resizeMode="contain"
                  />
                );
              }}
            />
          </View>
          <Footer
            onSubmit={onSubmitPress}
            images={localImages}
            onUpdateCurrentImgIndex={onUpdateCurrentImgIndex}
            currentImgIndex={currentImageIndex}
            onRemoveImage={onRemoveImage}
            showRemoveButton={localImages.length > 1}
          />
        </View>
      </BottomSheetModalWrapper>
    );
  },
);

const styles = StyleSheet.create({
  img: {
    height: ACTUAL_HEIGHT * 0.3,
    width: ACTUAL_WIDTH * 0.7,
    resizeMode: 'contain',
  },
  carousal: {
    height: ACTUAL_HEIGHT * 0.4,
    width: ACTUAL_WIDTH * 0.7,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
});
