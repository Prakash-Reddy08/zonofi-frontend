import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { isNumber } from 'lodash';
import React from 'react';
import { Image, StatusBar, StyleSheet, Vibration, View } from 'react-native';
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props {
  media: UploadFile[];
  currentMediaId?: string | null;
  onSubmit: (media: UploadFile[]) => void;
}

export const ImageCropModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const { media, currentMediaId, onSubmit } = props;
    const carouselRef = React.useRef<ICarouselInstance>(null);
    const snapPoints = React.useMemo(() => ['100%'], []);
    const [localImages, setLocalImages] = React.useState<UploadFile[]>([]);
    const undeletedImgs = React.useMemo(
      () => localImages.filter((img) => !img?.isArchive) || [],
      [localImages]
    );

    const { top: topInset, bottom: bottomInset } = useSafeAreaInsets();
    const [currentImageIndex, setCurrentImageIndex] = React.useState<number>(0);
    const onClose = () => {
      setCurrentImageIndex(0);
      setLocalImages([]);
      ref?.current?.dismiss();
    };

    const onUpdateCurrentImgIndex = (index: number) => {
      carouselRef.current?.scrollTo({ index, animated: true });
      setCurrentImageIndex(index);
    };

    const onUpdateImages = (imgs: UploadFile[]) => {
      setLocalImages(imgs);
    };

    const onCropPress = (imgId: string | undefined, path: string) => {
      ImageCropPicker.openCropper({
        mediaType: 'photo',
        path,
        freeStyleCropEnabled: true,
      }).then((image: CropImage) => {
        console.log(image);
        setLocalImages((prev) => {
          const temp = [...prev];
          const index = prev.findIndex((img) => img?.id === imgId);
          if (temp?.[index]) temp[index] = { ...temp[index], path: image.path };
          return temp;
        });
      });
    };

    const onRemoveImage = (id: string) => {
      if (localImages.length <= 1) return;
      Vibration.vibrate(200);
      const curImgIndex = localImages.findIndex((img) => img?.id === id)!;
      if (localImages[curImgIndex]?.isNew) {
        const temp = localImages.filter((_, i) => i !== curImgIndex);
        onUpdateImages(temp);
      } else {
        const temp = [...localImages];
        temp[curImgIndex].isArchive = true;
        onUpdateImages(temp);
      }
      if (
        currentImageIndex >=
        localImages.filter((img) => !img?.isArchive)?.length
      )
        onUpdateCurrentImgIndex?.(0);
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
              { backgroundColor: '#404040' },
            ]}
          >
            <Icon
              name="plus"
              type={'antdesign'}
              size={20}
              color={colors['lightTheme'].white}
              style={[
                {
                  transform: [{ rotate: '45deg' }],
                },
              ]}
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
              { backgroundColor: '#404040' },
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
            undeletedImgs?.[currentImageIndex]?.path
          );
        },
      },
    ];

    React.useEffect(() => {
      setLocalImages(media);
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
        enableContentPanningGesture={false}
        enablePanDownToClose={false}
        bottomInset={bottomInset}
      >
        <StatusBar
          backgroundColor={colors['lightTheme'].black}
          barStyle={'light-content'}
        />
        <View
          style={[
            globalStyles.flex1,
            globalStyles.flexColJcSpaceBetn,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          <Header actions={actions} />
          <View style={[globalStyles.alignSelfCenter, styles.carousal]}>
            <Carousel
              {...styles.carousal}
              ref={carouselRef}
              loop={localImages.length > 1}
              style={[globalStyles.width100]}
              autoPlay={false}
              data={localImages.filter((img) => !img?.isArchive)}
              pagingEnabled={true}
              onSnapToItem={(index: number) => setCurrentImageIndex(index)}
              renderItem={({ item, index }) => {
                return (
                  <Image
                    key={index}
                    src={item.path}
                    source={{ uri: item.path }}
                    style={{
                      height: '100%',
                      width: '100%',
                      resizeMode: 'contain',
                    }}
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
          />
        </View>
      </BottomSheetModalWrapper>
    );
  }
);

const styles = StyleSheet.create({
  img: {
    height: ACTUAL_HEIGHT * 0.3,
    width: ACTUAL_WIDTH * 0.7,
    resizeMode: 'cotain',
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
