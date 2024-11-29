import {
  BottomSheetModal,
  BottomSheetView,
  TouchableOpacity,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import {
  ACTUAL_WIDTH,
  BottomSheetModalHeader,
  BottomSheetModalWrapper,
  colors,
  globalStyles,
  Strings,
  SVGS,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import React from 'react';
import { Image as CropRectImage } from 'react-native-image-crop-picker';
import { Image } from 'react-native';
import { StyleSheet } from 'react-native';
import { Divider } from 'react-native-paper';
import { View } from 'react-native';
import { useGetMediaActions } from '@zonofi/chats-native';
import { dispatch, ErrorVariants, showToast } from '@zonofi/seller-rtk-store';

interface Props {
  // image index in the array
  imageId: number;
  resetImageId: () => void;
}

export const ImageActionModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const { imageId, resetImageId } = props;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const { images, setImages } = useAddProductContext();
    const selectedImageUrl = images?.[imageId]?.path;
    const onClose = () => {
      ref?.current?.dismiss();
    };

    const onUploadPic = async (media: CropRectImage) => {
      onClose();
      if (isFinite(imageId)) {
        const tempImages = [...images];
        tempImages[imageId] = {
          type: media?.mime,
          path: media?.path,
        };
        setImages(tempImages);
        resetImageId();
        dispatch(
          showToast({
            canDisplay: true,
            type: ErrorVariants.SUCCESS,
            message: Strings.IMAGE_X_SUCCESS.replace('X', 'replaced'),
            responseStatus: 'success',
          })
        );
      }
    };

    const { onGalleryOpen } = useGetMediaActions({
      onUploadPic,
      onUploadDoc: () => {},
      onClose: onClose,
    });

    const onUpdateImageAsMain = () => {
      onClose();
      if (isFinite(imageId)) {
        const currentImage = images[imageId];
        const filterImages = images.filter((_, index) => index !== imageId);
        setImages([currentImage, ...filterImages]);
        resetImageId();
      }
    };

    const onDeleteImage = () => {
      onClose();
      if (isFinite(imageId)) {
        const filterImage = images.filter((_, index) => index !== imageId);
        setImages([...filterImage]);
        resetImageId();
        dispatch(
          showToast({
            canDisplay: true,
            type: ErrorVariants.DANGER,
            message: Strings.IMAGE_X_SUCCESS.replace('X', 'deleted'),
            responseStatus: 'success',
          })
        );
      }
    };

    const actions = [
      {
        name: Strings.REPLACE_WITH,
        icon: <SVGS.ReplaceM />,
        onPress: onGalleryOpen,
      },
      {
        name: Strings.MAKE_AS_MAIN_IMG,
        icon: <SVGS.Right />,
        onPress: onUpdateImageAsMain,
      },
      {
        name: Strings.DELETE,
        icon: <SVGS.DeleteM />,
        onPress: onDeleteImage,
        color: colors['lightTheme'].red70Opacity,
      },
    ];

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        enableOverDrag={false}
        enableContentPanningGesture={false}
        handleIndicatorStyle={[
          { width: 0, backgroundColor: colors['lightTheme'].cloudedPearl },
        ]}
        onBackdropPress={() => {
          resetImageId();
          onClose();
        }}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].cloudedPearl,
        }}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[
            globalStyles.flex1,
            {
              backgroundColor: colors['lightTheme'].cloudedPearl,
            },
          ]}
        >
          <BottomSheetModalHeader
            onClose={onClose}
            headerText={'Product image'}
            headerStyle={{ minWidth: ACTUAL_WIDTH * 0.5 }}
            containerStyle={[
              {
                borderBottomWidth: 0,
                backgroundColor: colors['lightTheme'].cloudedPearl,
              },
            ]}
          />
          <Image
            source={{ uri: selectedImageUrl }}
            style={[styles.image, globalStyles.alignSelfCenter]}
          />
          <View
            style={[
              globalStyles.m16,
              globalStyles.borderRd12,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            {actions.map((item, index) => (
              <React.Fragment key={index}>
                <TouchableOpacity
                  onPress={item.onPress}
                  style={[
                    globalStyles.flexRowAlCenter,
                    globalStyles.p16,
                    globalStyles.gap16,
                  ]}
                >
                  {item.icon}
                  <Text
                    style={[
                      globalStyles.ttHovesMedium16,
                      {
                        color:
                          item.color || colors['lightTheme'].primaryTextBlack,
                      },
                    ]}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
                {index !== actions.length - 1 && (
                  <Divider
                    style={[
                      globalStyles.dividerGray,
                      { backgroundColor: colors['lightTheme'].background },
                    ]}
                  />
                )}
              </React.Fragment>
            ))}
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: ACTUAL_WIDTH * 0.4,
    height: ACTUAL_WIDTH * 0.4,
    borderRadius: 12,
    resizeMode: 'contain',
    shadowColor: 'grey', // Shadow color
    shadowOffset: { width: 0, height: 3 }, // x = 0pt, y = 3pt
    shadowOpacity: 0.5, // Opacity of the shadow
    shadowRadius: 12, // Blur radius = 6pt
    elevation: 12, // For Android
  },
});
