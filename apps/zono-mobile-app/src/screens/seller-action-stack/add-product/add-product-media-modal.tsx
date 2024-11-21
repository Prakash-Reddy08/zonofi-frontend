import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import { useGetMediaActions } from '@zonofi/chats-native';
import {
  ACTUAL_WIDTH,
  BottomSheetModalHeader,
  BottomSheetModalWrapper,
  colors,
  globalStyles,
  Strings,
  SVGS,
  Text,
  UploadFile,
  useAddProductContext,
} from '@zonofi/zono-app';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { DocumentPickerResponse } from 'react-native-document-picker';
import Icon from 'react-native-easy-icon';
import { Image as CropRectImage } from 'react-native-image-crop-picker';
import { Divider } from 'react-native-paper';
import { v4 as uuidv4 } from 'uuid';
import { GalleryContainer } from './gallery-container';
import { PhotoProps } from './type';

interface Props {
  onMediaUpload: (
    imgs: UploadFile[],
    isAppend: boolean,
    currentIndex: number | null
  ) => void;
}

export const AddProductMediaModal = React.forwardRef<BottomSheetModal, Props>(
  (props, ref) => {
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const { onMediaUpload } = props;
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
        type: '',
        path: '',
        isEmpty: true,
      },
    ]);

    const onUpdateGalleryPhotos = (photos: PhotoProps[]) => {
      setGalleryPhotos(photos);
    };

    const onClose = () => {
      ref?.current?.dismiss();
    };

    const onUploadPic = async (media: CropRectImage[] | CropRectImage) => {
      onClose();
      if (Array.isArray(media)) {
        const newImages = media.map((img) => ({
          type: img?.mime,
          path: img?.path,
        }));
        onMediaUpload(newImages, true, null);
      } else {
        onMediaUpload(
          [
            {
              type: media?.mime,
              path: media?.path,
            },
          ],
          true,
          null
        );
      }
    };
    const onUploadDoc = async (response: DocumentPickerResponse[]) => {
      onClose();
      setImages((prev) => [
        ...prev,
        {
          type: response?.[0]?.type || '',
          path: response?.[0]?.uri,
        },
      ]);
    };
    const { onCameraOpen, onGalleryOpen, onDocumentOpen } = useGetMediaActions({
      onUploadPic,
      onUploadDoc,
      onClose: onClose,
      galleryOptions: {
        multiple: true,
      },
      cameraOptions: {
        cropping: false,
      },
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
            path: node.node.image.filepath || node.node.image.uri,
            type: node.node.image.extension || '',
          })),
        ]);
      } catch (error) {
        console.log('photo library error => ', error);
      }
    };

    const actions = [
      {
        name: 'Gallery',
        icon: <SVGS.GalleryBlack />,
        onPress: onGalleryOpen,
      },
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
      // {
      //   name: 'Media files',
      //   icon: <SVGS.MediaFile />,
      //   onPress: onDocumentOpen,
      // },
      // {
      //   name: 'Youtube or other video URL',
      //   icon: <SVGS.LinkBlack />,
      //   onPress: () => {},
      // },
    ];

    React.useEffect(() => {
      // fetchPhotos();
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
          <BottomSheetModalHeader
            onClose={onClose}
            headerText={Strings.ADD_MEDIA}
          />
          {/* <GalleryContainer
            photos={galleryPhotos}
            onUpdateGalleryPhotos={onUpdateGalleryPhotos}
            onGalleryOpen={onGalleryOpen}
          /> */}
          <View
            style={[
              globalStyles.mV16,
              globalStyles.mH16,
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
