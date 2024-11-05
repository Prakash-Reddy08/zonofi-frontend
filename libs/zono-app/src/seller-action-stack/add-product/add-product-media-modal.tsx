import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import { FlashList } from '@shopify/flash-list/src';
import { useGetMediaActions } from '@zonofi/chats-native';
import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { DocumentPickerResponse } from 'react-native-document-picker';
import Icon from 'react-native-easy-icon';
import { Image as CropRectImage } from 'react-native-image-crop-picker';
import { Divider } from 'react-native-paper';
import { v4 as uuidv4 } from 'uuid';
import { SVGS } from '../../assets';
import { BottomSheetModalWrapper, Text } from '../../common';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { useAddProductContext } from '../../context';
import { colors, globalStyles } from '../../styles';

interface Props {}
interface AddProductImg {
  id: string;
  uri?: string;
  isSelected?: boolean;
}
interface PhotoProps extends AddProductImg {
  isEmpty?: boolean;
}

export const AddProductMediaModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const { images, setImages } = useAddProductContext();
    const [galleryPhotos, setGalleryPhotos] = React.useState<PhotoProps[]>([
      {
        id: uuidv4(),
        isEmpty: true,
      },
    ]);

    const onUpdateGalleryPhotos = (photos: PhotoProps[]) => {
      setGalleryPhotos(photos);
    };

    const onClose = () => {
      ref?.current?.dismiss();
    };
    const onUploadPic = async (media: CropRectImage) => {
      onClose();

      setImages((prev) => [...prev, media.path]);
    };
    const onUploadDoc = async (response: DocumentPickerResponse[]) => {
      onClose();
      setImages((prev) => [...prev, response?.[0]?.uri]);
    };
    const { onCameraOpen, onGalleryOpen, onDocumentOpen } = useGetMediaActions({
      onUploadPic,
      onUploadDoc,
      onClose: onClose,
    });
    const fetchPhotos = async () => {
      try {
        const photos = await CameraRoll.getPhotos({
          first: 20, // Number of photos to retrieve
          assetType: 'Photos', // 'All', 'Photos', or 'Videos'
        });
        setGalleryPhotos((prev) => [
          ...prev,
          ...photos.edges.map((node) => ({
            id: uuidv4(),
            uri: node.node.image.uri,
          })),
        ]);
      } catch (error) {
        console.log('photo library error => ', error);
      }
    };

    const actions = [
      {
        name: 'Photo camera',
        icon: <SVGS.CameraBlack />,
        onPress: onCameraOpen,
      },
      // {
      //   name: 'Video camera',
      //   icon: <SVGS.MediaVideo />,
      //   onPress: () => {},
      // },
      {
        name: 'Media files',
        icon: <SVGS.MediaFile />,
        onPress: onDocumentOpen,
      },
      // {
      //   name: 'Youtube or other video URL',
      //   icon: <SVGS.LinkBlack />,
      //   onPress: () => {},
      // },
    ];

    React.useEffect(() => {
      fetchPhotos();
    }, []);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        enableOverDrag={false}
        enableContentPanningGesture={false}
        enableDynamicSizing={true}
        handleIndicatorStyle={[
          globalStyles.mB12,
          {
            backgroundColor: colors['lightTheme'].silverSand,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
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
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.flex1,
              globalStyles.borderBWith1,
              globalStyles.pH16,
              globalStyles.pB16,
              {
                borderBottomColor: colors['lightTheme'].grey25Opacity,
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <TouchableOpacity onPress={onClose} style={globalStyles.flex1}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold16,
                  {
                    color: colors['lightTheme'].brandiesBlue,
                  },
                ]}
              >
                {Strings.CLOSE}
              </Text>
            </TouchableOpacity>
            <Text
              style={[
                globalStyles.flex1,
                globalStyles.ttHovesDemiBold18,
                globalStyles.textAlignCenter,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                },
              ]}
            >
              {Strings.ADD_MEDIA}
            </Text>
            <View style={globalStyles.flex1} />
          </View>
          <GalleryContainer
            photos={galleryPhotos}
            onUpdateGalleryPhotos={onUpdateGalleryPhotos}
            onGalleryOpen={onGalleryOpen}
          />
          <View
            style={[
              globalStyles.mH16,
              globalStyles.mB16,
              globalStyles.borderRd12,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            {actions.map((action, index) => (
              <React.Fragment key={index}>
                <TouchableOpacity
                  style={[
                    globalStyles.flexRowAlCenterJcSpaceBetn,
                    globalStyles.pL14,
                    globalStyles.pV16,
                  ]}
                  onPress={action.onPress}
                >
                  <View
                    style={[globalStyles.flexRowAlCenter, globalStyles.gap8]}
                  >
                    <View
                      style={[
                        globalStyles.borderRd100,
                        globalStyles.p10,
                        {
                          backgroundColor: colors['lightTheme'].cloudedPearl,
                        },
                      ]}
                    >
                      {action.icon}
                    </View>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium16,
                        {
                          color: colors['lightTheme'].primaryTextBlack,
                        },
                      ]}
                    >
                      {action.name}
                    </Text>
                  </View>
                  <Icon
                    type={'antdesign'}
                    name="right"
                    size={22}
                    color={colors['lightTheme'].midGrey}
                    style={[globalStyles.mR20]}
                  />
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

interface ImageBox {
  photo: PhotoProps;
  onPress: (photo: PhotoProps) => void;
}
const ImageBox: React.FC<ImageBox> = ({ photo, onPress }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onPress(photo)}
      style={[
        globalStyles.mL12,
        globalStyles.mV12,
        globalStyles.alCentJcCenter,
        globalStyles.borderRd8,
        globalStyles.borderWidth1,
        {
          width: ACTUAL_WIDTH * 0.24,
          height: ACTUAL_WIDTH * 0.24,
          backgroundColor: colors['lightTheme'].white,
          borderColor: colors['lightTheme'].grayishblue,
        },
      ]}
    >
      {photo.isEmpty ? (
        <SVGS.GalleryBlack />
      ) : (
        <>
          <View
            style={[
              StyleSheet.absoluteFill,
              {
                zIndex: 9999999999999,
                top: 4,
                left: 4,
              },
            ]}
          >
            {photo.isSelected ? (
              <Icon
                name={'checkcircle'}
                type="antdesign"
                color={colors['lightTheme'].brandiesBlue}
                size={16}
              />
            ) : (
              <TouchableOpacity
                style={[
                  globalStyles.borderWidth2,
                  globalStyles.borderRd100,
                  {
                    backgroundColor: 'transparent',
                    width: 20,
                    height: 20,
                    borderColor: colors['lightTheme'].black,
                  },
                ]}
              />
            )}
          </View>
          <Image
            source={{ uri: photo.uri }}
            style={[
              {
                width: ACTUAL_WIDTH * 0.2,
                height: ACTUAL_WIDTH * 0.2,
                borderRadius: 4,
                resizeMode: 'contain',
              },
            ]}
          />
        </>
      )}
    </TouchableOpacity>
  );
};

interface GalleryContainerProps {
  photos: PhotoProps[];
  onUpdateGalleryPhotos: (photos: PhotoProps[]) => void;
  onGalleryOpen: () => void;
}
const GalleryContainer: React.FC<GalleryContainerProps> = ({
  photos,
  onUpdateGalleryPhotos,
  onGalleryOpen,
}) => {
  const onPress = (photo: PhotoProps) => {
    if (photo.isEmpty) {
      onGalleryOpen();
    } else {
      const updatedPhotos = photos.map((item) =>
        item.id === photo.id
          ? {
              ...item,
              isSelected: !photo.isSelected,
            }
          : item
      );
      onUpdateGalleryPhotos(updatedPhotos);
    }
  };

  const renderItem = ({ item }: { item: PhotoProps }) => {
    return <ImageBox onPress={onPress} photo={item} />;
  };

  return (
    <FlashList
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{}}
      data={photos}
      renderItem={renderItem}
      estimatedItemSize={40}
    />
  );
};
