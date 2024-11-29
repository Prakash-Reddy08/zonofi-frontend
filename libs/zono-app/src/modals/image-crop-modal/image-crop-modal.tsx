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
  currentMediaPosition?: number | null;
  onSubmit: (media: UploadFile[]) => void;
}

export const ImageCropModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const { media, currentMediaPosition, onSubmit } = props;
    const carouselRef = React.useRef<ICarouselInstance>(null);
    const snapPoints = React.useMemo(() => ['100%'], []);
    const [localImages, setLocalImages] = React.useState<UploadFile[]>([]);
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

    const onCropPress = (index: number, path: string) => {
      ImageCropPicker.openCropper({
        mediaType: 'photo',
        path,
        freeStyleCropEnabled: true,
      }).then((image: CropImage) => {
        console.log(image);
        setLocalImages((prev) => {
          const temp = [...prev];
          temp[index] = { ...temp[index], path: image.path, isNew: true };
          return temp;
        });
      });
    };

    const onRemoveImage = (index: number) => {
      if (localImages.length === 1) return;
      Vibration.vibrate(200);
      if (currentImageIndex! >= localImages.length)
        onUpdateCurrentImgIndex?.(0);
      const temp = localImages.filter((_, i) => i !== index);
      onUpdateImages(temp);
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
            currentImageIndex,
            localImages?.[currentImageIndex]?.path
          );
        },
      },
    ];

    React.useEffect(() => {
      setLocalImages(media);
    }, [media]);

    React.useEffect(() => {
      if (isNumber(currentMediaPosition))
        setTimeout(() => onUpdateCurrentImgIndex(currentMediaPosition), 20);
    }, [currentMediaPosition]);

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
              data={localImages}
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
